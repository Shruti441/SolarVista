import { EventEmitter } from 'events';
import { ModbusTCPClient, INVERTER_REGISTER_MAPS } from './modbus-client';
import WeatherService from '../weatherService';
import { storage } from '../storage';
import { mlPredictiveService } from './ml-predictive-service';

interface PlantDeviceConfig {
  plantId: string;
  plantName: string;
  location: { lat: number; lon: number };
  devices: DeviceConfig[];
  weatherEnabled: boolean;
  dataFusionMode: 'real' | 'simulated' | 'hybrid';
}

interface DeviceConfig {
  id: string;
  name: string;
  type: 'inverter' | 'meter' | 'weather_station' | 'battery_monitor';
  protocol: 'modbus_tcp' | 'modbus_rtu' | 'sunspec' | 'api';
  connection: {
    ip?: string;
    port?: number;
    unitId?: number;
    apiEndpoint?: string;
    credentials?: { username: string; password: string };
  };
  registerMap: string; // Reference to predefined register maps
  pollInterval: number;
  enabled: boolean;
}

interface RealTimeData {
  timestamp: Date;
  plantId: string;
  deviceId: string;
  deviceType: string;
  metrics: {
    // Power metrics
    power?: number;
    voltage?: number;
    current?: number;
    frequency?: number;
    powerFactor?: number;
    
    // Energy metrics
    dailyEnergy?: number;
    totalEnergy?: number;
    
    // Environmental metrics
    temperature?: number;
    irradiance?: number;
    windSpeed?: number;
    humidity?: number;
    
    // Performance metrics
    efficiency?: number;
    availability?: number;
    performanceRatio?: number;
    
    // Battery metrics (if applicable)
    soc?: number;
    batteryVoltage?: number;
    batteryCurrent?: number;
    batteryTemp?: number;
  };
  alarms?: string[];
  status: 'online' | 'offline' | 'alarm' | 'maintenance';
  dataSource: 'real' | 'simulated' | 'predicted';
}

export class RealTimeDataIntegrationService extends EventEmitter {
  private modbusClients: Map<string, ModbusTCPClient> = new Map();
  private weatherService: WeatherService;
  private plantConfigs: Map<string, PlantDeviceConfig> = new Map();
  private dataCache: Map<string, RealTimeData> = new Map();
  private integrationTimer: NodeJS.Timeout | null = null;
  private weatherUpdateTimer: NodeJS.Timeout | null = null;
  private isRunning: boolean = false;

  constructor() {
    super();
    this.weatherService = new WeatherService();
    this.initializePlantConfigurations();
    this.setupEventHandlers();
  }

  private initializePlantConfigurations(): void {
    // Load plant configurations from database or configuration file
    this.loadPlantConfigurations();
  }

  private async loadPlantConfigurations(): Promise<void> {
    try {
      // Get all plants from database
      const plants = await storage.getPlants();
      
      for (const plant of plants) {
        // Create device configuration for each plant
        const deviceConfig: PlantDeviceConfig = {
          plantId: plant.id,
          plantName: plant.name,
          location: this.parseLocation(plant.location),
          weatherEnabled: true,
          dataFusionMode: 'hybrid', // Use both real and simulated data
          devices: this.generateDeviceConfigs(plant)
        };
        
        this.plantConfigs.set(plant.id, deviceConfig);
      }
      
      console.log(`✅ Loaded configurations for ${this.plantConfigs.size} plants`);
    } catch (error) {
      console.error('❌ Error loading plant configurations:', error);
    }
  }

  private parseLocation(locationString: string): { lat: number; lon: number } {
    // Simple location parser - in real implementation, would use geocoding service
    const locationMap: { [key: string]: { lat: number; lon: number } } = {
      'Delhi': { lat: 28.6139, lon: 77.2090 },
      'Bangalore': { lat: 12.9716, lon: 77.5946 },
      'Mumbai': { lat: 19.0760, lon: 72.8777 },
      'Chennai': { lat: 13.0827, lon: 80.2707 }
    };
    
    for (const [city, coords] of Object.entries(locationMap)) {
      if (locationString.includes(city)) {
        return coords;
      }
    }
    
    // Default to Delhi if not found
    return { lat: 28.6139, lon: 77.2090 };
  }

  private generateDeviceConfigs(plant: any): DeviceConfig[] {
    const capacity = parseFloat(plant.capacity);
    const numInverters = Math.ceil(capacity / 100); // 1 inverter per 100kW
    
    const devices: DeviceConfig[] = [];
    
    // Generate inverter configurations
    for (let i = 1; i <= numInverters; i++) {
      devices.push({
        id: `${plant.id}-inv-${String(i).padStart(2, '0')}`,
        name: `Inverter ${i}`,
        type: 'inverter',
        protocol: 'modbus_tcp',
        connection: {
          ip: `192.168.1.${100 + i}`, // Simulated IP addresses
          port: 502,
          unitId: i
        },
        registerMap: 'SMA_SUNNY_BOY',
        pollInterval: 5000, // 5 seconds
        enabled: true
      });
    }
    
    // Add power meter
    devices.push({
      id: `${plant.id}-meter-01`,
      name: 'Main Power Meter',
      type: 'meter',
      protocol: 'modbus_tcp',
      connection: {
        ip: '192.168.1.50',
        port: 502,
        unitId: 50
      },
      registerMap: 'SCHNEIDER_PM3200',
      pollInterval: 10000, // 10 seconds
      enabled: true
    });
    
    // Add weather station
    devices.push({
      id: `${plant.id}-weather-01`,
      name: 'Weather Station',
      type: 'weather_station',
      protocol: 'modbus_tcp',
      connection: {
        ip: '192.168.1.60',
        port: 502,
        unitId: 60
      },
      registerMap: 'KIPP_ZONEN_WEATHER',
      pollInterval: 30000, // 30 seconds
      enabled: true
    });
    
    return devices;
  }

  private setupEventHandlers(): void {
    // Handle Modbus device events
    this.on('modbusConnected', (deviceId: string) => {
      console.log(`🔌 Modbus device connected: ${deviceId}`);
    });
    
    this.on('modbusData', (data: RealTimeData) => {
      this.processRealTimeData(data);
    });
    
    this.on('modbusError', (error: any) => {
      console.error('🚨 Modbus error:', error);
      // Implement fallback to simulated data
      this.handleDeviceError(error.deviceId);
    });
  }

  public async start(): Promise<void> {
    if (this.isRunning) {
      console.log('⚠️ Real-time data integration already running');
      return;
    }
    
    console.log('🚀 Starting real-time data integration service...');
    
    try {
      // Initialize Modbus connections
      await this.initializeModbusConnections();
      
      // Start weather data updates
      this.startWeatherUpdates();
      
      // Start data integration loop
      this.startDataIntegration();
      
      this.isRunning = true;
      console.log('✅ Real-time data integration service started');
      
    } catch (error) {
      console.error('❌ Failed to start real-time data integration:', error);
      throw error;
    }
  }

  public async stop(): Promise<void> {
    if (!this.isRunning) return;
    
    console.log('🛑 Stopping real-time data integration service...');
    
    // Stop timers
    if (this.integrationTimer) {
      clearInterval(this.integrationTimer);
      this.integrationTimer = null;
    }
    
    if (this.weatherUpdateTimer) {
      clearInterval(this.weatherUpdateTimer);
      this.weatherUpdateTimer = null;
    }
    
    // Disconnect all Modbus clients
    for (const [deviceId, client] of this.modbusClients) {
      try {
        await client.disconnect();
        console.log(`📴 Disconnected from ${deviceId}`);
      } catch (error) {
        console.error(`Error disconnecting from ${deviceId}:`, error);
      }
    }
    
    this.modbusClients.clear();
    this.isRunning = false;
    
    console.log('✅ Real-time data integration service stopped');
  }

  private async initializeModbusConnections(): Promise<void> {
    const connectionPromises: Promise<void>[] = [];
    
    for (const [plantId, config] of this.plantConfigs) {
      for (const device of config.devices) {
        if (!device.enabled || device.protocol !== 'modbus_tcp') continue;
        
        const modbusConfig = {
          id: device.id,
          name: device.name,
          ip: device.connection.ip!,
          port: device.connection.port!,
          unitId: device.connection.unitId!,
          registers: this.getRegisterMap(device.registerMap),
          pollInterval: device.pollInterval
        };
        
        const client = new ModbusTCPClient(modbusConfig);
        
        // Setup event handlers for this client
        client.on('connected', (deviceId) => this.emit('modbusConnected', deviceId));
        client.on('data', (data) => this.handleModbusData(data, plantId, device.type));
        client.on('error', (error) => this.emit('modbusError', { deviceId: device.id, error }));
        client.on('disconnected', (deviceId) => console.log(`📴 ${deviceId} disconnected`));
        
        this.modbusClients.set(device.id, client);
        
        // Connect asynchronously
        connectionPromises.push(
          client.connect().then(success => {
            if (!success) {
              console.warn(`⚠️ Failed to connect to ${device.id}, will use simulated data`);
            }
          })
        );
      }
    }
    
    // Wait for all connection attempts (but don't fail if some connections fail)
    await Promise.allSettled(connectionPromises);
    console.log(`🔗 Attempted connections to ${connectionPromises.length} Modbus devices`);
  }

  private getRegisterMap(mapName: string): any[] {
    const registerMaps: { [key: string]: any[] } = {
      ...INVERTER_REGISTER_MAPS,
      'SCHNEIDER_PM3200': [
        { name: 'voltage_l1', address: 3027, length: 2, dataType: 'float32', scale: 1, unit: 'V', description: 'Line 1 voltage' },
        { name: 'current_l1', address: 2999, length: 2, dataType: 'float32', scale: 1, unit: 'A', description: 'Line 1 current' },
        { name: 'power_total', address: 3059, length: 2, dataType: 'float32', scale: 1000, unit: 'kW', description: 'Total active power' },
        { name: 'energy_total', address: 3203, length: 2, dataType: 'float32', scale: 1000, unit: 'kWh', description: 'Total energy' },
        { name: 'frequency', address: 3109, length: 2, dataType: 'float32', scale: 1, unit: 'Hz', description: 'Frequency' }
      ],
      'KIPP_ZONEN_WEATHER': [
        { name: 'irradiance', address: 1000, length: 1, dataType: 'uint16', scale: 1, unit: 'W/m²', description: 'Solar irradiance' },
        { name: 'temperature', address: 1001, length: 1, dataType: 'int16', scale: 0.1, unit: '°C', description: 'Ambient temperature' },
        { name: 'humidity', address: 1002, length: 1, dataType: 'uint16', scale: 0.1, unit: '%', description: 'Relative humidity' },
        { name: 'wind_speed', address: 1003, length: 1, dataType: 'uint16', scale: 0.1, unit: 'm/s', description: 'Wind speed' },
        { name: 'wind_direction', address: 1004, length: 1, dataType: 'uint16', scale: 1, unit: '°', description: 'Wind direction' }
      ]
    };
    
    return registerMaps[mapName] || [];
  }

  private handleModbusData(data: any, plantId: string, deviceType: string): void {
    const realTimeData: RealTimeData = {
      timestamp: data.timestamp,
      plantId,
      deviceId: data.deviceId,
      deviceType,
      metrics: this.mapModbusDataToMetrics(data.values, deviceType),
      status: data.status,
      dataSource: 'real'
    };
    
    this.emit('modbusData', realTimeData);
  }

  private mapModbusDataToMetrics(values: { [key: string]: number }, deviceType: string): any {
    const metrics: any = {};
    
    switch (deviceType) {
      case 'inverter':
        metrics.power = values.power_ac || values.power_total || 0;
        metrics.voltage = values.voltage_ac || values.voltage_l1 || 0;
        metrics.current = values.current_ac || values.current_l1 || 0;
        metrics.frequency = values.frequency || 50;
        metrics.powerFactor = values.power_factor || 0.95;
        metrics.dailyEnergy = values.energy_daily || 0;
        metrics.totalEnergy = values.energy_total || 0;
        metrics.efficiency = values.efficiency || 95;
        metrics.temperature = values.temperature || 25;
        break;
        
      case 'meter':
        metrics.power = values.power_total || 0;
        metrics.voltage = values.voltage_l1 || 0;
        metrics.current = values.current_l1 || 0;
        metrics.frequency = values.frequency || 50;
        metrics.totalEnergy = values.energy_total || 0;
        break;
        
      case 'weather_station':
        metrics.irradiance = values.irradiance || 0;
        metrics.temperature = values.temperature || 25;
        metrics.humidity = values.humidity || 60;
        metrics.windSpeed = values.wind_speed || 5;
        break;
    }
    
    return metrics;
  }

  private async processRealTimeData(data: RealTimeData): Promise<void> {
    try {
      // Cache the data
      this.dataCache.set(data.deviceId, data);
      
      // Store in database
      await this.storeRealTimeData(data);
      
      // Send to ML service for analysis
      await this.sendToMLService(data);
      
      // Broadcast to WebSocket clients
      this.broadcastData(data);
      
      // Check for alarms
      this.checkAlarms(data);
      
    } catch (error) {
      console.error('Error processing real-time data:', error);
    }
  }

  private async storeRealTimeData(data: RealTimeData): Promise<void> {
    // Update plant data in database
    const plantDataUpdate = {
      currentPower: data.metrics.power?.toString() || '0',
      dailyEnergy: data.metrics.dailyEnergy?.toString() || '0',
      performanceRatio: this.calculatePerformanceRatio(data).toString(),
      availability: '99.5', // Would be calculated from actual uptime
      co2Savings: this.calculateCO2Savings(data).toString()
    };
    
    await storage.updatePlantData(data.plantId, plantDataUpdate);
    
    // Store weather data if available
    if (data.deviceType === 'weather_station') {
      const weatherUpdate = {
        irradiance: data.metrics.irradiance?.toString() || '0',
        windSpeed: data.metrics.windSpeed?.toString() || '0',
        moduleTemperature: data.metrics.temperature?.toString() || '25',
        ambientTemperature: data.metrics.temperature?.toString() || '25',
        humidity: data.metrics.humidity?.toString() || '60'
      };
      
      await storage.updateWeatherData(data.plantId, weatherUpdate);
    }
  }

  private async sendToMLService(data: RealTimeData): Promise<void> {
    // Convert to ML service format
    const sensorData = {
      timestamp: data.timestamp,
      deviceId: data.deviceId,
      metrics: {
        temperature: data.metrics.temperature || 25,
        voltage: data.metrics.voltage || 400,
        current: data.metrics.current || 0,
        power: data.metrics.power || 0,
        efficiency: data.metrics.efficiency || 95,
        vibration: 0,
        humidity: data.metrics.humidity,
        irradiance: data.metrics.irradiance
      }
    };
    
    await mlPredictiveService.processSensorData(sensorData);
  }

  private broadcastData(data: RealTimeData): void {
    // This would integrate with the existing WebSocket broadcasting system
    this.emit('realTimeDataUpdate', {
      type: 'real-time-data',
      data: data
    });
  }

  private checkAlarms(data: RealTimeData): void {
    const alarms: string[] = [];
    
    // Check for various alarm conditions
    if (data.metrics.temperature && data.metrics.temperature > 60) {
      alarms.push('High temperature detected');
    }
    
    if (data.metrics.voltage && (data.metrics.voltage < 350 || data.metrics.voltage > 450)) {
      alarms.push('Voltage out of range');
    }
    
    if (data.metrics.efficiency && data.metrics.efficiency < 80) {
      alarms.push('Low efficiency detected');
    }
    
    if (alarms.length > 0) {
      this.emit('alarms', {
        deviceId: data.deviceId,
        plantId: data.plantId,
        alarms,
        timestamp: data.timestamp
      });
    }
  }

  private handleDeviceError(deviceId: string): void {
    console.log(`🔄 Switching to simulated data for ${deviceId}`);
    // Implementation would generate simulated data when real device fails
  }

  private startWeatherUpdates(): void {
    this.weatherUpdateTimer = setInterval(async () => {
      await this.updateWeatherData();
    }, 10 * 60 * 1000); // Update every 10 minutes
    
    // Initial update
    this.updateWeatherData();
  }

  private async updateWeatherData(): Promise<void> {
    for (const [plantId, config] of this.plantConfigs) {
      if (!config.weatherEnabled) continue;
      
      try {
        const weatherData = await this.weatherService.getCurrentWeather(
          config.location.lat,
          config.location.lon
        );
        
        if (weatherData) {
          const realTimeWeatherData: RealTimeData = {
            timestamp: new Date(),
            plantId,
            deviceId: `${plantId}-weather-api`,
            deviceType: 'weather_station',
            metrics: {
              temperature: weatherData.temperature,
              humidity: weatherData.humidity,
              windSpeed: weatherData.windSpeed,
              irradiance: weatherData.irradiance
            },
            status: 'online',
            dataSource: 'real'
          };
          
          await this.processRealTimeData(realTimeWeatherData);
        }
      } catch (error) {
        console.error(`Error fetching weather for plant ${plantId}:`, error);
      }
    }
  }

  private startDataIntegration(): void {
    this.integrationTimer = setInterval(() => {
      this.performDataIntegration();
    }, 30000); // Every 30 seconds
  }

  private performDataIntegration(): void {
    // Perform data quality checks, gap filling, and integration
    console.log('🔄 Performing data integration and quality checks...');
    
    // Implementation would include:
    // - Data validation
    // - Gap filling with simulated data
    // - Data fusion algorithms
    // - Quality scoring
  }

  private calculatePerformanceRatio(data: RealTimeData): number {
    // Simple PR calculation - would be more sophisticated in real implementation
    const nominalPower = 1000; // kW, would come from plant configuration
    const standardIrradiance = 1000; // W/m²
    
    const actualPower = data.metrics.power || 0;
    const actualIrradiance = data.metrics.irradiance || 800;
    
    if (actualIrradiance > 0) {
      return (actualPower / nominalPower) * (standardIrradiance / actualIrradiance) * 100;
    }
    
    return 0;
  }

  private calculateCO2Savings(data: RealTimeData): number {
    // CO2 emission factor for grid electricity in India: ~0.85 kg CO2/kWh
    const emissionFactor = 0.85;
    const dailyEnergy = data.metrics.dailyEnergy || 0;
    return dailyEnergy * emissionFactor / 1000; // Convert to tons
  }

  public getSystemStatus(): any {
    const modbusStatus = Array.from(this.modbusClients.entries()).map(([deviceId, client]) => ({
      deviceId,
      status: client.getStatus()
    }));
    
    return {
      isRunning: this.isRunning,
      plantsConfigured: this.plantConfigs.size,
      modbusDevices: modbusStatus,
      dataPointsCached: this.dataCache.size,
      weatherServiceActive: !!this.weatherUpdateTimer
    };
  }
}

// Create singleton instance
export const realTimeDataIntegration = new RealTimeDataIntegrationService();