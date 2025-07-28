// Utility functions for generating realistic solar plant mock data
// These functions create data that follows realistic solar generation patterns

export interface SolarDataPoint {
  timestamp: string;
  power: number;
  irradiance: number;
  temperature: number;
  windSpeed: number;
  humidity: number;
}

export interface PlantSummary {
  id: string;
  name: string;
  capacity: number;
  currentPower: number;
  dailyEnergy: number;
  efficiency: number;
  status: 'online' | 'offline' | 'maintenance';
}

/**
 * Generate realistic solar irradiance data based on time of day
 */
export const generateIrradianceForHour = (hour: number, date: Date = new Date()): number => {
  // No irradiance at night
  if (hour < 5 || hour > 19) return 0;
  
  // Calculate solar elevation angle approximation
  const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
  const solarNoon = 12;
  const hoursFromNoon = Math.abs(hour - solarNoon);
  
  // Peak irradiance around solar noon, decreasing with distance from noon
  const maxIrradiance = 1000; // W/m² on a clear day
  const baseIrradiance = Math.cos((hoursFromNoon / 7) * (Math.PI / 2)) * maxIrradiance;
  
  // Add weather variability (clouds, atmospheric conditions)
  const weatherFactor = 0.7 + Math.random() * 0.3; // 70-100% of theoretical max
  
  return Math.max(0, baseIrradiance * weatherFactor);
};

/**
 * Generate realistic power output based on irradiance and plant characteristics
 */
export const generatePowerOutput = (
  irradiance: number, 
  capacity: number, 
  efficiency: number = 0.15
): number => {
  if (irradiance === 0) return 0;
  
  // Standard Test Conditions: 1000 W/m² irradiance
  const stcIrradiance = 1000;
  const powerRatio = irradiance / stcIrradiance;
  
  // Calculate theoretical power output
  const theoreticalPower = capacity * powerRatio;
  
  // Apply system efficiency and losses
  const systemEfficiency = efficiency * (0.85 + Math.random() * 0.15); // 85-100% of rated efficiency
  const actualPower = theoreticalPower * systemEfficiency;
  
  return Math.max(0, actualPower);
};

/**
 * Generate ambient temperature based on time of day and season
 */
export const generateTemperature = (hour: number, baseTemp: number = 25): number => {
  // Temperature variation throughout the day
  const tempVariation = 8; // ±8°C variation
  const hourFactor = Math.sin(((hour - 6) / 12) * Math.PI); // Peak at 2 PM (hour 14)
  
  return baseTemp + (hourFactor * tempVariation) + (Math.random() - 0.5) * 3;
};

/**
 * Generate module temperature (higher than ambient due to solar heating)
 */
export const generateModuleTemperature = (ambientTemp: number, irradiance: number): number => {
  // Module temperature increases with irradiance
  const temperatureRise = (irradiance / 1000) * 30; // Up to 30°C rise at peak irradiance
  return ambientTemp + temperatureRise + (Math.random() - 0.5) * 2;
};

/**
 * Generate wind speed with realistic patterns
 */
export const generateWindSpeed = (): number => {
  // Typical wind speeds for solar installations (5-20 km/h)
  const baseWind = 8;
  const variation = 6;
  return baseWind + (Math.random() * variation * 2 - variation);
};

/**
 * Generate humidity with daily patterns
 */
export const generateHumidity = (hour: number): number => {
  // Higher humidity in early morning, lower during hot afternoon
  const baseHumidity = 60;
  const dailyVariation = -15 * Math.sin(((hour - 6) / 12) * Math.PI);
  return Math.max(30, Math.min(90, baseHumidity + dailyVariation + (Math.random() - 0.5) * 10));
};

/**
 * Generate a complete dataset for a 24-hour period
 */
export const generateDailyData = (
  plantCapacity: number, 
  date: Date = new Date()
): SolarDataPoint[] => {
  const data: SolarDataPoint[] = [];
  
  for (let hour = 0; hour < 24; hour++) {
    const irradiance = generateIrradianceForHour(hour, date);
    const ambientTemp = generateTemperature(hour);
    const moduleTemp = generateModuleTemperature(ambientTemp, irradiance);
    const power = generatePowerOutput(irradiance, plantCapacity);
    
    data.push({
      timestamp: new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour).toISOString(),
      power: Math.round(power * 10) / 10,
      irradiance: Math.round(irradiance),
      temperature: Math.round(ambientTemp * 10) / 10,
      windSpeed: Math.round(generateWindSpeed() * 10) / 10,
      humidity: Math.round(generateHumidity(hour))
    });
  }
  
  return data;
};

/**
 * Generate weekly energy totals
 */
export const generateWeeklyData = (plantCapacity: number): Array<{day: string, energy: number}> => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  return days.map(day => {
    // Generate daily total energy (sum of hourly generation)
    const dailyData = generateDailyData(plantCapacity);
    const totalEnergy = dailyData.reduce((sum, point) => sum + point.power, 0);
    
    return {
      day,
      energy: Math.round(totalEnergy)
    };
  });
};

/**
 * Calculate daily energy from hourly power data
 */
export const calculateDailyEnergy = (hourlyPowerData: number[]): number => {
  // Sum of hourly power values gives daily energy in kWh
  return hourlyPowerData.reduce((sum, power) => sum + power, 0);
};

/**
 * Calculate performance ratio
 */
export const calculatePerformanceRatio = (
  actualEnergy: number, 
  theoreticalEnergy: number
): number => {
  if (theoreticalEnergy === 0) return 0;
  return Math.min(100, (actualEnergy / theoreticalEnergy) * 100);
};

/**
 * Calculate CO2 savings based on energy generation
 */
export const calculateCO2Savings = (energyKWh: number): number => {
  // Typical CO2 emission factor for grid electricity in India: ~0.82 kg CO2/kWh
  const emissionFactor = 0.82; // kg CO2 per kWh
  return (energyKWh * emissionFactor) / 1000; // Convert to tons
};

/**
 * Generate realistic alert scenarios
 */
export const generateAlertScenarios = () => {
  const scenarios = [
    {
      type: 'critical',
      title: 'Inverter Communication Lost',
      description: 'String inverter has lost communication with data logger',
      probability: 0.05 // 5% chance
    },
    {
      type: 'high',
      title: 'High Module Temperature Alert',
      description: 'Module temperature exceeding optimal range (>50°C)',
      probability: 0.15 // 15% chance
    },
    {
      type: 'medium',
      title: 'Low Irradiance Detected',
      description: 'Solar irradiance below expected levels during peak hours',
      probability: 0.25 // 25% chance
    },
    {
      type: 'info',
      title: 'Maintenance Reminder',
      description: 'Scheduled maintenance due within 7 days',
      probability: 0.10 // 10% chance
    }
  ];
  
  return scenarios.filter(scenario => Math.random() < scenario.probability);
};

/**
 * Real-time data simulation helpers
 */
export const getRealtimeMultiplier = (): number => {
  // Simulate real-time fluctuations in power generation
  return 0.9 + Math.random() * 0.2; // 90-110% of expected value
};

export const isSystemOnline = (): boolean => {
  // 99% uptime simulation
  return Math.random() > 0.01;
};
