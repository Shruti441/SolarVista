import ModbusRTU from 'modbus-serial';
import { EventEmitter } from 'events';

interface ModbusDeviceConfig {
  id: string;
  name: string;
  ip: string;
  port: number;
  unitId: number;
  registers: RegisterMap[];
  pollInterval: number; // milliseconds
}

interface RegisterMap {
  name: string;
  address: number;
  length: number;
  dataType: 'uint16' | 'uint32' | 'float32' | 'int16' | 'int32';
  scale: number;
  unit: string;
  description: string;
}

interface DeviceData {
  deviceId: string;
  timestamp: Date;
  values: { [key: string]: number };
  status: 'online' | 'offline' | 'error';
}

export class ModbusTCPClient extends EventEmitter {
  private client: ModbusRTU;
  private isConnected: boolean = false;
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 5;
  private pollTimer: NodeJS.Timeout | null = null;

  constructor(private config: ModbusDeviceConfig) {
    super();
    this.client = new ModbusRTU();
    this.setupErrorHandling();
  }

  async connect(): Promise<boolean> {
    try {
      console.log(`Connecting to Modbus device: ${this.config.name} at ${this.config.ip}:${this.config.port}`);
      
      // Set timeout and retry settings
      this.client.setTimeout(5000);
      this.client.setID(this.config.unitId);
      
      // Connect to TCP device
      await this.client.connectTCP(this.config.ip, { port: this.config.port });
      
      this.isConnected = true;
      this.reconnectAttempts = 0;
      
      console.log(`Successfully connected to ${this.config.name}`);
      this.emit('connected', this.config.id);
      
      // Start polling for data
      this.startPolling();
      
      return true;
    } catch (error) {
      console.error(`Failed to connect to ${this.config.name}:`, error);
      this.isConnected = false;
      this.emit('error', { deviceId: this.config.id, error });
      
      // Attempt reconnection
      this.scheduleReconnect();
      return false;
    }
  }

  async disconnect(): Promise<void> {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }

    if (this.isConnected) {
      try {
        this.client.close(() => {
          console.log(`Disconnected from ${this.config.name}`);
        });
      } catch (error) {
        console.error(`Error disconnecting from ${this.config.name}:`, error);
      }
    }

    this.isConnected = false;
    this.emit('disconnected', this.config.id);
  }

  private startPolling(): void {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
    }

    this.pollTimer = setInterval(async () => {
      if (this.isConnected) {
        await this.pollData();
      }
    }, this.config.pollInterval);

    // Initial poll
    this.pollData();
  }

  private async pollData(): Promise<void> {
    try {
      const deviceData: DeviceData = {
        deviceId: this.config.id,
        timestamp: new Date(),
        values: {},
        status: 'online'
      };

      // Read all configured registers
      for (const register of this.config.registers) {
        try {
          const rawValue = await this.readRegister(register);
          const scaledValue = rawValue * register.scale;
          deviceData.values[register.name] = scaledValue;
        } catch (error) {
          console.error(`Error reading register ${register.name}:`, error);
          deviceData.values[register.name] = 0;
        }
      }

      // Emit data event
      this.emit('data', deviceData);

    } catch (error) {
      console.error(`Polling error for ${this.config.name}:`, error);
      this.emit('error', { deviceId: this.config.id, error });
      
      // Connection might be lost, attempt reconnection
      this.isConnected = false;
      this.scheduleReconnect();
    }
  }

  private async readRegister(register: RegisterMap): Promise<number> {
    const data = await this.client.readHoldingRegisters(register.address, register.length);
    
    switch (register.dataType) {
      case 'uint16':
        return data.data[0];
      
      case 'uint32':
        return (data.data[0] << 16) | data.data[1];
      
      case 'int16':
        const uint16 = data.data[0];
        return uint16 > 32767 ? uint16 - 65536 : uint16;
      
      case 'int32':
        const uint32 = (data.data[0] << 16) | data.data[1];
        return uint32 > 2147483647 ? uint32 - 4294967296 : uint32;
      
      case 'float32':
        // IEEE 754 float32 from two 16-bit registers
        const buffer = Buffer.allocUnsafe(4);
        buffer.writeUInt16BE(data.data[0], 0);
        buffer.writeUInt16BE(data.data[1], 2);
        return buffer.readFloatBE(0);
      
      default:
        return data.data[0];
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error(`Max reconnection attempts reached for ${this.config.name}`);
      this.emit('maxReconnectAttemptsReached', this.config.id);
      return;
    }

    this.reconnectAttempts++;
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000); // Exponential backoff, max 30s

    console.log(`Scheduling reconnection attempt ${this.reconnectAttempts} for ${this.config.name} in ${delay}ms`);

    setTimeout(() => {
      this.connect();
    }, delay);
  }

  private setupErrorHandling(): void {
    this.client.on('error', (error: any) => {
      console.error(`Modbus client error for ${this.config.name}:`, error);
      this.isConnected = false;
      this.emit('error', { deviceId: this.config.id, error });
    });

    this.client.on('close', () => {
      console.log(`Modbus connection closed for ${this.config.name}`);
      this.isConnected = false;
      this.emit('disconnected', this.config.id);
    });
  }

  public getStatus(): { connected: boolean; reconnectAttempts: number } {
    return {
      connected: this.isConnected,
      reconnectAttempts: this.reconnectAttempts
    };
  }

  public updateConfig(newConfig: Partial<ModbusDeviceConfig>): void {
    Object.assign(this.config, newConfig);
    
    if (this.isConnected && (newConfig.pollInterval)) {
      this.startPolling(); // Restart polling with new interval
    }
  }
}

// Predefined register maps for common solar inverters
export const INVERTER_REGISTER_MAPS = {
  // SMA Sunny Boy series
  SMA_SUNNY_BOY: [
    { name: 'acPower', address: 30775, length: 2, dataType: 'uint32' as const, scale: 1, unit: 'W', description: 'AC Power Output' },
    { name: 'acVoltageL1', address: 30783, length: 2, dataType: 'uint32' as const, scale: 0.01, unit: 'V', description: 'AC Voltage L1' },
    { name: 'acCurrentL1', address: 30795, length: 2, dataType: 'uint32' as const, scale: 0.001, unit: 'A', description: 'AC Current L1' },
    { name: 'dcVoltage1', address: 30771, length: 2, dataType: 'uint32' as const, scale: 0.01, unit: 'V', description: 'DC Voltage String 1' },
    { name: 'dcCurrent1', address: 30769, length: 2, dataType: 'uint32' as const, scale: 0.001, unit: 'A', description: 'DC Current String 1' },
    { name: 'frequency', address: 30803, length: 2, dataType: 'uint32' as const, scale: 0.01, unit: 'Hz', description: 'Grid Frequency' },
    { name: 'temperature', address: 30953, length: 2, dataType: 'int32' as const, scale: 0.1, unit: '°C', description: 'Inverter Temperature' },
    { name: 'totalEnergyProduced', address: 30529, length: 2, dataType: 'uint32' as const, scale: 1, unit: 'Wh', description: 'Total Energy Produced' },
  ],

  // ABB series
  ABB_UNO: [
    { name: 'acPower', address: 5, length: 1, dataType: 'uint16' as const, scale: 1, unit: 'W', description: 'AC Power Output' },
    { name: 'acVoltage', address: 6, length: 1, dataType: 'uint16' as const, scale: 0.1, unit: 'V', description: 'AC Voltage' },
    { name: 'acCurrent', address: 7, length: 1, dataType: 'uint16' as const, scale: 0.01, unit: 'A', description: 'AC Current' },
    { name: 'dcVoltage', address: 3, length: 1, dataType: 'uint16' as const, scale: 0.1, unit: 'V', description: 'DC Voltage' },
    { name: 'dcCurrent', address: 4, length: 1, dataType: 'uint16' as const, scale: 0.01, unit: 'A', description: 'DC Current' },
    { name: 'frequency', address: 8, length: 1, dataType: 'uint16' as const, scale: 0.01, unit: 'Hz', description: 'Grid Frequency' },
    { name: 'temperature', address: 21, length: 1, dataType: 'int16' as const, scale: 0.1, unit: '°C', description: 'Inverter Temperature' },
    { name: 'totalEnergyProduced', address: 19, length: 2, dataType: 'uint32' as const, scale: 1, unit: 'Wh', description: 'Total Energy Produced' },
  ],

  // Generic Modbus RTU
  GENERIC: [
    { name: 'acPower', address: 0, length: 1, dataType: 'uint16' as const, scale: 1, unit: 'W', description: 'AC Power Output' },
    { name: 'acVoltage', address: 1, length: 1, dataType: 'uint16' as const, scale: 0.1, unit: 'V', description: 'AC Voltage' },
    { name: 'acCurrent', address: 2, length: 1, dataType: 'uint16' as const, scale: 0.01, unit: 'A', description: 'AC Current' },
    { name: 'dcVoltage', address: 3, length: 1, dataType: 'uint16' as const, scale: 0.1, unit: 'V', description: 'DC Voltage' },
    { name: 'dcCurrent', address: 4, length: 1, dataType: 'uint16' as const, scale: 0.01, unit: 'A', description: 'DC Current' },
    { name: 'frequency', address: 5, length: 1, dataType: 'uint16' as const, scale: 0.01, unit: 'Hz', description: 'Grid Frequency' },
    { name: 'temperature', address: 6, length: 1, dataType: 'int16' as const, scale: 0.1, unit: '°C', description: 'Inverter Temperature' },
  ]
};