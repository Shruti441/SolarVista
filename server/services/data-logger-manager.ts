import { ModbusTCPClient, INVERTER_REGISTER_MAPS } from './modbus-client';
import { EventEmitter } from 'events';
import { WebSocketServer, WebSocket } from 'ws';

interface DataLoggerConfig {
  id: string;
  name: string;
  plantId: string;
  protocol: 'modbus-tcp' | 'http' | 'mqtt';
  connection: {
    ip: string;
    port: number;
    unitId?: number;
  };
  inverterType: keyof typeof INVERTER_REGISTER_MAPS;
  pollInterval: number;
  enabled: boolean;
}

interface ProcessedData {
  plantId: string;
  deviceId: string;
  timestamp: Date;
  metrics: {
    power: number;
    voltage: number;
    current: number;
    frequency: number;
    temperature: number;
    totalEnergy: number;
  };
  status: 'online' | 'offline' | 'error';
}

export class DataLoggerManager extends EventEmitter {
  private loggers: Map<string, ModbusTCPClient> = new Map();
  private wsServer: WebSocketServer | null = null;
  private connectedClients: Set<WebSocket> = new Set();

  constructor() {
    super();
    this.setupWebSocketServer();
  }

  private setupWebSocketServer(): void {
    this.wsServer = new WebSocketServer({ port: 8080 });
    
    this.wsServer.on('connection', (ws: WebSocket) => {
      console.log('Dashboard client connected to data stream');
      this.connectedClients.add(ws);
      
      ws.on('close', () => {
        console.log('Dashboard client disconnected from data stream');
        this.connectedClients.delete(ws);
      });
      
      ws.on('error', (error: any) => {
        console.error('WebSocket error:', error);
        this.connectedClients.delete(ws);
      });
    });

    console.log('Data logger WebSocket server started on port 8080');
  }

  async addDataLogger(config: DataLoggerConfig): Promise<boolean> {
    try {
      if (this.loggers.has(config.id)) {
        throw new Error(`Data logger ${config.id} already exists`);
      }

      const modbusConfig = {
        id: config.id,
        name: config.name,
        ip: config.connection.ip,
        port: config.connection.port,
        unitId: config.connection.unitId || 1,
        registers: INVERTER_REGISTER_MAPS[config.inverterType],
        pollInterval: config.pollInterval
      };

      const logger = new ModbusTCPClient(modbusConfig);
      
      // Set up event handlers
      logger.on('connected', (deviceId) => {
        console.log(`Data logger ${deviceId} connected successfully`);
        this.emit('loggerConnected', deviceId);
        this.broadcastStatus(deviceId, 'connected');
      });

      logger.on('disconnected', (deviceId) => {
        console.log(`Data logger ${deviceId} disconnected`);
        this.emit('loggerDisconnected', deviceId);
        this.broadcastStatus(deviceId, 'disconnected');
      });

      logger.on('data', (deviceData) => {
        const processedData = this.processDeviceData(deviceData, config);
        this.handleIncomingData(processedData);
      });

      logger.on('error', (error) => {
        console.error(`Data logger error:`, error);
        this.emit('loggerError', error);
        this.broadcastStatus(config.id, 'error');
      });

      this.loggers.set(config.id, logger);

      if (config.enabled) {
        await logger.connect();
      }

      return true;
    } catch (error) {
      console.error(`Failed to add data logger ${config.id}:`, error);
      return false;
    }
  }

  async removeDataLogger(loggerId: string): Promise<boolean> {
    try {
      const logger = this.loggers.get(loggerId);
      if (!logger) {
        throw new Error(`Data logger ${loggerId} not found`);
      }

      await logger.disconnect();
      this.loggers.delete(loggerId);
      
      console.log(`Data logger ${loggerId} removed successfully`);
      return true;
    } catch (error) {
      console.error(`Failed to remove data logger ${loggerId}:`, error);
      return false;
    }
  }

  async startLogger(loggerId: string): Promise<boolean> {
    const logger = this.loggers.get(loggerId);
    if (!logger) {
      console.error(`Data logger ${loggerId} not found`);
      return false;
    }

    return await logger.connect();
  }

  async stopLogger(loggerId: string): Promise<boolean> {
    const logger = this.loggers.get(loggerId);
    if (!logger) {
      console.error(`Data logger ${loggerId} not found`);
      return false;
    }

    await logger.disconnect();
    return true;
  }

  private processDeviceData(deviceData: any, config: DataLoggerConfig): ProcessedData {
    // Map raw device data to standardized format
    const values = deviceData.values;
    
    return {
      plantId: config.plantId,
      deviceId: config.id,
      timestamp: deviceData.timestamp,
      metrics: {
        power: values.acPower || 0,
        voltage: values.acVoltage || values.acVoltageL1 || 0,
        current: values.acCurrent || values.acCurrentL1 || 0,
        frequency: values.frequency || 0,
        temperature: values.temperature || 0,
        totalEnergy: values.totalEnergyProduced || 0
      },
      status: deviceData.status
    };
  }

  private async handleIncomingData(data: ProcessedData): Promise<void> {
    try {
      // Store in database
      await this.storeData(data);
      
      // Broadcast to connected dashboard clients
      this.broadcastData(data);
      
      // Check for alerts
      this.checkAlerts(data);
      
      this.emit('dataReceived', data);
    } catch (error) {
      console.error('Error handling incoming data:', error);
    }
  }

  private async storeData(data: ProcessedData): Promise<void> {
    // This would integrate with your existing database
    // For now, just log the data structure
    console.log(`Storing data for plant ${data.plantId}:`, {
      deviceId: data.deviceId,
      timestamp: data.timestamp,
      power: data.metrics.power,
      voltage: data.metrics.voltage,
      status: data.status
    });

    // Example: Insert into your existing plants table or create sensor_data table
    /*
    await db.insert(sensorData).values({
      plantId: data.plantId,
      deviceId: data.deviceId,
      timestamp: data.timestamp,
      power: data.metrics.power,
      voltage: data.metrics.voltage,
      current: data.metrics.current,
      frequency: data.metrics.frequency,
      temperature: data.metrics.temperature,
      totalEnergy: data.metrics.totalEnergy,
      status: data.status
    });
    */
  }

  private broadcastData(data: ProcessedData): void {
    const message = JSON.stringify({
      type: 'realtime-data',
      data: data
    });

    this.connectedClients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }

  private broadcastStatus(deviceId: string, status: string): void {
    const message = JSON.stringify({
      type: 'device-status',
      deviceId: deviceId,
      status: status,
      timestamp: new Date()
    });

    this.connectedClients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }

  private checkAlerts(data: ProcessedData): void {
    const alerts = [];

    // Check for anomalies
    if (data.metrics.temperature > 70) {
      alerts.push({
        type: 'high_temperature',
        severity: 'warning',
        message: `High inverter temperature: ${data.metrics.temperature}°C`,
        deviceId: data.deviceId,
        plantId: data.plantId
      });
    }

    if (data.metrics.voltage < 200 || data.metrics.voltage > 250) {
      alerts.push({
        type: 'voltage_anomaly',
        severity: 'critical',
        message: `Voltage out of range: ${data.metrics.voltage}V`,
        deviceId: data.deviceId,
        plantId: data.plantId
      });
    }

    if (data.status === 'offline') {
      alerts.push({
        type: 'device_offline',
        severity: 'critical',
        message: `Device ${data.deviceId} is offline`,
        deviceId: data.deviceId,
        plantId: data.plantId
      });
    }

    // Emit alerts
    alerts.forEach(alert => {
      this.emit('alert', alert);
      console.log(`ALERT: ${alert.message}`);
    });
  }

  public getLoggerStatus(loggerId?: string): any {
    if (loggerId) {
      const logger = this.loggers.get(loggerId);
      return logger ? logger.getStatus() : null;
    }

    // Return status of all loggers
    const status: any = {};
    this.loggers.forEach((logger, id) => {
      status[id] = logger.getStatus();
    });
    return status;
  }

  public async shutdown(): Promise<void> {
    console.log('Shutting down data logger manager...');
    
    // Disconnect all loggers
    for (const [id, logger] of Array.from(this.loggers.entries())) {
      try {
        await logger.disconnect();
        console.log(`Disconnected logger ${id}`);
      } catch (error) {
        console.error(`Error disconnecting logger ${id}:`, error);
      }
    }

    // Close WebSocket server
    if (this.wsServer) {
      this.wsServer.close();
      console.log('WebSocket server closed');
    }

    this.loggers.clear();
    this.connectedClients.clear();
  }
}

// Singleton instance
export const dataLoggerManager = new DataLoggerManager();