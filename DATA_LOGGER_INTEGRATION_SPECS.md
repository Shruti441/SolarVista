# Data Logger Integration Technical Specifications

## Data Logger Communication Protocols

### 1. Modbus TCP/RTU Integration

#### Supported Inverter Brands & Models
**ABB Inverters:**
- Models: PVS-100/120, TRIO-50.0-TL, UNO-DM series
- Modbus Address: 247 (default)
- Registers: 30001-30124 (input), 40001-40080 (holding)
- Data: AC/DC power, voltage, current, frequency, energy

**Huawei Inverters:**
- Models: SUN2000 series (15KTL-M0, 30KTL-M0, etc.)
- Modbus Address: 1 (configurable)
- Registers: 32000-32999 (input), 40000-49999 (holding)
- Smart Dongle: Built-in 4G/WiFi communication

**Fronius Inverters:**
- Models: Primo, Symo, Eco series
- Modbus TCP: Port 502
- SunSpec Compatible: Models 1, 101, 103, 111-113
- JSON API: Additional REST API support

**SMA Inverters:**
- Models: Sunny Tripower, Sunny Boy series
- Speedwire/Webconnect: Proprietary protocol
- Modbus RTU: Via RS485 interface
- SMA Energy Meter: Grid measurement integration

#### Modbus Register Map Examples
```json
{
  "commonRegisters": {
    "40001": {"name": "AC_Power_Total", "type": "int32", "unit": "W", "scale": 1},
    "40003": {"name": "AC_Energy_Total", "type": "uint64", "unit": "Wh", "scale": 1},
    "40005": {"name": "DC_Power", "type": "int32", "unit": "W", "scale": 1},
    "40007": {"name": "AC_Voltage_L1", "type": "int16", "unit": "V", "scale": 0.1},
    "40008": {"name": "AC_Current_L1", "type": "int16", "unit": "A", "scale": 0.01},
    "40009": {"name": "AC_Frequency", "type": "int16", "unit": "Hz", "scale": 0.01},
    "40010": {"name": "DC_Voltage_1", "type": "int16", "unit": "V", "scale": 0.1},
    "40011": {"name": "DC_Current_1", "type": "int16", "unit": "A", "scale": 0.01},
    "40012": {"name": "Inverter_Temperature", "type": "int16", "unit": "°C", "scale": 0.1},
    "40013": {"name": "Isolation_Resistance", "type": "int16", "unit": "kΩ", "scale": 1}
  }
}
```

### 2. SunSpec Protocol Implementation

#### SunSpec Model Support
- **Model 1**: Common Block (manufacturer, model, serial)
- **Model 101**: Single Phase Inverter
- **Model 103**: Three Phase Inverter  
- **Model 111-113**: Single Phase Meters
- **Model 201-204**: Three Phase Meters
- **Model 301-308**: Weather Station Models

#### Device Discovery Process
```javascript
// SunSpec device discovery algorithm
async function discoverSunSpecDevices(host, port) {
    const devices = [];
    
    // Check for SunSpec signature at multiple addresses
    const addresses = [1, 40000, 50000];
    
    for (let addr of addresses) {
        const signature = await readModbusRegisters(host, port, addr, 2);
        if (signature === [0x5375, 0x6E53]) { // "SunS"
            const device = await mapSunSpecModels(host, port, addr);
            devices.push(device);
        }
    }
    
    return devices;
}
```

### 3. Weather Station Integration

#### Supported Weather Sensors
**Davis Vantage Pro2:**
- Communication: Serial/USB
- Parameters: Wind, temperature, humidity, barometric pressure
- Solar Radiation: Optional sensor module

**Onset HOBO Weather Stations:**
- Communication: USB/Ethernet
- Data Logger: Internal memory with periodic sync
- Web Interface: HOBOlink cloud platform

**Campbell Scientific Stations:**
- Models: CR300, CR1000X series
- Communication: Ethernet, cellular, satellite
- Parameters: Full meteorological suite including irradiance

#### Weather Data Schema
```json
{
  "weatherReading": {
    "timestamp": "2025-01-21T10:00:00Z",
    "plantId": "plant-001",
    "sensors": {
      "irradiance": {"value": 850.5, "unit": "W/m²"},
      "temperature": {"value": 25.3, "unit": "°C"},
      "humidity": {"value": 65.2, "unit": "%"},
      "windSpeed": {"value": 3.2, "unit": "m/s"},
      "windDirection": {"value": 225, "unit": "degrees"},
      "pressure": {"value": 1013.2, "unit": "hPa"},
      "rainfall": {"value": 0.0, "unit": "mm"}
    }
  }
}
```

## Data Acquisition Architecture

### 1. Edge Gateway Architecture

#### Hardware Requirements
**Minimum Specifications:**
- CPU: ARM Cortex-A53 quad-core or Intel Atom
- RAM: 4GB DDR4
- Storage: 32GB eMMC or SSD
- Connectivity: Ethernet, WiFi, 4G LTE
- Serial Ports: 2x RS485, 1x RS232
- Operating System: Linux-based (Ubuntu/Debian)

**Recommended Gateway Devices:**
- **Advantech UNO-238**: Fanless, DIN-rail mounted
- **Moxa UC-8100A-ME**: Industrial ARM-based computer
- **Raspberry Pi 4**: Cost-effective for smaller installations

#### Software Stack
```
Application Layer:    RMS Data Collector Service
Protocol Layer:       Modbus, SunSpec, HTTP APIs
Communication Layer:  TCP/IP, Serial, Cellular
Hardware Layer:       Linux OS, Device Drivers
```

### 2. Data Collection Service

#### Service Architecture
```javascript
// Data collection service structure
class DataCollectionService {
    constructor() {
        this.dataLoggers = [];
        this.weatherStations = [];
        this.database = new DatabaseConnection();
        this.webSocket = new WebSocketClient();
    }
    
    async startCollection() {
        // Initialize all configured data loggers
        await this.initializeDataLoggers();
        
        // Start collection loops
        this.startInverterCollection();
        this.startWeatherCollection();
        this.startAlertMonitoring();
    }
    
    async collectInverterData(logger) {
        try {
            const data = await logger.readAllRegisters();
            const processed = this.processData(data);
            
            // Store in local database
            await this.database.insertPlantData(processed);
            
            // Send to cloud (if connected)
            await this.webSocket.sendData(processed);
            
            // Check alert conditions
            this.checkAlerts(processed);
            
        } catch (error) {
            this.handleCollectionError(logger, error);
        }
    }
}
```

#### Data Processing Pipeline
1. **Raw Data Collection**: Read from Modbus/SunSpec devices
2. **Data Validation**: Check ranges, detect communication errors
3. **Unit Conversion**: Apply scaling factors and unit conversions
4. **Data Enrichment**: Add calculated fields (efficiency, PR)
5. **Local Storage**: Store in edge database (SQLite)
6. **Cloud Sync**: Upload to cloud database when connected
7. **Real-time Broadcast**: Send to dashboard via WebSocket

### 3. Communication Resilience

#### Offline Operation
- **Local Storage**: SQLite database on edge device
- **Data Buffering**: Queue data during connectivity issues
- **Automatic Sync**: Resume cloud sync when connection restored
- **Local Dashboard**: Basic monitoring available offline

#### Redundant Communication
- **Primary**: Ethernet connection
- **Secondary**: WiFi connection  
- **Backup**: 4G/LTE cellular modem
- **Local**: Direct serial connections to inverters

## Real-time Data Flow

### 1. Data Collection Frequency

#### Standard Collection Intervals
- **Inverter Data**: Every 10 seconds
- **Weather Data**: Every 30 seconds
- **Energy Meters**: Every 5 seconds
- **String Monitoring**: Every 15 seconds
- **Irradiance**: Every 10 seconds

#### Adaptive Collection
```javascript
// Adaptive data collection based on conditions
function calculateCollectionInterval(currentPower, weather) {
    if (currentPower > 0.8 * ratedPower) {
        return 5000; // High production - collect every 5 seconds
    } else if (weather.irradiance > 500) {
        return 10000; // Good conditions - every 10 seconds  
    } else {
        return 30000; // Low/no production - every 30 seconds
    }
}
```

### 2. Data Aggregation Strategy

#### Multi-level Aggregation
**Real-time (10s intervals):**
- Current values: power, voltage, current
- Immediate storage: Last 24 hours

**Minute Aggregates (1min):**
- Average, min, max values
- Storage: Last 7 days  

**Hourly Aggregates (1hr):**
- Energy totals, performance ratios
- Storage: Last 2 years

**Daily Aggregates (1day):**
- Daily energy, peak power, weather summary
- Storage: Lifetime

### 3. Alert Generation

#### Real-time Alert Conditions
```javascript
const alertRules = {
    // Power generation alerts
    lowGeneration: {
        condition: (data) => data.power < 0.5 * data.expectedPower,
        severity: 'medium',
        description: 'Power generation below expected levels'
    },
    
    // Grid connection alerts
    gridDisconnection: {
        condition: (data) => data.gridVoltage === 0,
        severity: 'critical', 
        description: 'Grid connection lost'
    },
    
    // Temperature alerts
    highTemperature: {
        condition: (data) => data.temperature > 85,
        severity: 'high',
        description: 'Inverter temperature exceeding safe limits'
    },
    
    // Communication alerts
    communicationLoss: {
        condition: (data) => Date.now() - data.timestamp > 300000,
        severity: 'critical',
        description: 'Communication lost with inverter'
    }
};
```

## Security & Network Configuration

### 1. Network Security

#### VPN Configuration
- **Site-to-Site VPN**: Secure connection between plant and monitoring center
- **Certificate-based Authentication**: X.509 certificates for device identity
- **Encrypted Tunnels**: IPSec or WireGuard protocols
- **Network Segmentation**: Isolated VLAN for solar equipment

#### Firewall Rules
```
# Allow HTTPS to cloud dashboard
ACCEPT tcp 443 to dashboard-server

# Allow Modbus TCP (internal network only)  
ACCEPT tcp 502 from 192.168.1.0/24

# Allow NTP for time synchronization
ACCEPT udp 123 to pool.ntp.org

# Block all other outbound traffic
DROP all other
```

### 2. Device Security

#### Authentication
- **Device Certificates**: Unique certificates for each gateway
- **API Keys**: Rotating API keys for cloud communication
- **Local Access**: SSH key-based authentication only
- **Web Interface**: HTTPS with strong password policy

#### Update Management
- **Automatic Updates**: Security patches applied automatically
- **Firmware Updates**: Signed firmware with rollback capability
- **Configuration Management**: Version-controlled configurations
- **Remote Management**: Secure remote access for support

This technical specification provides comprehensive details for implementing robust data logger integration with the RMS dashboard system, ensuring reliable data collection and secure communication across all supported protocols and devices.