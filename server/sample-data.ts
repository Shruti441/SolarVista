import { storage } from './storage';
import { 
  type InsertPlant, 
  type InsertPlantData, 
  type InsertWeatherData, 
  type InsertAlert,
  type InsertWorkOrder,
  type InsertEnergyStorage,
  type InsertFinancialData,
  type InsertInverter,
  type InsertHistoricalData
} from '@shared/schema';

export async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Create sample plants
    const plants: InsertPlant[] = [
      {
        name: 'Delhi Solar Park',
        capacity: '500.00',
        location: 'New Delhi, India',
        status: 'online',
        efficiency: '89.50',
        imageUrl: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400'
      },
      {
        name: 'Bangalore Tech Hub Solar',
        capacity: '750.00',
        location: 'Bangalore, Karnataka',
        status: 'online',
        efficiency: '91.20',
        imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400'
      },
      {
        name: 'Mumbai Industrial Solar',
        capacity: '300.00',
        location: 'Mumbai, Maharashtra',
        status: 'maintenance',
        efficiency: '87.80',
        imageUrl: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=400'
      },
      {
        name: 'Chennai Coastal Solar',
        capacity: '950.00',
        location: 'Chennai, Tamil Nadu',
        status: 'online',
        efficiency: '88.90',
        imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400'
      }
    ];

    const createdPlants = [];
    for (const plant of plants) {
      const createdPlant = await storage.createPlant(plant);
      createdPlants.push(createdPlant);
      console.log(`Created plant: ${createdPlant.name}`);
    }

    // Create sample plant data for each plant
    for (const plant of createdPlants) {
      const capacity = parseFloat(plant.capacity);
      const currentPower = (capacity * (0.6 + Math.random() * 0.3)).toFixed(2);
      const dailyEnergy = (capacity * 4.5 + Math.random() * 500).toFixed(2);
      const performanceRatio = (85 + Math.random() * 10).toFixed(2);
      const co2Savings = (parseFloat(dailyEnergy) * 0.85 / 1000).toFixed(2);

      const plantData: InsertPlantData = {
        plantId: plant.id,
        currentPower,
        dailyEnergy,
        performanceRatio,
        availability: (95 + Math.random() * 4).toFixed(2),
        co2Savings
      };

      await storage.createPlantData(plantData);
      console.log(`Created plant data for: ${plant.name}`);
    }

    // Create sample weather data
    for (const plant of createdPlants) {
      const weatherData: InsertWeatherData = {
        plantId: plant.id,
        irradiance: (700 + Math.random() * 300).toFixed(2),
        windSpeed: (5 + Math.random() * 15).toFixed(2),
        moduleTemperature: (35 + Math.random() * 20).toFixed(2),
        ambientTemperature: (25 + Math.random() * 15).toFixed(2),
        humidity: (40 + Math.random() * 40).toFixed(2),
        pressure: (1010 + Math.random() * 20).toFixed(2),
        uvIndex: (6 + Math.random() * 4).toFixed(1),
        cloudCover: (Math.random() * 60).toFixed(0),
        visibility: (15 + Math.random() * 10).toFixed(1)
      };

      await storage.createWeatherData(weatherData);
      console.log(`Created weather data for: ${plant.name}`);
    }

    // Create sample alerts
    const alertTypes = ['critical', 'high', 'medium', 'info'];
    const alertTitles = [
      'Inverter Temperature Alert',
      'Low Performance Detected',
      'Cleaning Required',
      'System Update Available',
      'Maintenance Due'
    ];

    for (let i = 0; i < 10; i++) {
      const plant = createdPlants[Math.floor(Math.random() * createdPlants.length)];
      const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      const title = alertTitles[Math.floor(Math.random() * alertTitles.length)];
      
      const alert: InsertAlert = {
        plantId: plant.id,
        type: alertType,
        title: title,
        description: `Alert description for ${title} at ${plant.name}`,
        status: Math.random() > 0.3 ? 'active' : 'resolved',
        metadata: { severity: alertType, equipment: 'INV-001' }
      };

      await storage.createAlert(alert);
    }
    console.log('Created sample alerts');

    // Create sample work orders
    const workOrderTypes = ['maintenance', 'inspection', 'repair'];
    const priorities = ['low', 'medium', 'high', 'urgent'];
    const statuses = ['pending', 'assigned', 'in_progress', 'completed'];

    for (let i = 0; i < 15; i++) {
      const plant = createdPlants[Math.floor(Math.random() * createdPlants.length)];
      const type = workOrderTypes[Math.floor(Math.random() * workOrderTypes.length)];
      const priority = priorities[Math.floor(Math.random() * priorities.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      const workOrder: InsertWorkOrder = {
        plantId: plant.id,
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} - ${plant.name}`,
        description: `Scheduled ${type} work for ${plant.name}`,
        type,
        priority,
        status,
        assignedTo: `Technician ${i + 1}`,
        dueDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
        estimatedDuration: 2 + Math.floor(Math.random() * 6),
        location: { lat: 28.6139 + Math.random() * 0.1, lng: 77.2090 + Math.random() * 0.1, address: plant.location },
        equipment: ['INV-001', 'PANEL-GROUP-A'],
        photos: [],
        notes: []
      };

      await storage.createWorkOrder(workOrder);
    }
    console.log('Created sample work orders');

    // Create sample energy storage systems
    for (const plant of createdPlants) {
      const batteryCapacity = parseFloat(plant.capacity) * 0.5; // 50% of plant capacity
      
      const energyStorageData: InsertEnergyStorage = {
        plantId: plant.id,
        name: `${plant.name} - Battery Bank`,
        type: 'lithium_ion',
        capacity: batteryCapacity.toFixed(2),
        maxChargePower: (batteryCapacity * 0.5).toFixed(2),
        maxDischargePower: (batteryCapacity * 0.5).toFixed(2),
        soc: (20 + Math.random() * 60).toFixed(2),
        voltage: (400 + Math.random() * 100).toFixed(2),
        current: (50 + Math.random() * 150).toFixed(2),
        temperature: (25 + Math.random() * 15).toFixed(2),
        cycleCount: Math.floor(300 + Math.random() * 1000),
        health: (85 + Math.random() * 12).toFixed(2),
        status: 'standby'
      };

      await storage.createEnergyStorage(energyStorageData);
      console.log(`Created energy storage for: ${plant.name}`);
    }

    // Create sample inverters
    const inverterBrands = ['ABB', 'SMA', 'Huawei', 'SolarEdge', 'Fronius'];
    let inverterCounter = 1;

    for (const plant of createdPlants) {
      const numInverters = Math.ceil(parseFloat(plant.capacity) / 100); // 1 inverter per 100kW
      
      for (let i = 0; i < numInverters; i++) {
        const brand = inverterBrands[Math.floor(Math.random() * inverterBrands.length)];
        const capacity = Math.min(100, parseFloat(plant.capacity) - (i * 100));
        
        const inverter: InsertInverter = {
          plantId: plant.id,
          name: `INV-${String(inverterCounter).padStart(3, '0')}`,
          brand,
          model: `${brand}-${capacity}K`,
          capacity: capacity.toFixed(2),
          serialNumber: `${brand}${Date.now()}${i}`,
          modbusAddress: 1 + i,
          ipAddress: `192.168.1.${100 + inverterCounter}`,
          status: 'online',
          temperature: (35 + Math.random() * 20).toFixed(2),
          dcVoltage: (600 + Math.random() * 200).toFixed(2),
          dcCurrent: (50 + Math.random() * 100).toFixed(2),
          acVoltage: (400 + Math.random() * 50).toFixed(2),
          acCurrent: (40 + Math.random() * 80).toFixed(2),
          frequency: (49.9 + Math.random() * 0.2).toFixed(2),
          activePower: (capacity * 0.8 + Math.random() * capacity * 0.2).toFixed(2),
          reactivePower: (5 + Math.random() * 10).toFixed(2),
          powerFactor: (0.95 + Math.random() * 0.04).toFixed(3),
          efficiency: (95 + Math.random() * 3).toFixed(2),
          totalEnergy: (capacity * 1000 + Math.random() * 5000).toFixed(2),
          dailyEnergy: (capacity * 4.5 + Math.random() * 50).toFixed(2)
        };

        await storage.createInverter(inverter);
        inverterCounter++;
      }
    }
    console.log('Created sample inverters');

    // Create sample financial data
    const currentYear = new Date().getFullYear();
    
    for (const plant of createdPlants) {
      const capacity = parseFloat(plant.capacity);
      
      for (let month = 1; month <= 12; month++) {
        const baseProduction = capacity * 100 + Math.random() * 200; // kWh per month
        const tariffRate = 4.5 + Math.random() * 1.5; // ₹ per kWh
        const revenue = baseProduction * tariffRate;
        
        const financialData: InsertFinancialData = {
          plantId: plant.id,
          month,
          year: currentYear,
          energyProduced: baseProduction.toFixed(2),
          energyConsumed: (baseProduction * 0.02).toFixed(2), // 2% self consumption
          energySold: (baseProduction * 0.98).toFixed(2),
          revenue: revenue.toFixed(2),
          operatingCosts: (revenue * 0.15).toFixed(2), // 15% operating costs
          maintenanceCosts: (revenue * 0.05).toFixed(2), // 5% maintenance costs
          netProfit: (revenue * 0.8).toFixed(2), // 80% net profit
          tariffRate: tariffRate.toFixed(4),
          co2Avoided: (baseProduction * 0.85 / 1000).toFixed(3) // tons of CO2
        };

        await storage.createFinancialData(financialData);
      }
      
      console.log(`Created financial data for: ${plant.name}`);
    }

    // Create sample historical data
    for (const plant of createdPlants) {
      const capacity = parseFloat(plant.capacity);
      
      for (let days = 30; days >= 0; days--) {
        const date = new Date();
        date.setDate(date.getDate() - days);
        
        // Generate hourly data for the day
        const hourlyData = [];
        let dailyTotal = 0;
        let peakPower = 0;
        
        for (let hour = 0; hour < 24; hour++) {
          let power = 0;
          if (hour >= 6 && hour <= 18) {
            const normalizedHour = (hour - 6) / 12;
            const basePower = Math.sin(normalizedHour * Math.PI) * capacity;
            power = basePower * (0.7 + Math.random() * 0.3);
            dailyTotal += power;
            peakPower = Math.max(peakPower, power);
          }
          hourlyData.push(power.toFixed(2));
        }
        
        const historicalData: InsertHistoricalData = {
          plantId: plant.id,
          date,
          hourlyData,
          dailyEnergy: dailyTotal.toFixed(2),
          peakPower: peakPower.toFixed(2),
          avgEfficiency: (85 + Math.random() * 10).toFixed(2)
        };

        await storage.createHistoricalData(historicalData);
      }
      
      console.log(`Created historical data for: ${plant.name}`);
    }

    console.log('Database seeding completed successfully!');
    
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Function to clear all data (useful for testing)
export async function clearDatabase() {
  // Implementation would clear all tables
  console.log('Database clearing not implemented yet');
}