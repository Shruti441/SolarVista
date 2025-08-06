# Volttera RMS Data Simulator Guide

## Overview
The `data_simulator.py` script generates realistic solar plant data to test the Volttera RMS dashboard functionality, including real-time updates, WebSocket connections, and UI components.

## Features

### 🌞 Realistic Solar Data Generation
- **4 simulated solar plants** with different capacities and statuses
- **Time-based power curves** following actual solar irradiance patterns
- **Weather-dependent variations** affecting power output
- **Realistic performance ratios** and efficiency calculations

### 📊 Comprehensive Data Types
- **Plant Performance Data**: Current power, daily energy, efficiency
- **Environmental Data**: Irradiance, temperature, humidity, wind
- **Equipment Status**: Inverter data, grid parameters, system health
- **Weather Information**: Current conditions and 7-day forecast
- **Dashboard Summaries**: Aggregated KPIs and totals

### ⚡ Real-time Updates
- Configurable update intervals (default: 15 seconds)
- Continuous data streaming to test real-time features
- WebSocket-compatible data format
- Realistic solar generation curves based on time of day

## Usage

### Basic Usage
```bash
# Run with default settings (15-second intervals)
python data_simulator.py

# Custom update interval (10 seconds)
python data_simulator.py --interval 10

# Different server host/port
python data_simulator.py --host localhost:3000

# Test connection only
python data_simulator.py --test
```

### Command Line Options
- `--host`: Dashboard server host:port (default: localhost:5000)
- `--interval`: Update interval in seconds (default: 15)
- `--test`: Test connection and exit

### Example Output
```
🌞 Solar Data Simulator initialized
📡 Target server: http://localhost:5000/api
⏱️  Update interval: 10 seconds
🏭 Simulating 4 solar plants

--- Simulation Cycle 1 (10:27:50) ---
✅ Updated Solar Plant A: 45.84kW
✅ Updated Solar Plant B: 26.15kW
✅ Updated Solar Plant C: 0kW (offline)
✅ Updated Solar Plant D: 8.94kW (maintenance)
🌤️  Weather updated: 25.3°C, Mostly Sunny
📊 Dashboard summary updated: 80.93kW total
```

## Simulated Plant Configurations

### Plant A - New York, NY
- **Capacity**: 100MW
- **Status**: Active
- **Efficiency**: 85%
- **Location**: 40.7128°N, 74.0060°W

### Plant B - Brooklyn, NY  
- **Capacity**: 75MW
- **Status**: Active
- **Efficiency**: 82%
- **Location**: 40.7589°N, 73.9851°W

### Plant C - Queens, NY
- **Capacity**: 120MW
- **Status**: Offline (0 power output)
- **Efficiency**: 88% (when operational)
- **Location**: 40.6892°N, 74.0445°W

### Plant D - Bronx, NY
- **Capacity**: 90MW
- **Status**: Maintenance (reduced output)
- **Efficiency**: 80%
- **Location**: 40.7282°N, 73.7949°W

## Generated Data Points

### Plant Data
- Current power output (kW)
- Performance ratio (%)
- Daily energy generation (kWh)
- Solar irradiance (W/m²)
- Panel and ambient temperatures (°C)
- Wind speed and humidity (%)
- Inverter efficiency and status
- Grid voltage and frequency
- CO₂ savings calculations

### Weather Data
- Temperature, humidity, pressure
- Wind speed and direction
- UV index and visibility
- Cloud cover percentage
- 7-day weather forecast

### Alerts (Random Generation)
- Performance warnings
- Equipment offline alerts
- Maintenance notifications
- System status updates

## Testing Dashboard Components

### Real-time Data Updates
The simulator tests real-time data flowing through:
- WebSocket connections
- Live dashboard updates
- Chart data refreshing
- KPI card updates
- Map marker status changes

### UI Component Testing
- **Live Map View**: Plant status indicators and power badges
- **Dashboard Cards**: KPI updates and performance metrics  
- **Charts & Graphs**: Real-time data visualization
- **Alert System**: Random alert generation and display
- **Weather Widget**: Current conditions and forecasts

### Performance Testing
- **Load Testing**: Continuous data streaming
- **Update Frequency**: Configurable intervals for stress testing
- **Data Volume**: Multiple plants with comprehensive datasets
- **Network Resilience**: Connection error handling

## Integration with Dashboard

### API Endpoints Used
- `POST /api/plants/:id/data` - Plant performance data
- `POST /api/weather/update` - Weather information
- `POST /api/dashboard/summary` - Aggregated dashboard data
- `GET /api/health` - Connection health check

### Data Format
The simulator sends JSON data in the format expected by your dashboard:
```json
{
  "id": "plant-001",
  "name": "Solar Plant A",
  "current_power": 45.84,
  "irradiance": 750.2,
  "performance_ratio": 89.3,
  "status": "active",
  "coordinates": {"lat": 40.7128, "lng": -74.0060}
}
```

## Troubleshooting

### Connection Issues
- Ensure dashboard server is running on specified host/port
- Check firewall settings if using non-localhost connections
- Use `--test` flag to verify connectivity before full simulation

### Performance Issues
- Increase `--interval` for slower updates if server is overwhelmed
- Monitor server logs for processing bottlenecks
- Check memory usage during extended simulation runs

### Data Validation
- Server logs show received data summaries for verification
- HTTP response codes indicate successful data processing
- Dashboard UI should reflect simulated data changes in real-time

## Advanced Usage

### Custom Plant Configurations
Modify the `_initialize_plants()` method to add more plants or change specifications.

### Data Generation Algorithms
Adjust solar irradiance curves, weather patterns, or performance variations in the generation methods.

### Alert Scenarios
Customize alert types and frequencies in the `_generate_alerts()` method.

## Requirements
- Python 3.11+
- `requests` library for HTTP API calls  
- `asyncio` for asynchronous operations
- Dashboard server running on specified host/port

This simulator provides comprehensive testing for all aspects of the Volttera RMS dashboard, ensuring reliable performance with realistic solar industry data patterns.