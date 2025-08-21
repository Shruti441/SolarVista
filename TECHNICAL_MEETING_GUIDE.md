# RMS Dashboard Technical Meeting Guide
## API Architecture & Data Logger Integration

### 1. API Architecture Overview

#### RESTful API Design
The RMS dashboard uses a comprehensive REST API built with Express.js and TypeScript:

```
Base URL: http://your-domain.com/api

Authentication:
POST /api/auth/login          # User authentication
GET  /api/auth/me             # Get current user info

Plant Management:
GET  /api/plants              # Get user's plants (filtered by role)
GET  /api/plants/all          # Admin: Get all plants
GET  /api/plants/:id          # Get specific plant details
POST /api/plants              # Create new plant
PUT  /api/plants/:id          # Update plant

Real-time Data:
GET  /api/dashboard/summary   # System overview metrics
GET  /api/plants/:id/data     # Plant performance data
GET  /api/plants/:id/history  # Historical data

Customer Management (Admin only):
GET  /api/customers           # List all customers
POST /api/customers           # Create new customer
PUT  /api/customers/:id       # Update customer
PUT  /api/customers/:id/status # Enable/disable customer

Weather & Environment:
GET  /api/weather/current/:lat/:lon    # Current weather
GET  /api/weather/forecast/:lat/:lon   # Weather forecast
GET  /api/weather/solar-forecast       # Solar production forecast

Alerts & Notifications:
GET  /api/alerts              # Get alerts (filtered by user access)
POST /api/alerts              # Create new alert
PUT  /api/alerts/:id          # Update alert status
```

#### WebSocket Real-time Communication
- **Connection**: WebSocket server on same port as HTTP server
- **Real-time Updates**: Plant data, alerts, system status
- **Update Frequency**: Every 30 seconds for performance data
- **Message Types**: data_update, new_alert, system_status

### 2. Data Logger Integration Architecture

#### Supported Protocols
The system supports multiple industrial communication protocols:

**Modbus TCP/RTU:**
- Port: 502 (TCP) or Serial (RTU)
- Function Codes: Read Holding Registers (03), Read Input Registers (04)
- Data Types: 16-bit, 32-bit integers, floating-point
- Polling Interval: Configurable (default: 10 seconds)

**SunSpec Protocol:**
- Industry standard for solar inverters
- Modbus-based with standardized register maps
- Automatic device discovery and model detection
- Support for multiple device types (inverters, meters, weather stations)

**HTTP/HTTPS APIs:**
- RESTful endpoints for modern inverters
- JSON data exchange format
- OAuth 2.0 or API key authentication
- Real-time push notifications via webhooks

#### Data Logger Configuration
```json
{
  "dataLoggers": [
    {
      "id": "logger-001",
      "type": "modbus-tcp",
      "host": "192.168.1.100",
      "port": 502,
      "slaveId": 1,
      "pollInterval": 10000,
      "registers": [
        {"address": 40001, "type": "float32", "name": "totalActivePower"},
        {"address": 40003, "type": "float32", "name": "totalActiveEnergy"},
        {"address": 40005, "type": "float32", "name": "gridVoltageL1"}
      ]
    },
    {
      "id": "logger-002", 
      "type": "sunspec",
      "host": "192.168.1.101",
      "port": 502,
      "autoDiscover": true,
      "models": ["inverter", "meter", "weather"]
    }
  ]
}
```

#### Real-time Data Flow
1. **Data Acquisition**: Polling from inverters/meters every 10-30 seconds
2. **Data Validation**: Check ranges, detect communication errors
3. **Database Storage**: Insert into PostgreSQL with timestamps
4. **Real-time Broadcasting**: WebSocket push to connected clients
5. **Alert Processing**: Check thresholds, generate notifications

### 3. Database Schema & Storage Architecture

#### PostgreSQL Database Tables

**Core Tables:**
```sql
-- Users and authentication
users (id, email, password, name, role, assigned_plants, created_at)

-- Plant installations
plants (id, name, capacity, location, status, efficiency, created_at)

-- User-plant relationships
user_plants (id, user_id, plant_id, created_at)

-- Real-time performance data
plant_data (id, plant_id, current_power, daily_energy, performance_ratio, timestamp)

-- Weather and environmental data
weather_data (id, plant_id, irradiance, temperature, humidity, wind_speed, timestamp)

-- System alerts and notifications
alerts (id, plant_id, type, title, description, status, created_at)

-- Historical analytics
historical_data (id, plant_id, date, total_energy, peak_power, avg_efficiency)
```

**Equipment Monitoring:**
```sql
-- Inverter details
inverters (id, plant_id, model, serial_number, rated_capacity, status)

-- Equipment maintenance
maintenance_records (id, plant_id, equipment_id, type, description, scheduled_date, completed_date)

-- Financial tracking
financial_data (id, plant_id, date, revenue, costs, energy_price, incentives)
```

#### Data Retention Policy
- **Real-time Data**: 30 days at full resolution
- **Hourly Aggregates**: 1 year
- **Daily Aggregates**: 10 years
- **Monthly Aggregates**: Lifetime
- **Alert History**: 2 years

### 4. Data Storage Options Analysis

#### Cloud-Based Storage (Recommended)

**Advantages:**
- **Scalability**: Automatic scaling based on data volume
- **Reliability**: 99.99% uptime with managed backups
- **Security**: Enterprise-grade security and compliance
- **Cost-Effective**: Pay-as-you-scale pricing model
- **Global Access**: Access from anywhere with internet
- **Managed Services**: Automatic updates and maintenance

**Recommended Cloud Providers:**
1. **Neon (PostgreSQL)**: Serverless, auto-scaling, free tier available
2. **AWS RDS**: Enterprise-grade with read replicas
3. **Google Cloud SQL**: High performance with automatic backups
4. **Supabase**: PostgreSQL with real-time features

**Cloud Architecture Example:**
```
Internet → Load Balancer → Application Servers → Cloud Database
                      ↓
              Real-time WebSocket Cluster
                      ↓
              Background Data Processing
```

#### Local/On-Premises Storage

**Advantages:**
- **Data Sovereignty**: Complete control over data location
- **Low Latency**: Direct local network access
- **No Internet Dependency**: Works during internet outages
- **Customization**: Full control over hardware and software

**Disadvantages:**
- **Maintenance Overhead**: Requires dedicated IT staff
- **Backup Responsibility**: Manual backup management
- **Scalability Limits**: Hardware capacity constraints
- **Higher Initial Costs**: Server hardware and software licenses

#### Hybrid Approach (Best of Both Worlds)

**Architecture:**
- **Local Database**: Primary data storage on-premises
- **Cloud Backup**: Automated cloud backups for disaster recovery
- **Cloud Analytics**: Historical data sync for advanced analytics
- **Edge Computing**: Local processing with cloud intelligence

### 5. Recommended Architecture for RMS Dashboard

#### Primary Recommendation: Cloud-First with Edge Computing

**Data Storage Strategy:**
```
Local Edge Device → Cloud Database (Primary) → Cloud Analytics
     ↓                      ↓                      ↓
Real-time Control    Operational Data       Business Intelligence
```

**Implementation:**
1. **Cloud Database (Neon/AWS RDS)**: Primary data storage
2. **Local Edge Gateway**: Real-time control and caching
3. **Cloud Analytics**: Long-term storage and ML processing
4. **CDN**: Global content delivery for dashboard assets

**Benefits:**
- Real-time local control during internet outages
- Scalable cloud storage and analytics
- Global accessibility for remote monitoring
- Cost-effective with excellent performance

### 6. Security & Compliance Considerations

#### Data Security
- **Encryption at Rest**: AES-256 encryption for stored data
- **Encryption in Transit**: TLS 1.3 for all API communications
- **Access Control**: JWT authentication with role-based permissions
- **API Rate Limiting**: Prevent abuse and ensure availability
- **Input Validation**: Zod schema validation for all inputs

#### Industry Compliance
- **IEC 61850**: Power utility communication standard
- **IEEE 1547**: Grid interconnection standard
- **GDPR**: European data protection regulation
- **SOC 2**: Security and availability standards

### 7. Performance & Scalability

#### Expected Performance
- **API Response Time**: < 500ms for standard queries
- **Real-time Updates**: 30-second data refresh cycle
- **Concurrent Users**: 1000+ simultaneous dashboard users
- **Data Throughput**: 10,000+ data points per minute
- **Storage Growth**: ~1GB per plant per year

#### Scaling Strategy
- **Horizontal Scaling**: Multiple application server instances
- **Database Read Replicas**: Distribute read queries
- **Caching Layer**: Redis for frequently accessed data
- **CDN**: Static asset distribution
- **Load Balancing**: Distribute traffic across servers

### 8. Integration Capabilities

#### Third-Party Integrations
- **Weather APIs**: OpenWeatherMap, Visual Crossing, Meteomatics
- **Email Services**: SMTP integration for notifications
- **SMS Services**: Twilio for critical alerts
- **File Storage**: AWS S3 for documents and images
- **Mapping**: Google Maps or OpenStreetMap
- **Calendar**: Maintenance scheduling integration

#### Data Export Options
- **Real-time API**: Live data access for third-party systems
- **Webhook Support**: Event-driven notifications
- **Bulk Export**: CSV/Excel export for analysis
- **Database Direct**: Direct database access for enterprise clients

### 9. Cost Analysis

#### Cloud Storage Costs (Monthly Estimates)
- **Small Installation (1-5 plants)**: $50-150/month
- **Medium Installation (10-50 plants)**: $200-500/month  
- **Large Installation (100+ plants)**: $1000-3000/month

#### Local Storage Costs (One-time + Ongoing)
- **Initial Hardware**: $10,000-50,000
- **Software Licenses**: $5,000-20,000/year
- **Maintenance**: $2,000-10,000/year
- **IT Staff**: $60,000-120,000/year

### 10. Migration & Deployment Strategy

#### Development to Production
1. **Development Environment**: Local development with cloud database
2. **Staging Environment**: Cloud-hosted staging for testing
3. **Production Deployment**: Auto-scaling cloud infrastructure
4. **Monitoring**: Comprehensive monitoring and alerting

#### Data Migration Plan
1. **Schema Deployment**: Database structure setup
2. **Historical Data Import**: Bulk import of existing data
3. **System Integration**: Connect to existing data loggers
4. **User Training**: Dashboard training and documentation
5. **Go-Live Support**: 24/7 support during initial deployment

This comprehensive technical overview should prepare you for all developer questions about APIs, data loggers, storage architecture, and implementation strategies for the RMS dashboard system.