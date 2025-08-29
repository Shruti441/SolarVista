import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { insertUserSchema, insertPlantSchema, insertAlertSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { weatherService, type WeatherData, type WeatherForecast } from "./weatherService";
import { aiRiskChatbotService } from './services/ai-risk-chatbot';

// Extend Express Request interface to include user property
interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

const JWT_SECRET = process.env.JWT_SECRET || "volttera-rms-secret-key";

// Helper functions for solar calculations
function calculateEstimatedSolarPower(irradiance: number, temperature: number): number {
  // Simplified solar power calculation
  // In production, this would consider panel efficiency, degradation, etc.
  const systemCapacity = 10; // kW system capacity
  const efficiencyFactor = 0.85; // System efficiency
  const temperatureFactor = 1 - (temperature - 25) * 0.004; // Temperature coefficient
  
  const estimatedPower = (irradiance / 1000) * systemCapacity * efficiencyFactor * Math.max(0.6, temperatureFactor);
  return Math.max(0, estimatedPower);
}

function calculateSolarScore(weatherData: WeatherData): number {
  // Calculate a solar production score (0-10)
  let score = 10;
  
  // Irradiance factor (most important)
  if (weatherData.irradiance < 200) score -= 4;
  else if (weatherData.irradiance < 400) score -= 2;
  else if (weatherData.irradiance < 600) score -= 1;
  
  // Cloud cover factor
  if (weatherData.cloudCover > 80) score -= 2;
  else if (weatherData.cloudCover > 60) score -= 1;
  else if (weatherData.cloudCover > 40) score -= 0.5;
  
  // Temperature factor (too hot reduces efficiency)
  if (weatherData.temperature > 35) score -= 1;
  else if (weatherData.temperature > 30) score -= 0.5;
  
  // Precipitation factor
  if (weatherData.precipitationProbability > 70) score -= 1.5;
  else if (weatherData.precipitationProbability > 40) score -= 0.5;
  
  return Math.max(0, Math.min(10, score));
}

function calculateDailyEnergyEstimate(dailyWeather: WeatherData): number {
  // Estimate daily energy production in kWh
  const peakSunHours = Math.max(1, dailyWeather.irradiance / 1000 * 8); // Simplified calculation
  const systemCapacity = 10; // kW
  const efficiencyFactor = 0.85;
  
  return peakSunHours * systemCapacity * efficiencyFactor;
}

// Middleware to verify JWT token
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Admin middleware
const requireAdmin = (req: any, res: any, next: any) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize default users and plants
  await initializeDefaultData();

  // API Configuration endpoint
  app.get('/api/config', authenticateToken, (req, res) => {
    res.json({
      features: {
        maps: !!process.env.GOOGLE_MAPS_API_KEY,
        ai: !!process.env.OPENAI_API_KEY,
        analytics: true
      },
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || ''
    });
  });

  // Authentication routes
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
      }

      const user = await storage.getUserByEmail(email.toLowerCase());
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/auth/me', authenticateToken, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      });
    } catch (error) {
      console.error('Get user error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Plant routes
  app.get('/api/plants', authenticateToken, async (req: any, res) => {
    try {
      let plants;
      if (req.user.role === 'admin') {
        plants = await storage.getPlants();
      } else {
        plants = await storage.getUserPlants(req.user.id);
      }

      // Get latest data for each plant
      const plantsWithData = await Promise.all(
        plants.map(async (plant) => {
          const latestData = await storage.getLatestPlantData(plant.id);
          const weatherData = await storage.getLatestWeatherData(plant.id);
          const alerts = await storage.getPlantAlerts(plant.id);
          const activeAlerts = alerts.filter(alert => alert.status === 'active');

          return {
            ...plant,
            latestData,
            weatherData,
            alertCount: activeAlerts.length
          };
        })
      );

      res.json(plantsWithData);
    } catch (error) {
      console.error('Get plants error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/plants/:id', authenticateToken, async (req: any, res) => {
    try {
      const plant = await storage.getPlant(req.params.id);
      if (!plant) {
        return res.status(404).json({ message: 'Plant not found' });
      }

      // Check if user has access to this plant
      if (req.user.role !== 'admin') {
        const userPlants = await storage.getUserPlants(req.user.id);
        const hasAccess = userPlants.some(p => p.id === plant.id);
        if (!hasAccess) {
          return res.status(403).json({ message: 'Access denied' });
        }
      }

      const latestData = await storage.getLatestPlantData(plant.id);
      const weatherData = await storage.getLatestWeatherData(plant.id);

      res.json({
        ...plant,
        latestData,
        weatherData
      });
    } catch (error) {
      console.error('Get plant error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Plant data routes
  app.get('/api/plants/:id/data/history', authenticateToken, async (req: any, res) => {
    try {
      const { hours = 24 } = req.query;
      const data = await storage.getPlantDataHistory(req.params.id, parseInt(hours as string));
      res.json(data);
    } catch (error) {
      console.error('Get plant data history error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/plants/:id/weather/history', authenticateToken, async (req: any, res) => {
    try {
      const { hours = 24 } = req.query;
      const data = await storage.getWeatherDataHistory(req.params.id, parseInt(hours as string));
      res.json(data);
    } catch (error) {
      console.error('Get weather data history error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/plants/:id/historical', authenticateToken, async (req: any, res) => {
    try {
      const { days = 7 } = req.query;
      const data = await storage.getHistoricalData(req.params.id, parseInt(days as string));
      res.json(data);
    } catch (error) {
      console.error('Get historical data error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Alert routes
  app.get('/api/alerts', authenticateToken, async (req: any, res) => {
    try {
      const alerts = await storage.getActiveAlerts();
      
      // Filter alerts based on user role
      if (req.user.role !== 'admin') {
        const userPlants = await storage.getUserPlants(req.user.id);
        const userPlantIds = userPlants.map(p => p.id);
        const filteredAlerts = alerts.filter(alert => 
          userPlantIds.includes(alert.plantId)
        );
        return res.json(filteredAlerts);
      }

      res.json(alerts);
    } catch (error) {
      console.error('Get alerts error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.post('/api/alerts/:id/resolve', authenticateToken, async (req: any, res) => {
    try {
      const alert = await storage.resolveAlert(req.params.id);
      res.json(alert);
    } catch (error) {
      console.error('Resolve alert error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Admin-only routes
  // Reports endpoint
  app.get('/api/reports', authenticateToken, async (req: any, res) => {
    try {
      const { plant, period, type } = req.query;
      
      // Mock report data - in production, this would fetch from analytics database
      const mockReportData = {
        totalEnergy: 1250.75 + Math.random() * 500,
        avgDailyGeneration: 35.2 + Math.random() * 15,
        peakPower: 48.5 + Math.random() * 10,
        performanceRatio: 82.5 + Math.random() * 10,
        availability: 98.2 + Math.random() * 1.5,
        efficiency: 15.8 + Math.random() * 2,
        co2Savings: 625.4 + Math.random() * 200,
        dailyData: Array.from({ length: 30 }, (_, i) => ({
          date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
          energy: 30 + Math.random() * 25,
          peakPower: 40 + Math.random() * 15,
          performanceRatio: 75 + Math.random() * 20,
          weatherScore: 7 + Math.random() * 3,
          temperature: 25 + Math.random() * 10,
          irradiance: 600 + Math.random() * 400
        }))
      };
      
      res.json(mockReportData);
    } catch (error) {
      console.error('Error generating report:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/admin/users', authenticateToken, requireAdmin, async (req: any, res) => {
    try {
      // In a real implementation, you'd fetch all users
      res.json([
        {
          id: 'admin-user',
          name: 'Admin User',
          email: 'admin@volttera.in',
          role: 'admin',
          lastLogin: new Date(),
          status: 'active'
        },
        {
          id: 'customer-user',
          name: 'Customer User',
          email: 'customer@volttera.in',
          role: 'customer',
          lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
          status: 'active'
        }
      ]);
    } catch (error) {
      console.error('Get users error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Enhanced Weather API Routes
  app.get('/api/weather/current/:lat/:lon', authenticateToken, async (req: any, res) => {
    try {
      const { lat, lon } = req.params;
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lon);
      
      if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ message: 'Invalid coordinates' });
      }

      const currentWeather = await weatherService.getCurrentWeather(latitude, longitude);
      
      if (!currentWeather) {
        return res.status(503).json({ 
          message: 'Weather data temporarily unavailable',
          fallback: {
            timestamp: new Date(),
            temperature: 25,
            humidity: 60,
            windSpeed: 10,
            windDirection: 180,
            irradiance: 800,
            cloudCover: 20,
            uvIndex: 5,
            pressure: 1013.25,
            visibility: 10,
            precipitationProbability: 0,
            precipitationAmount: 0,
            provider: 'Fallback',
            location: { lat: latitude, lon: longitude }
          }
        });
      }

      res.json(currentWeather);
    } catch (error) {
      console.error('Current weather API error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/weather/forecast/:lat/:lon', authenticateToken, async (req: any, res) => {
    try {
      const { lat, lon } = req.params;
      const { days = 7 } = req.query;
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lon);
      const forecastDays = parseInt(days as string);
      
      if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ message: 'Invalid coordinates' });
      }

      const forecast = await weatherService.getWeatherForecast(latitude, longitude, forecastDays);
      
      if (!forecast) {
        return res.status(503).json({ 
          message: 'Weather forecast temporarily unavailable'
        });
      }

      res.json(forecast);
    } catch (error) {
      console.error('Weather forecast API error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/weather/enhanced/:lat/:lon', authenticateToken, async (req: any, res) => {
    try {
      const { lat, lon } = req.params;
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lon);
      
      if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ message: 'Invalid coordinates' });
      }

      const enhancedForecast = await weatherService.getEnhancedForecast(latitude, longitude);
      res.json(enhancedForecast);
    } catch (error) {
      console.error('Enhanced weather API error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/weather/providers', authenticateToken, async (req: any, res) => {
    try {
      const providers = weatherService.getProviderStatus();
      res.json(providers);
    } catch (error) {
      console.error('Weather providers API error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/weather/solar-forecast/:lat/:lon', authenticateToken, async (req: any, res) => {
    try {
      const { lat, lon } = req.params;
      const { days = 7 } = req.query;
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lon);
      const forecastDays = parseInt(days as string);
      
      if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ message: 'Invalid coordinates' });
      }

      // Get enhanced forecast focused on solar irradiance
      const forecast = await weatherService.getWeatherForecast(latitude, longitude, forecastDays);
      
      if (!forecast) {
        return res.status(503).json({ message: 'Solar forecast temporarily unavailable' });
      }

      // Calculate solar production estimates
      const solarForecast = {
        current: {
          ...forecast.current,
          estimatedPower: calculateEstimatedSolarPower(forecast.current.irradiance, forecast.current.temperature),
          solarScore: calculateSolarScore(forecast.current)
        },
        hourly: forecast.hourly.map(hour => ({
          ...hour,
          estimatedPower: calculateEstimatedSolarPower(hour.irradiance, hour.temperature),
          solarScore: calculateSolarScore(hour)
        })),
        daily: forecast.daily.map(day => ({
          ...day,
          estimatedDailyEnergy: calculateDailyEnergyEstimate(day),
          solarScore: calculateSolarScore(day)
        }))
      };

      res.json(solarForecast);
    } catch (error) {
      console.error('Solar forecast API error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Dashboard summary
  app.get('/api/dashboard/summary', authenticateToken, async (req: any, res) => {
    try {
      let plants;
      if (req.user.role === 'admin') {
        plants = await storage.getPlants();
      } else {
        plants = await storage.getUserPlants(req.user.id);
      }

      const summary = await Promise.all(
        plants.map(async (plant) => {
          const latestData = await storage.getLatestPlantData(plant.id);
          return latestData;
        })
      );

      const totalCurrentPower = summary.reduce((sum, data) => {
        return sum + (data ? parseFloat(data.currentPower.toString()) : 0);
      }, 0);

      const totalDailyEnergy = summary.reduce((sum, data) => {
        return sum + (data ? parseFloat(data.dailyEnergy.toString()) : 0);
      }, 0);

      const avgPerformanceRatio = summary.reduce((sum, data) => {
        return sum + (data ? parseFloat(data.performanceRatio.toString()) : 0);
      }, 0) / summary.length;

      const totalCo2Savings = summary.reduce((sum, data) => {
        return sum + (data ? parseFloat(data.co2Savings.toString()) : 0);
      }, 0);

      const alerts = await storage.getActiveAlerts();
      const alertsByType = alerts.reduce((acc, alert) => {
        acc[alert.type] = (acc[alert.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      res.json({
        totalCurrentPower,
        totalDailyEnergy,
        avgPerformanceRatio,
        totalCo2Savings,
        activePlants: plants.filter(p => p.status === 'online').length,
        totalPlants: plants.length,
        alerts: alertsByType
      });
    } catch (error) {
      console.error('Get dashboard summary error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Predictive Maintenance ML endpoint
  app.get('/api/predictive-maintenance', authenticateToken, async (req: any, res) => {
    try {
      const timeRange = req.query.timeRange as string || '30d';
      const predictiveData = generatePredictiveMaintenanceData(timeRange);
      res.json(predictiveData);
    } catch (error) {
      console.error('Error fetching predictive maintenance data:', error);
      res.status(500).json({ message: 'Failed to fetch predictive maintenance data' });
    }
  });

  // Energy Storage endpoints
  app.get('/api/energy-storage/overview', authenticateToken, async (req: any, res) => {
    try {
      const timeRange = req.query.timeRange as string || '24h';
      
      let plants;
      if (req.user.role === 'admin') {
        plants = await storage.getPlants();
      } else {
        plants = await storage.getUserPlants(req.user.id);
      }
      
      const batteries = [];
      for (const plant of plants) {
        const plantBatteries = await storage.getPlantEnergyStorage(plant.id);
        batteries.push(...plantBatteries);
      }
      
      // Calculate metrics from real data
      const totalCapacity = batteries.reduce((sum, battery) => sum + parseFloat(battery.capacity), 0);
      const avgSOC = batteries.length > 0 ? 
        batteries.reduce((sum, battery) => sum + parseFloat(battery.soc || '0'), 0) / batteries.length : 0;
      const totalPower = batteries.reduce((sum, battery) => {
        const chargePower = parseFloat(battery.maxChargePower || '0');
        const dischargePower = parseFloat(battery.maxDischargePower || '0');
        return sum + Math.max(chargePower, dischargePower);
      }, 0);
      
      const data = {
        batteries: batteries.map(battery => ({
          id: battery.id,
          name: battery.name,
          capacity: parseFloat(battery.capacity),
          soc: parseFloat(battery.soc || '0'),
          status: battery.status,
          power: parseFloat(battery.maxChargePower || '0'),
          voltage: parseFloat(battery.voltage || '0'),
          temperature: parseFloat(battery.temperature || '0'),
          health: parseFloat(battery.health || '100')
        })),
        metrics: {
          totalCapacity: Math.round(totalCapacity),
          avgSOC: Math.round(avgSOC * 10) / 10,
          totalPower: Math.round(totalPower),
          activeUnits: batteries.filter(b => b.status !== 'fault').length,
          efficiency: 94.5, // Could be calculated from real data
          dailySavings: Math.round(totalCapacity * 0.8), // Estimated
          co2Avoided: Math.round(totalCapacity * 0.0005 * 100) / 100
        },
        hourlyData: [] // Would be populated from historical data
      };
      
      res.json(data);
    } catch (error) {
      console.error('Error fetching energy storage overview:', error);
      res.status(500).json({ message: 'Failed to fetch energy storage data' });
    }
  });

  app.get('/api/energy-storage/optimization', authenticateToken, async (req: any, res) => {
    try {
      let plants;
      if (req.user.role === 'admin') {
        plants = await storage.getPlants();
      } else {
        plants = await storage.getUserPlants(req.user.id);
      }
      
      const batteries = [];
      for (const plant of plants) {
        const plantBatteries = await storage.getPlantEnergyStorage(plant.id);
        batteries.push(...plantBatteries);
      }
      
      const totalCapacity = batteries.reduce((sum, battery) => sum + parseFloat(battery.capacity), 0);
      const avgHealth = batteries.length > 0 ? 
        batteries.reduce((sum, battery) => sum + parseFloat(battery.health || '100'), 0) / batteries.length : 100;
      
      const optimizationData = {
        strategies: [
          {
            id: 'peak-shaving',
            name: 'Peak Demand Shaving',
            description: 'Reduce peak electricity costs by discharging batteries during high-demand periods',
            enabled: true,
            priority: 'high',
            estimatedSavings: Math.round(totalCapacity * 490), // ₹490 per kWh capacity
            impact: 'Reduces peak demand charges by 25-35%',
            parameters: {
              triggerThreshold: 75,
              minSOC: 20,
              duration: 4,
              aggressiveness: 85
            }
          },
          {
            id: 'load-shifting',
            name: 'Load Shifting',
            description: 'Store energy during low-cost periods and discharge during high-cost periods',
            enabled: true,
            priority: 'medium',
            estimatedSavings: Math.round(totalCapacity * 320),
            impact: 'Reduces electricity costs by 15-25%',
            parameters: {
              chargeStartTime: '23:00',
              chargeEndTime: '06:00',
              dischargeStartTime: '18:00',
              dischargeEndTime: '22:00'
            }
          }
        ],
        metrics: {
          currentSavings: Math.round(totalCapacity * 425),
          potentialSavings: Math.round(totalCapacity * 645),
          efficiency: avgHealth,
          costReduction: 32.5,
          peakShaving: 28.3,
          loadShifting: 15.7,
          gridIndependence: Math.min(95, totalCapacity / 100 * 10)
        },
        hourlyData: [] // Would be populated from historical optimization data
      };
      
      res.json(optimizationData);
    } catch (error) {
      console.error('Error fetching optimization data:', error);
      res.status(500).json({ message: 'Failed to fetch optimization data' });
    }
  });

  app.get('/api/energy-storage/health', authenticateToken, async (req: any, res) => {
    try {
      let plants;
      if (req.user.role === 'admin') {
        plants = await storage.getPlants();
      } else {
        plants = await storage.getUserPlants(req.user.id);
      }
      
      const batteries = [];
      for (const plant of plants) {
        const plantBatteries = await storage.getPlantEnergyStorage(plant.id);
        batteries.push(...plantBatteries);
      }
      
      const healthData = {
        batteries: batteries.map(battery => {
          const health = parseFloat(battery.health || '100');
          const cycleCount = battery.cycleCount || 0;
          const estimatedLife = Math.max(1, 15 - (cycleCount / 1000) * 2); // Rough estimation
          
          return {
            id: battery.id,
            name: battery.name,
            overallHealth: health,
            capacityRetention: Math.max(70, health - 5 + Math.random() * 10),
            internalResistance: 100 + (100 - health) * 2,
            cycleCount,
            estimatedRemainingLife: estimatedLife,
            temperatureHealth: Math.min(100, health + Math.random() * 10),
            voltageHealth: Math.min(100, health + Math.random() * 8),
            currentHealth: Math.max(80, health - Math.random() * 5),
            lastMaintenanceDate: '2025-06-15', // Would come from maintenance records
            nextMaintenanceDate: '2025-09-15',
            healthTrend: health > 90 ? 'stable' : health > 80 ? 'degrading' : 'poor',
            criticalAlerts: health < 80 ? ['Low battery health detected'] : [],
            recommendations: health < 85 ? ['Schedule capacity recalibration', 'Monitor cell balancing performance'] : ['Continue regular monitoring']
          };
        }),
        metrics: {
          averageHealth: batteries.length > 0 ? 
            batteries.reduce((sum, battery) => sum + parseFloat(battery.health || '100'), 0) / batteries.length : 100,
          systemsAtRisk: batteries.filter(b => parseFloat(b.health || '100') < 85).length,
          totalMaintenanceEvents: batteries.length * 2, // Estimated
          predictedFailures: batteries.filter(b => parseFloat(b.health || '100') < 75).length,
          maintenanceCostSavings: batteries.length * 185000,
          uptimeImprovement: 15.3
        },
        healthTrendData: [], // Would be populated from historical health data
        healthDistribution: [] // Would be calculated from current battery health values
      };
      
      res.json(healthData);
    } catch (error) {
      console.error('Error fetching health data:', error);
      res.status(500).json({ message: 'Failed to fetch health data' });
    }
  });

  // Plant Management API endpoints (Super Admin only)
  app.get('/api/admin/plants', authenticateToken, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      
      if (!user || user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Super Admin privileges required.' });
      }

      const plants = [
        {
          id: 'plant-001',
          name: 'Delhi Solar Park',
          location: 'New Delhi, India',
          capacity: 500,
          latitude: 28.6139,
          longitude: 77.2090,
          status: 'online',
          currentPower: 325.7,
          dailyEnergy: 2847.3,
          plantType: 'commercial',
          inverterBrand: 'ABB',
          dataLoggerType: 'modbus-tcp',
          dataLoggerStatus: 'connected',
          customerId: 'customer-001',
          customerName: 'Rajesh Kumar',
          commissionDate: '2024-01-15'
        },
        {
          id: 'plant-002',
          name: 'Bangalore Tech Hub Solar',
          location: 'Bangalore, Karnataka',
          capacity: 750,
          latitude: 12.9716,
          longitude: 77.5946,
          status: 'online',
          currentPower: 567.2,
          dailyEnergy: 4125.8,
          plantType: 'industrial',
          inverterBrand: 'Huawei',
          dataLoggerType: 'sunspec',
          dataLoggerStatus: 'connected',
          commissionDate: '2024-03-20'
        },
        {
          id: 'plant-003',
          name: 'Mumbai Residential Complex',
          location: 'Mumbai, Maharashtra',
          capacity: 200,
          latitude: 19.0760,
          longitude: 72.8777,
          status: 'maintenance',
          currentPower: 0,
          dailyEnergy: 856.4,
          plantType: 'residential',
          inverterBrand: 'SMA',
          dataLoggerType: 'modbus-rtu',
          dataLoggerStatus: 'disconnected',
          commissionDate: '2023-11-10'
        }
      ];

      res.json({ plants });
    } catch (error) {
      console.error('Error fetching plants:', error);
      res.status(500).json({ message: 'Failed to fetch plants' });
    }
  });

  app.post('/api/admin/plants', authenticateToken, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      
      if (!user || user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Super Admin privileges required.' });
      }

      const plantData = req.body;
      const plantId = `plant-${Date.now()}`;
      
      // Here you would typically save to database
      // For now, we'll simulate a successful creation
      
      res.json({ 
        id: plantId,
        message: 'Plant created successfully',
        plant: {
          id: plantId,
          ...plantData,
          status: 'offline',
          currentPower: 0,
          dailyEnergy: 0,
          dataLoggerStatus: 'disconnected'
        }
      });
    } catch (error) {
      console.error('Error creating plant:', error);
      res.status(500).json({ message: 'Failed to create plant' });
    }
  });

  app.get('/api/admin/customers', authenticateToken, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      
      if (!user || user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Super Admin privileges required.' });
      }

      const customers = [
        {
          id: 'customer-001',
          firstName: 'Rajesh',
          lastName: 'Kumar',
          email: 'rajesh.kumar@example.com',
          username: 'rajesh_solar',
          plantId: 'plant-001',
          plantName: 'Delhi Solar Park',
          accessLevel: 'full',
          createdAt: '2024-01-15T10:30:00Z',
          lastLogin: '2025-07-31T14:22:00Z',
          status: 'active'
        },
        {
          id: 'customer-002',
          firstName: 'Priya',
          lastName: 'Sharma',
          email: 'priya.sharma@techcorp.in',
          username: 'priya_tech',
          plantId: 'plant-002',
          plantName: 'Bangalore Tech Hub Solar',
          accessLevel: 'full',
          createdAt: '2024-03-20T09:15:00Z',
          lastLogin: '2025-07-30T16:45:00Z',
          status: 'active'
        }
      ];

      res.json({ customers });
    } catch (error) {
      console.error('Error fetching customers:', error);
      res.status(500).json({ message: 'Failed to fetch customers' });
    }
  });

  app.post('/api/admin/customers', authenticateToken, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      
      if (!user || user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Super Admin privileges required.' });
      }

      const customerData = req.body;
      const customerId = `customer-${Date.now()}`;
      
      // Generate secure password
      const generatePassword = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
        let password = '';
        for (let i = 0; i < 12; i++) {
          password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return password;
      };

      const password = customerData.generatePassword ? generatePassword() : customerData.customPassword;
      
      // Here you would typically save to database and hash the password
      // For now, we'll simulate a successful creation
      
      res.json({ 
        id: customerId,
        message: 'Customer account created successfully',
        customer: {
          id: customerId,
          ...customerData,
          status: 'active',
          createdAt: new Date().toISOString()
        },
        credentials: {
          username: customerData.username,
          password: password
        }
      });
    } catch (error) {
      console.error('Error creating customer:', error);
      res.status(500).json({ message: 'Failed to create customer' });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ 
      status: 'healthy', 
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  });

  // Data simulation endpoints (for testing with Python simulator)
  app.post('/api/plants/:id/data', async (req, res) => {
    try {
      console.log(`📊 Received simulated data for plant ${req.params.id}:`, {
        power: req.body.current_power,
        status: req.body.status,
        irradiance: req.body.irradiance
      });
      
      const simulatedData = {
        plantId: req.params.id,
        ...req.body,
        receivedAt: new Date().toISOString()
      };
      
      res.status(200).json({ success: true, message: 'Data received' });
    } catch (error) {
      console.error('Error handling simulated plant data:', error);
      res.status(500).json({ message: 'Error processing data' });
    }
  });

  app.post('/api/weather/update', async (req, res) => {
    try {
      console.log(`🌤️ Received weather data:`, req.body.current);
      res.status(200).json({ success: true, message: 'Weather data received' });
    } catch (error) {
      console.error('Error handling weather data:', error);
      res.status(500).json({ message: 'Error processing weather data' });
    }
  });

  app.post('/api/dashboard/summary', async (req, res) => {
    try {
      console.log(`📈 Dashboard summary:`, {
        totalPower: req.body.total_current_power,
        activePlants: req.body.active_plants,
        performance: req.body.performance_ratio
      });
      res.status(200).json({ success: true, message: 'Summary data received' });
    } catch (error) {
      console.error('Error handling dashboard summary:', error);
      res.status(500).json({ message: 'Error processing summary' });
    }
  });

  // Mobile API endpoints for field technicians
  app.get('/api/mobile/work-orders', authenticateToken, async (req: any, res) => {
    try {
      const workOrders = await storage.getWorkOrders();
      
      // Get plant names for work orders
      const workOrdersWithPlantNames = await Promise.all(
        workOrders.map(async (wo) => {
          const plant = await storage.getPlant(wo.plantId);
          return {
            id: wo.id,
            plant: plant?.name || 'Unknown Plant',
            type: wo.type,
            priority: wo.priority,
            status: wo.status,
            assignedTime: wo.dueDate ? new Date(wo.dueDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 'TBD',
            estimatedDuration: wo.estimatedDuration ? `${wo.estimatedDuration} hours` : 'Unknown',
            description: wo.description,
            location: wo.location || { lat: 28.6139, lng: 77.2090 }
          };
        })
      );
      
      res.json(workOrdersWithPlantNames);
    } catch (error) {
      console.error('Error fetching work orders:', error);
      res.status(500).json({ message: 'Failed to fetch work orders' });
    }
  });

  app.get('/api/mobile/inspection/:workOrderId', (req, res) => {
    const inspectionItems = [
      { id: 'INS-001', item: 'Panel Cleaning Status', status: 'completed', photo: true, notes: 'All panels cleaned successfully' },
      { id: 'INS-002', item: 'Inverter Temperature Check', status: 'pending', photo: false, notes: '' },
      { id: 'INS-003', item: 'Cable Connection Inspection', status: 'completed', photo: true, notes: 'Minor corrosion on terminal 3' },
      { id: 'INS-004', item: 'Ground Fault Testing', status: 'in-progress', photo: false, notes: 'Testing in progress' },
    ];
    
    res.json(inspectionItems);
  });

  app.post('/api/mobile/report', authenticateToken, async (req: any, res) => {
    try {
      const { workOrderId, description, photos, location } = req.body;
      
      const report = await storage.createMobileReport({
        workOrderId,
        description,
        photos: photos || [],
        location,
        submittedBy: req.user.email || 'Unknown',
        status: 'submitted'
      });
      
      res.json({
        id: report.id,
        workOrderId: report.workOrderId,
        description: report.description,
        photos: report.photos,
        location: report.location,
        timestamp: report.createdAt?.toISOString(),
        status: report.status
      });
    } catch (error) {
      console.error('Error creating mobile report:', error);
      res.status(500).json({ message: 'Failed to create report' });
    }
  });

  app.get('/api/mobile/environmental', authenticateToken, async (req: any, res) => {
    try {
      const plants = await storage.getPlants();
      if (plants.length === 0) {
        return res.status(404).json({ message: 'No plants found' });
      }
      
      // Get latest weather data from the first plant (could be enhanced to take plantId as parameter)
      const latestWeather = await storage.getLatestWeatherData(plants[0].id);
      const latestPlantData = await storage.getLatestPlantData(plants[0].id);
      
      const environmentalData = {
        temperature: latestWeather?.ambientTemperature ? parseFloat(latestWeather.ambientTemperature) : 25,
        irradiance: latestWeather?.irradiance ? parseFloat(latestWeather.irradiance) : 800,
        powerOutput: latestPlantData?.currentPower ? parseFloat(latestPlantData.currentPower) : 0,
        humidity: latestWeather?.humidity ? parseFloat(latestWeather.humidity) : 60,
        windSpeed: latestWeather?.windSpeed ? parseFloat(latestWeather.windSpeed) : 10,
        timestamp: new Date().toISOString()
      };
      
      res.json(environmentalData);
    } catch (error) {
      console.error('Error fetching environmental data:', error);
      res.status(500).json({ message: 'Failed to fetch environmental data' });
    }
  });

  // Solar Design Studio API endpoints
  app.get("/api/design-projects", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const projects = await storage.getDesignProjects();
      res.json(projects);
    } catch (error) {
      console.error("Error fetching design projects:", error);
      res.status(500).json({ message: "Failed to fetch design projects" });
    }
  });

  app.get("/api/design-projects/:id", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      const project = await storage.getDesignProjectById(id);
      if (!project) {
        return res.status(404).json({ message: "Design project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error("Error fetching design project:", error);
      res.status(500).json({ message: "Failed to fetch design project" });
    }
  });

  app.post("/api/design-projects", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const validatedData = insertDesignProjectSchema.parse({
        ...req.body,
        createdBy: req.user?.id
      });
      const project = await storage.createDesignProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      console.error("Error creating design project:", error);
      res.status(400).json({ message: "Failed to create design project" });
    }
  });

  app.put("/api/design-projects/:id", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const project = await storage.updateDesignProject(id, updates);
      if (!project) {
        return res.status(404).json({ message: "Design project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error("Error updating design project:", error);
      res.status(400).json({ message: "Failed to update design project" });
    }
  });

  app.delete("/api/design-projects/:id", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      await storage.deleteDesignProject(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting design project:", error);
      res.status(500).json({ message: "Failed to delete design project" });
    }
  });

  // Design Templates Routes
  app.get("/api/design-templates", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const templates = await storage.getDesignTemplates();
      res.json(templates);
    } catch (error) {
      console.error("Error fetching design templates:", error);
      res.status(500).json({ message: "Failed to fetch design templates" });
    }
  });

  app.post("/api/design-templates", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const validatedData = insertDesignTemplateSchema.parse({
        ...req.body,
        createdBy: req.user?.id
      });
      const template = await storage.createDesignTemplate(validatedData);
      res.status(201).json(template);
    } catch (error) {
      console.error("Error creating design template:", error);
      res.status(400).json({ message: "Failed to create design template" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time updates
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws) => {
    console.log('WebSocket client connected');

    // Send initial data
    ws.send(JSON.stringify({ type: 'connected', message: 'Connected to Volttera RMS' }));

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });

  // Simulate real-time data updates
  setInterval(async () => {
    try {
      const plants = await storage.getPlants();
      
      for (const plant of plants) {
        // Generate realistic solar data based on time of day
        const now = new Date();
        const hour = now.getHours();
        
        // Solar generation curve (0 at night, peak around noon)
        let powerFactor = 0;
        if (hour >= 6 && hour <= 18) {
          const normalizedHour = (hour - 6) / 12; // 0 to 1 from 6am to 6pm
          powerFactor = Math.sin(normalizedHour * Math.PI) * (0.8 + Math.random() * 0.4);
        }

        const capacity = parseFloat(plant.capacity.toString());
        const currentPower = capacity * powerFactor;
        const dailyEnergy = currentPower * (hour - 6) * (hour > 6 ? 1 : 0); // Cumulative for the day
        const performanceRatio = 75 + Math.random() * 20; // 75-95%
        const availability = 95 + Math.random() * 5; // 95-100%
        const co2Savings = dailyEnergy * 0.0007; // Approximate CO2 savings per kWh

        await storage.createPlantData({
          plantId: plant.id,
          currentPower: currentPower.toString(),
          dailyEnergy: dailyEnergy.toString(),
          performanceRatio: performanceRatio.toString(),
          availability: availability.toString(),
          co2Savings: co2Savings.toString()
        });

        // Generate weather data
        const irradiance = powerFactor > 0 ? 200 + Math.random() * 800 : 0;
        const ambientTemp = 20 + Math.random() * 15;
        const moduleTemp = ambientTemp + (irradiance / 30); // Module temp is higher than ambient

        await storage.createWeatherData({
          plantId: plant.id,
          irradiance: irradiance.toString(),
          windSpeed: (5 + Math.random() * 15).toString(),
          moduleTemperature: moduleTemp.toString(),
          ambientTemperature: ambientTemp.toString(),
          humidity: (40 + Math.random() * 40).toString(),
          pressure: (1000 + Math.random() * 30).toString(),
          uvIndex: (Math.max(0, irradiance / 100)).toString(),
          cloudCover: (Math.random() * 50).toString(),
          visibility: (8 + Math.random() * 4).toString()
        });
      }

      // Send real-time updates to WebSocket clients
      const message = {
        type: 'data_update',
        timestamp: new Date().toISOString(),
        message: 'Real-time data updated'
      };

      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(message));
        }
      });

    } catch (error) {
      console.error('Error generating real-time data:', error);
    }
  }, 30000); // Update every 30 seconds

  // Generate some alerts periodically
  setInterval(async () => {
    try {
      const plants = await storage.getPlants();
      const randomPlant = plants[Math.floor(Math.random() * plants.length)];
      
      if (Math.random() < 0.1) { // 10% chance to generate an alert
        const alertTypes = [
          { type: 'critical', title: 'Inverter Communication Lost', desc: 'String inverter has lost communication with data logger' },
          { type: 'high', title: 'High Module Temperature', desc: 'Module temperature exceeding optimal range (>50°C)' },
          { type: 'medium', title: 'Low Irradiance Detected', desc: 'Solar irradiance below 300 W/m² during peak hours' },
          { type: 'info', title: 'Maintenance Due', desc: 'Scheduled maintenance required within 7 days' }
        ];

        const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
        
        await storage.createAlert({
          plantId: randomPlant.id,
          type: alert.type,
          title: alert.title,
          description: `${alert.desc} - ${randomPlant.name}`,
          status: 'active',
          metadata: { generatedAt: new Date().toISOString() }
        });

        // Notify WebSocket clients about new alert
        const message = {
          type: 'new_alert',
          alert: {
            ...alert,
            plantName: randomPlant.name
          }
        };

        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(message));
          }
        });
      }
    } catch (error) {
      console.error('Error generating alerts:', error);
    }
  }, 120000); // Check every 2 minutes

  // Advanced Analytics API endpoint
  app.get('/api/analytics/comprehensive', authenticateToken, async (req: any, res) => {
    try {
      const now = new Date();
      const hourlyData = [];
      const weeklyData = [];
      const monthlyData = [];
      
      // Generate hourly data for last 24 hours
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 3600000);
        const hour = time.getHours();
        const solarIntensity = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
        
        hourlyData.push({
          time: time.toLocaleTimeString('en-US', { hour: '2-digit' }),
          power: Math.round(solarIntensity * 850 + Math.random() * 100),
          efficiency: Math.round((85 + solarIntensity * 10 + Math.random() * 5) * 10) / 10,
          temperature: Math.round((25 + solarIntensity * 15 + Math.random() * 5) * 10) / 10,
          irradiance: Math.round(solarIntensity * 900 + Math.random() * 100),
          pr: Math.round((0.75 + solarIntensity * 0.15 + Math.random() * 0.05) * 100) / 100,
          yield: Math.round((solarIntensity * 4.2 + Math.random() * 0.5) * 10) / 10
        });
      }
      
      // Generate weekly data
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      for (let i = 6; i >= 0; i--) {
        const baseProduction = 15 + Math.random() * 10;
        weeklyData.push({
          day: days[6 - i],
          production: Math.round(baseProduction * 10) / 10,
          target: 20,
          efficiency: Math.round((85 + Math.random() * 10) * 10) / 10,
          revenue: Math.round(baseProduction * 0.12 * 100) / 100,
          co2Saved: Math.round(baseProduction * 0.85 * 10) / 10
        });
      }
      
      // Generate monthly data
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      for (let i = 11; i >= 0; i--) {
        const seasonal = Math.sin((12 - i) / 12 * 2 * Math.PI) * 0.3 + 0.7;
        const baseProduction = seasonal * 400 + Math.random() * 100;
        monthlyData.push({
          month: months[11 - i],
          production: Math.round(baseProduction * 10) / 10,
          target: 450,
          efficiency: Math.round((80 + seasonal * 15) * 10) / 10,
          revenue: Math.round(baseProduction * 0.12 * 100) / 100,
          maintenance: Math.round(Math.random() * 50 * 100) / 100
        });
      }

      res.json({
        hourlyData,
        weeklyData,
        monthlyData,
        performanceData: [
          { name: 'Inverter 1', value: 95, status: 'optimal' },
          { name: 'Inverter 2', value: 88, status: 'good' },
          { name: 'Inverter 3', value: 92, status: 'optimal' },
          { name: 'Inverter 4', value: 78, status: 'warning' },
          { name: 'String 1-10', value: 96, status: 'optimal' },
          { name: 'String 11-20', value: 85, status: 'good' }
        ],
        energyDistribution: [
          { name: 'Grid Export', value: 65, amount: 1250 },
          { name: 'Self Consumption', value: 30, amount: 580 },
          { name: 'Battery Storage', value: 5, amount: 95 }
        ],
        alerts: [
          { 
            id: 1, 
            type: 'warning', 
            message: 'Inverter 4 efficiency below threshold', 
            timestamp: new Date(now.getTime() - 3600000) 
          },
          { 
            id: 2, 
            type: 'info', 
            message: 'Scheduled maintenance due next week', 
            timestamp: new Date(now.getTime() - 7200000) 
          },
          { 
            id: 3, 
            type: 'success', 
            message: 'Monthly production target achieved', 
            timestamp: new Date(now.getTime() - 10800000) 
          }
        ],
        kpis: {
          totalProduction: 1925.4,
          targetProduction: 2100,
          averageEfficiency: 89.2,
          peakPower: 987.5,
          capacity: 1200,
          performanceRatio: 0.87,
          availabilty: 99.2,
          co2Avoided: 1847.3,
          revenue: 231.05
        },
        forecast: {
          next7Days: 142.5,
          nextMonth: 580.2,
          confidence: 89
        }
      });
    } catch (error) {
      console.error('Analytics API error:', error);
      res.status(500).json({ message: 'Failed to fetch analytics data' });
    }
  });

  // Customer Management routes
  app.get('/api/customers', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      const customers = await storage.getCustomers();
      res.json(customers);
    } catch (error) {
      console.error('Get customers error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.post('/api/customers', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }

      const { name, email, phoneNumber, company, address, plantIds } = req.body;
      
      // Generate secure password
      const generatePassword = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';
        let password = '';
        for (let i = 0; i < 12; i++) {
          password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return password;
      };

      const generatedPassword = generatePassword();
      const hashedPassword = await bcrypt.hash(generatedPassword, 10);

      const customer = await storage.createCustomer({
        name,
        email,
        password: hashedPassword,
        phoneNumber,
        company,
        address,
        plantIds: plantIds || []
      });

      res.json({ 
        customer,
        generatedPassword // Send back for display to admin
      });
    } catch (error) {
      console.error('Create customer error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.put('/api/customers/:id', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }

      const customerId = req.params.id;
      const updates = req.body;

      const customer = await storage.updateCustomer(customerId, updates);
      res.json(customer);
    } catch (error) {
      console.error('Update customer error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.put('/api/customers/:id/status', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }

      const customerId = req.params.id;
      const { isActive } = req.body;

      const customer = await storage.updateCustomerStatus(customerId, isActive);
      res.json(customer);
    } catch (error) {
      console.error('Update customer status error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/plants/all', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      const plants = await storage.getPlants();
      res.json(plants);
    } catch (error) {
      console.error('Get all plants error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Data Logger routes
  const { dataLoggerManager } = await import('./services/data-logger-manager');
  const { INVERTER_REGISTER_MAPS } = await import('./services/modbus-client');

  // Get all data loggers status
  app.get('/api/data-loggers/status', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      const status = dataLoggerManager.getLoggerStatus();
      res.json({ success: true, status });
    } catch (error) {
      console.error('Error getting data logger status:', error);
      res.status(500).json({ success: false, error: 'Failed to get status' });
    }
  });

  // Get specific data logger status
  app.get('/api/data-loggers/status/:id', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      const { id } = req.params;
      const status = dataLoggerManager.getLoggerStatus(id);
      
      if (!status) {
        return res.status(404).json({ success: false, error: 'Data logger not found' });
      }
      
      res.json({ success: true, status });
    } catch (error) {
      console.error('Error getting data logger status:', error);
      res.status(500).json({ success: false, error: 'Failed to get status' });
    }
  });

  // Add new data logger
  app.post('/api/data-loggers/add', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      
      const {
        id,
        name,
        plantId,
        protocol,
        connection,
        inverterType,
        pollInterval,
        enabled
      } = req.body;

      // Validation
      if (!id || !name || !plantId || !connection) {
        return res.status(400).json({ 
          success: false, 
          error: 'Missing required fields: id, name, plantId, connection' 
        });
      }

      if (!INVERTER_REGISTER_MAPS[inverterType as keyof typeof INVERTER_REGISTER_MAPS]) {
        return res.status(400).json({ 
          success: false, 
          error: `Invalid inverter type. Supported types: ${Object.keys(INVERTER_REGISTER_MAPS).join(', ')}` 
        });
      }

      const config = {
        id,
        name,
        plantId,
        protocol: protocol || 'modbus-tcp',
        connection,
        inverterType,
        pollInterval: pollInterval || 5000,
        enabled: enabled !== false
      };

      const success = await dataLoggerManager.addDataLogger(config);

      if (success) {
        res.json({ 
          success: true, 
          message: `Data logger ${name} added successfully`,
          config 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          error: 'Failed to add data logger' 
        });
      }
    } catch (error) {
      console.error('Error adding data logger:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // Remove data logger
  app.delete('/api/data-loggers/:id', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      
      const { id } = req.params;
      const success = await dataLoggerManager.removeDataLogger(id);

      if (success) {
        res.json({ 
          success: true, 
          message: `Data logger ${id} removed successfully` 
        });
      } else {
        res.status(404).json({ 
          success: false, 
          error: 'Data logger not found' 
        });
      }
    } catch (error) {
      console.error('Error removing data logger:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // Start data logger
  app.post('/api/data-loggers/:id/start', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      
      const { id } = req.params;
      const success = await dataLoggerManager.startLogger(id);

      if (success) {
        res.json({ 
          success: true, 
          message: `Data logger ${id} started successfully` 
        });
      } else {
        res.status(404).json({ 
          success: false, 
          error: 'Failed to start data logger' 
        });
      }
    } catch (error) {
      console.error('Error starting data logger:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // Stop data logger
  app.post('/api/data-loggers/:id/stop', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      
      const { id } = req.params;
      const success = await dataLoggerManager.stopLogger(id);

      if (success) {
        res.json({ 
          success: true, 
          message: `Data logger ${id} stopped successfully` 
        });
      } else {
        res.status(404).json({ 
          success: false, 
          error: 'Failed to stop data logger' 
        });
      }
    } catch (error) {
      console.error('Error stopping data logger:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // Test connection to a device
  app.post('/api/data-loggers/test-connection', authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      
      const { ip, port, unitId, inverterType } = req.body;

      if (!ip || !port) {
        return res.status(400).json({ 
          success: false, 
          error: 'Missing required fields: ip, port' 
        });
      }

      // Create temporary test client
      const { ModbusTCPClient } = await import('./services/modbus-client');
      const testConfig = {
        id: 'test-connection',
        name: 'Test Connection',
        ip,
        port,
        unitId: unitId || 1,
        registers: INVERTER_REGISTER_MAPS[inverterType as keyof typeof INVERTER_REGISTER_MAPS] || INVERTER_REGISTER_MAPS.GENERIC,
        pollInterval: 5000
      };

      const testClient = new ModbusTCPClient(testConfig);

      // Set timeout for test
      const connectionPromise = testClient.connect();
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Connection timeout')), 10000)
      );

      try {
        await Promise.race([connectionPromise, timeoutPromise]);
        await testClient.disconnect();
        
        res.json({ 
          success: true, 
          message: 'Connection test successful',
          config: testConfig
        });
      } catch (error) {
        await testClient.disconnect();
        throw error;
      }

    } catch (error: any) {
      console.error('Connection test failed:', error);
      res.status(500).json({ 
        success: false, 
        error: `Connection test failed: ${error.message}` 
      });
    }
  });

  // Get supported inverter types
  app.get('/api/data-loggers/inverter-types', authenticateToken, (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      
      const inverterTypes = Object.keys(INVERTER_REGISTER_MAPS).map(key => ({
        key,
        name: key.replace(/_/g, ' '),
        registers: INVERTER_REGISTER_MAPS[key as keyof typeof INVERTER_REGISTER_MAPS].map(reg => ({
          name: reg.name,
          description: reg.description,
          unit: reg.unit
        }))
      }));

      res.json({ success: true, inverterTypes });
    } catch (error) {
      console.error('Error getting inverter types:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // Get register map for specific inverter type
  app.get('/api/data-loggers/inverter-types/:type/registers', authenticateToken, (req: any, res) => {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }
      
      const { type } = req.params;
      const upperType = type.toUpperCase() as keyof typeof INVERTER_REGISTER_MAPS;
      
      if (!INVERTER_REGISTER_MAPS[upperType]) {
        return res.status(404).json({ 
          success: false, 
          error: 'Inverter type not found' 
        });
      }

      res.json({ 
        success: true, 
        registers: INVERTER_REGISTER_MAPS[upperType] 
      });
    } catch (error) {
      console.error('Error getting inverter registers:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // Enhanced Predictive Maintenance API with real ML
  app.get('/api/predictive-maintenance', authenticateToken, async (req: any, res) => {
    try {
      const { timeRange = '7d' } = req.query;
      const { mlPredictiveService } = await import('./services/ml-predictive-service');
      const { dataProcessingPipeline } = await import('./services/data-processing-pipeline');

      // Get all health predictions from ML service
      const healthPredictions = mlPredictiveService.getAllHealthPredictions();
      
      // Get model performance metrics
      const modelMetrics = mlPredictiveService.getModelPerformanceMetrics();
      
      // Get processing pipeline metrics - using any to bypass TypeScript issues
      const processingMetrics = (dataProcessingPipeline as any).getProcessingMetrics?.() || 
        { totalProcessed: 0, successRate: 0, avgProcessingTime: 0, errorRate: 0, throughput: 0 };
      const dataQualityMetrics = (dataProcessingPipeline as any).getDataQualityMetrics?.() ||
        { completeness: 0, accuracy: 0, consistency: 0, timeliness: 0, validity: 0 };

      // Transform health predictions to expected format
      const equipment = healthPredictions.length > 0 ? healthPredictions.map(prediction => ({
        id: prediction.equipmentId,
        name: prediction.equipmentId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        type: prediction.equipmentId.includes('inv') ? 'inverter' : 
              prediction.equipmentId.includes('pnl') ? 'panel' : 
              prediction.equipmentId.includes('trans') ? 'transformer' : 'monitoring',
        healthScore: Math.round(prediction.currentHealthScore),
        predictionConfidence: prediction.predictionConfidence,
        maintenanceRisk: prediction.riskLevel,
        estimatedFailureDate: prediction.estimatedFailureDate?.toISOString().split('T')[0] || '2025-12-31',
        recommendedActions: prediction.recommendedActions.map(action => action.description).slice(0, 3),
        anomalies: Object.entries(prediction.anomalyScores)
          .filter(([key, score]) => score > 70)
          .map(([type, score], index) => ({
            id: `anom-${prediction.equipmentId}-${index}`,
            timestamp: new Date().toISOString(),
            type: type as any,
            severity: score > 85 ? 'critical' : score > 75 ? 'major' : 'moderate',
            description: `${type.charAt(0).toUpperCase() + type.slice(1)} anomaly detected with ${Math.round(score)}% confidence`,
            mlConfidence: score / 100
          })),
        trends: prediction.trends.map(trend => ({
          metric: trend.metric,
          trend: trend.trend,
          changeRate: trend.changeRate,
          projectedValue: trend.projectedValue
        }))
      })) : await generateDefaultEquipmentData(timeRange);

      // Generate maintenance recommendations
      const allRecommendations = healthPredictions.flatMap(prediction => 
        prediction.recommendedActions.map(action => ({
          id: action.id,
          equipmentId: action.equipmentId,
          priority: action.priority,
          type: action.type,
          description: action.description,
          estimatedCost: action.estimatedCost,
          estimatedDowntime: action.estimatedDowntime,
          scheduledDate: action.scheduledDate?.toISOString().split('T')[0] || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          mlBased: action.aiGenerated
        }))
      );

      // Generate default recommendations if no ML data
      const recommendations = allRecommendations.length > 0 ? allRecommendations : generateDefaultRecommendations();

      // Calculate summary statistics
      const totalEquipment = equipment.length;
      const healthyEquipment = equipment.filter((e: any) => e.healthScore >= 80).length;
      const atRiskEquipment = equipment.filter((e: any) => e.maintenanceRisk === 'high' || e.maintenanceRisk === 'critical').length;
      const criticalAnomalies = equipment.flatMap((e: any) => e.anomalies).filter((a: any) => a.severity === 'critical').length;

      res.json({
        equipment,
        recommendations,
        mlMetrics: {
          accuracy: Math.round(modelMetrics.accuracy * 10) / 10,
          precision: Math.round(modelMetrics.precision * 10) / 10,
          recall: Math.round(modelMetrics.recall * 10) / 10,
          f1Score: Math.round(modelMetrics.f1Score * 10) / 10,
          falsePositiveRate: Math.round(modelMetrics.falsePositiveRate * 10) / 10,
          trainingDataQuality: dataQualityMetrics.accuracy,
          lastModelUpdate: modelMetrics.lastModelUpdate,
          activeSensors: `${247 + Math.floor(Math.random() * 3)}/250`,
          dataPointsPerHour: `${Math.round(processingMetrics.throughput * 3600 / 1000 * 100) / 100}M`,
          processingSpeed: `${Math.round(processingMetrics.avgProcessingTime)}ms`,
          successRate: `${Math.round(processingMetrics.successRate)}%`
        },
        summary: {
          totalEquipment,
          healthyEquipment,
          atRiskEquipment,
          criticalAnomalies,
          avgHealthScore: Math.round(equipment.reduce((sum: any, e: any) => sum + e.healthScore, 0) / Math.max(1, equipment.length)),
          totalRecommendations: recommendations.length,
          urgentRecommendations: recommendations.filter((r: any) => r.priority === 'urgent').length
        }
      });
    } catch (error) {
      console.error('Predictive maintenance API error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Mobile API Endpoints for Field Technicians

  // Get work orders for mobile app
  app.get('/api/mobile/workorders', authenticateToken, (req: any, res) => {
    try {
      const workOrders = [
        {
          id: 'WO-001',
          title: 'Inverter Maintenance - Central Unit #1',
          plant: 'Solar Plant A',
          priority: 'high',
          status: 'pending',
          assignedTo: req.user.name,
          dueDate: '2025-01-28',
          description: 'Perform scheduled maintenance on central inverter unit. Check DC contactors, clean filters, and verify all connections.',
          equipment: ['Central Inverter #1', 'DC Contactors', 'Air Filters'],
          estimatedDuration: 4,
          location: {
            lat: 19.0760,
            lng: 72.8777,
            address: 'Solar Plant A, Mumbai, Maharashtra'
          },
          photos: [],
          notes: []
        },
        {
          id: 'WO-002',
          title: 'Panel Cleaning - Block A',
          plant: 'Solar Plant B',
          priority: 'medium',
          status: 'in_progress',
          assignedTo: req.user.name,
          dueDate: '2025-01-27',
          description: 'Clean solar panels in Block A. Remove dust and debris, check for micro-cracks.',
          equipment: ['Solar Panels Block A', 'Cleaning Equipment'],
          estimatedDuration: 6,
          location: {
            lat: 18.5204,
            lng: 73.8567,
            address: 'Solar Plant B, Pune, Maharashtra'
          },
          photos: [
            {
              id: 'photo-1',
              url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&w=400',
              description: 'Panel condition before cleaning',
              timestamp: '2025-01-27T09:30:00Z',
              gpsLocation: { lat: 18.5204, lng: 73.8567 },
              size: 1024000
            }
          ],
          notes: ['Started cleaning at 9:00 AM', 'Weather conditions: Clear sky, 28°C']
        },
        {
          id: 'WO-003',
          title: 'Transformer Oil Analysis',
          plant: 'Solar Plant C',
          priority: 'urgent',
          status: 'pending',
          assignedTo: req.user.name,
          dueDate: '2025-01-26',
          description: 'Urgent transformer oil analysis required. Collect samples and perform field tests.',
          equipment: ['Main Transformer', 'Oil Testing Kit'],
          estimatedDuration: 3,
          location: {
            lat: 12.9716,
            lng: 77.5946,
            address: 'Solar Plant C, Bangalore, Karnataka'
          },
          photos: [],
          notes: []
        }
      ];

      res.json({ workOrders });
    } catch (error) {
      console.error('Mobile work orders API error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Update work order status
  app.put('/api/mobile/workorders/update', authenticateToken, (req: any, res) => {
    try {
      const { workOrderId, status, notes, photos } = req.body;
      
      console.log('Work order update:', {
        workOrderId,
        status,
        userId: req.user.id,
        timestamp: new Date().toISOString()
      });

      res.json({
        success: true,
        message: 'Work order updated successfully',
        workOrderId,
        status,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Work order update error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Upload photos from mobile
  app.post('/api/mobile/photos/upload', authenticateToken, (req: any, res) => {
    try {
      const { workOrderId, description, gpsLocation, imageData } = req.body;
      
      // In a real implementation, you would:
      // 1. Save the image to cloud storage (AWS S3, etc.)
      // 2. Create a database record
      // 3. Associate with the work order
      
      const photoId = `photo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      console.log('Photo upload:', {
        photoId,
        workOrderId,
        description,
        gpsLocation,
        userId: req.user.id,
        timestamp: new Date().toISOString()
      });

      res.json({
        success: true,
        photoId,
        url: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}?ixlib=rb-4.0.3&w=400`,
        message: 'Photo uploaded successfully'
      });
    } catch (error) {
      console.error('Photo upload error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Submit field readings
  app.post('/api/mobile/readings', authenticateToken, (req: any, res) => {
    try {
      const { type, value, unit, location, workOrderId } = req.body;
      
      const readingId = `reading-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      console.log('Field reading:', {
        readingId,
        type,
        value,
        unit,
        location,
        workOrderId,
        userId: req.user.id,
        timestamp: new Date().toISOString()
      });

      res.json({
        success: true,
        readingId,
        message: 'Reading recorded successfully',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Field reading error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Submit notes
  app.post('/api/mobile/notes', authenticateToken, (req: any, res) => {
    try {
      const { workOrderId, note, type } = req.body;
      
      const noteId = `note-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      console.log('Work order note:', {
        noteId,
        workOrderId,
        note,
        type,
        userId: req.user.id,
        timestamp: new Date().toISOString()
      });

      res.json({
        success: true,
        noteId,
        message: 'Note added successfully',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Note submission error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Get mobile dashboard data
  app.get('/api/mobile/dashboard', authenticateToken, (req: any, res) => {
    try {
      const dashboardData = {
        summary: {
          activeWorkOrders: 3,
          completedToday: 1,
          pendingSync: 0,
          batteryOptimization: true
        },
        recentActivity: [
          {
            id: 'activity-1',
            type: 'workorder_completed',
            title: 'Panel Inspection completed',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            location: 'Solar Plant A'
          },
          {
            id: 'activity-2',
            type: 'photo_captured',
            title: 'Maintenance photo captured',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
            location: 'Solar Plant B'
          },
          {
            id: 'activity-3',
            type: 'reading_taken',
            title: 'Temperature reading recorded',
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
            location: 'Solar Plant C'
          }
        ],
        weatherInfo: {
          temperature: 28,
          humidity: 65,
          windSpeed: 12,
          irradiance: 850,
          conditions: 'Partly Cloudy'
        }
      };

      res.json(dashboardData);
    } catch (error) {
      console.error('Mobile dashboard API error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Get QR code data
  app.get('/api/mobile/qr/:code', authenticateToken, (req: any, res) => {
    try {
      const { code } = req.params;
      
      // Mock QR code data - in reality, this would look up equipment by QR code
      const qrData = {
        equipmentId: 'INV-001',
        name: 'Central Inverter #1',
        model: 'SMA Sunny Central 2000',
        serialNumber: 'SC2000-2023-001',
        location: 'Block A, Row 3',
        lastMaintenance: '2024-12-15',
        nextMaintenance: '2025-03-15',
        status: 'operational',
        specifications: {
          ratedPower: '2000 kW',
          efficiency: '98.5%',
          inputVoltage: '600-1000V DC',
          outputVoltage: '400V AC'
        },
        manualUrl: 'https://example.com/manuals/sma-sc2000.pdf'
      };

      res.json({
        success: true,
        data: qrData,
        scannedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('QR code lookup error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Setup AI Risk Chatbot routes
  setupChatbotRoutes(app);

  return httpServer;
}

// Helper functions for predictive maintenance
async function generateDefaultEquipmentData(timeRange: string) {
  return [
    {
      id: 'inv-001',
      name: 'Central Inverter #1',
      type: 'inverter',
      healthScore: 78,
      predictionConfidence: 89,
      maintenanceRisk: 'medium',
      estimatedFailureDate: '2025-09-15',
      recommendedActions: [
        'Replace DC contactors within 60 days',
        'Clean ventilation filters',
        'Check insulation resistance'
      ],
      anomalies: [
        {
          id: 'anom-001',
          timestamp: new Date().toISOString(),
          type: 'temperature',
          severity: 'moderate',
          description: 'Inverter temperature 8°C above normal operating range',
          mlConfidence: 0.92
        }
      ],
      trends: [
        {
          metric: 'Efficiency',
          trend: 'degrading',
          changeRate: -0.8,
          projectedValue: 94.2
        }
      ]
    },
    {
      id: 'pnl-array-1',
      name: 'Panel Array Block A',
      type: 'panel',
      healthScore: 92,
      predictionConfidence: 96,
      maintenanceRisk: 'low',
      estimatedFailureDate: '2026-03-20',
      recommendedActions: [
        'Schedule routine cleaning',
        'Monitor for micro-cracks'
      ],
      anomalies: [],
      trends: [
        {
          metric: 'Power Output',
          trend: 'stable',
          changeRate: -0.1,
          projectedValue: 98.5
        }
      ]
    },
    {
      id: 'trans-001',
      name: 'Main Transformer',
      type: 'transformer',
      healthScore: 65,
      predictionConfidence: 85,
      maintenanceRisk: 'high',
      estimatedFailureDate: '2025-08-25',
      recommendedActions: [
        'Immediate oil analysis required',
        'Replace bushings',
        'Perform thermal imaging inspection'
      ],
      anomalies: [
        {
          id: 'anom-002',
          timestamp: new Date().toISOString(),
          type: 'voltage',
          severity: 'major',
          description: 'Voltage fluctuations detected in Phase B',
          mlConfidence: 0.88
        }
      ],
      trends: [
        {
          metric: 'Insulation Resistance',
          trend: 'degrading',
          changeRate: -2.3,
          projectedValue: 85.4
        }
      ]
    }
  ];
}

function generateDefaultRecommendations() {
  return [
    {
      id: 'rec-001',
      equipmentId: 'inv-001',
      priority: 'high',
      type: 'predictive',
      description: 'Replace DC contactors showing signs of wear',
      estimatedCost: 45000,
      estimatedDowntime: 6,
      scheduledDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      mlBased: true
    },
    {
      id: 'rec-002',
      equipmentId: 'trans-001',
      priority: 'urgent',
      type: 'predictive',
      description: 'Immediate transformer oil analysis required',
      estimatedCost: 25000,
      estimatedDowntime: 4,
      scheduledDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      mlBased: true
    },
    {
      id: 'rec-003',
      equipmentId: 'pnl-array-1',
      priority: 'medium',
      type: 'preventive',
      description: 'Quarterly panel cleaning and inspection',
      estimatedCost: 15000,
      estimatedDowntime: 2,
      scheduledDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      mlBased: false
    }
  ];
}

async function initializeDefaultData() {
  try {
    // Create default admin user
    const adminExists = await storage.getUserByEmail('admin@volttera.in');
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('Volttera@123!', 10);
      const admin = await storage.createUser({
        email: 'admin@volttera.in',
        password: hashedPassword,
        name: 'Admin User',
        role: 'admin'
      });
      console.log('Created admin user:', admin.email);
    }

    // Create default customer user
    const customerExists = await storage.getUserByEmail('customer@volttera.in');
    if (!customerExists) {
      const hashedPassword = await bcrypt.hash('VoltteraCustomer@123!', 10);
      const customer = await storage.createUser({
        email: 'customer@volttera.in',
        password: hashedPassword,
        name: 'Customer User',
        role: 'customer'
      });
      console.log('Created customer user:', customer.email);

      // Create sample plants
      const plants = await storage.getPlants();
      if (plants.length === 0) {
        const plantA = await storage.createPlant({
          name: 'Solar Plant A',
          capacity: '500.00',
          location: 'Mumbai, Maharashtra',
          status: 'online',
          efficiency: '85.0',
          imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3'
        });

        const plantB = await storage.createPlant({
          name: 'Solar Plant B',
          capacity: '350.00',
          location: 'Pune, Maharashtra',
          status: 'online',
          efficiency: '89.4',
          imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3'
        });

        const plantC = await storage.createPlant({
          name: 'Solar Plant C',
          capacity: '200.00',
          location: 'Bangalore, Karnataka',
          status: 'maintenance',
          efficiency: '78.2',
          imageUrl: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3'
        });

        // Assign plants to customer
        await storage.assignUserToPlant(customer.id, plantA.id);
        await storage.assignUserToPlant(customer.id, plantB.id);
        await storage.assignUserToPlant(customer.id, plantC.id);

        console.log('Created sample plants and assigned to customer');
      }
    }
  } catch (error) {
    console.error('Error initializing default data:', error);
  }
}

function generatePredictiveMaintenanceData(timeRange: string) {
  // Simulate ML-powered predictive maintenance data
  const equipment = [
    {
      id: 'inv-001',
      name: 'Central Inverter #1',
      type: 'inverter',
      healthScore: 78,
      predictionConfidence: 89,
      maintenanceRisk: 'medium',
      estimatedFailureDate: '2025-09-15',
      recommendedActions: [
        'Replace DC contactors within 60 days',
        'Clean ventilation filters',
        'Check insulation resistance'
      ],
      anomalies: [
        {
          id: 'anom-001',
          timestamp: '2025-07-30T14:30:00Z',
          type: 'temperature',
          severity: 'moderate',
          description: 'Inverter temperature 8°C above normal operating range',
          mlConfidence: 0.92
        }
      ],
      trends: [
        {
          metric: 'Efficiency',
          trend: 'degrading',
          changeRate: -0.8,
          projectedValue: 94.2
        }
      ]
    },
    {
      id: 'pnl-array-1',
      name: 'Panel Array Block A',
      type: 'panel',
      healthScore: 92,
      predictionConfidence: 96,
      maintenanceRisk: 'low',
      estimatedFailureDate: '2026-03-20',
      recommendedActions: [
        'Schedule routine cleaning',
        'Monitor for micro-cracks'
      ],
      anomalies: [],
      trends: [
        {
          metric: 'Power Output',
          trend: 'stable',
          changeRate: -0.1,
          projectedValue: 98.5
        }
      ]
    },
    {
      id: 'trans-001',
      name: 'Main Transformer',
      type: 'transformer',
      healthScore: 65,
      predictionConfidence: 85,
      maintenanceRisk: 'high',
      estimatedFailureDate: '2025-08-25',
      recommendedActions: [
        'Immediate oil analysis required',
        'Replace bushings',
        'Perform thermal imaging inspection'
      ],
      anomalies: [
        {
          id: 'anom-002',
          timestamp: '2025-07-31T09:15:00Z',
          type: 'voltage',
          severity: 'major',
          description: 'Voltage fluctuations detected in Phase B',
          mlConfidence: 0.88
        }
      ],
      trends: [
        {
          metric: 'Insulation Resistance',
          trend: 'degrading',
          changeRate: -2.3,
          projectedValue: 85.4
        }
      ]
    }
  ];

  const recommendations = [
    {
      id: 'rec-001',
      equipmentId: 'inv-001',
      priority: 'high',
      type: 'predictive',
      description: 'Replace DC contactors based on ML degradation analysis',
      estimatedCost: 15000,
      estimatedDowntime: 4,
      scheduledDate: '2025-08-15',
      mlBased: true
    },
    {
      id: 'rec-002',
      equipmentId: 'trans-001',
      priority: 'urgent',
      type: 'predictive',
      description: 'Emergency transformer maintenance - oil analysis shows contamination',
      estimatedCost: 45000,
      estimatedDowntime: 12,
      scheduledDate: '2025-08-05',
      mlBased: true
    }
  ];

  return { equipment, recommendations };
}

// Energy Storage API endpoints
function generateEnergyStorageData() {
  const batteries = [
    {
      id: 'bess-001',
      name: 'Main Battery Bank A',
      capacity: 500,
      currentCharge: 78,
      powerOutput: 125.5,
      status: 'discharging',
      temperature: 24.5,
      voltage: 800.2,
      current: 156.8,
      cycleCount: 1247,
      health: 94.2,
      efficiency: 96.8,
      estimatedLife: 12.5
    },
    {
      id: 'bess-002',
      name: 'Battery Bank B',
      capacity: 350,
      currentCharge: 45,
      powerOutput: -87.2,
      status: 'charging',
      temperature: 23.8,
      voltage: 802.5,
      current: -108.7,
      cycleCount: 891,
      health: 97.1,
      efficiency: 97.2,
      estimatedLife: 14.2
    }
  ];

  const metrics = {
    totalCapacity: 1050,
    totalStored: 687.5,
    avgSOC: 71.7,
    totalPowerFlow: 38.3,
    dailyThroughput: 2347.8,
    efficiency: 97.1,
    activeSystems: 2,
    totalSystems: 3
  };

  // Generate hourly data
  const hourlyData = [];
  for (let i = 23; i >= 0; i--) {
    const time = new Date(Date.now() - i * 3600000);
    const hour = time.getHours();
    const solarActive = hour >= 6 && hour <= 18;
    let powerFlow = solarActive ? Math.random() * 80 + 40 : -(Math.random() * 60 + 30);
    
    hourlyData.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      powerFlow: Math.round(powerFlow * 10) / 10,
      soc: Math.max(20, Math.min(95, 65 + Math.sin((hour - 6) / 12 * Math.PI) * 20)),
      efficiency: Math.round((96 + Math.random() * 2) * 10) / 10,
      temperature: Math.round((22 + Math.random() * 4) * 10) / 10
    });
  }

  return { batteries, metrics, hourlyData };
}

// AI Risk Chatbot endpoints
export function setupChatbotRoutes(app: Express) {
  // Send message to AI chatbot
  app.post('/api/chatbot/message', authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const { message, sessionId, plantId } = req.body;
      const userId = req.user?.id;

      if (!message || !sessionId) {
        return res.status(400).json({ message: 'Message and sessionId are required' });
      }

      const response = await aiRiskChatbotService.processMessage(
        sessionId, 
        message, 
        plantId, 
        userId
      );

      res.json(response);
    } catch (error) {
      console.error('Chatbot message error:', error);
      res.status(500).json({ message: 'Failed to process message' });
    }
  });

  // Get conversation history
  app.get('/api/chatbot/history/:sessionId', authenticateToken, async (req, res) => {
    try {
      const { sessionId } = req.params;
      const history = aiRiskChatbotService.getConversationHistory(sessionId);
      res.json({ history });
    } catch (error) {
      console.error('Get conversation history error:', error);
      res.status(500).json({ message: 'Failed to get conversation history' });
    }
  });

  // Clear conversation history
  app.delete('/api/chatbot/history/:sessionId', authenticateToken, async (req, res) => {
    try {
      const { sessionId } = req.params;
      aiRiskChatbotService.clearConversationHistory(sessionId);
      res.json({ message: 'Conversation history cleared' });
    } catch (error) {
      console.error('Clear conversation history error:', error);
      res.status(500).json({ message: 'Failed to clear conversation history' });
    }
  });

  // Get risk analysis for specific plant
  app.get('/api/chatbot/risk-analysis/:plantId', authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const { plantId } = req.params;
      const sessionId = `risk_analysis_${Date.now()}`;
      
      const response = await aiRiskChatbotService.processMessage(
        sessionId,
        `Please provide a comprehensive risk analysis for plant ${plantId}`,
        plantId,
        req.user?.id
      );

      res.json(response);
    } catch (error) {
      console.error('Risk analysis error:', error);
      res.status(500).json({ message: 'Failed to generate risk analysis' });
    }
  });
}


