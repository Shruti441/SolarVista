#!/usr/bin/env python3
"""
Volttera RMS Dashboard Data Simulator
=====================================

This script simulates realistic solar plant data and sends it to the dashboard server
to test the UI, real-time updates, WebSocket connections, and all dashboard features.

Features:
- Simulates 4 solar plants with realistic power generation patterns
- Generates weather data, alerts, and maintenance events
- Uses time-based solar irradiance curves for realistic power output
- Sends data via HTTP API calls to test server endpoints
- Supports continuous operation with configurable intervals

Usage:
    python data_simulator.py [--interval 10] [--host localhost:5000]
"""

import asyncio
import json
import random
import time
import math
import requests
from datetime import datetime, timedelta
from typing import Dict, List, Any
import argparse
import sys

class SolarDataSimulator:
    def __init__(self, host: str = "localhost:5000", interval: int = 15):
        self.host = host
        self.base_url = f"http://{host}/api"
        self.interval = interval
        self.plants = self._initialize_plants()
        self.session = requests.Session()
        
        print(f"🌞 Solar Data Simulator initialized")
        print(f"📡 Target server: {self.base_url}")
        print(f"⏱️  Update interval: {interval} seconds")
        print(f"🏭 Simulating {len(self.plants)} solar plants")
        
    def _initialize_plants(self) -> List[Dict[str, Any]]:
        """Initialize solar plant configurations with realistic parameters"""
        return [
            {
                "id": "plant-001",
                "name": "Solar Plant A",
                "location": "New York, NY",
                "coordinates": {"lat": 40.7128, "lng": -74.0060},
                "capacity": 100.0,  # MW
                "panel_count": 5000,
                "inverter_count": 50,
                "installation_date": "2022-06-15",
                "status": "active",
                "efficiency_factor": 0.85,
                "weather_factor": 1.0,
                "maintenance_probability": 0.02
            },
            {
                "id": "plant-002", 
                "name": "Solar Plant B",
                "location": "Brooklyn, NY",
                "coordinates": {"lat": 40.7589, "lng": -73.9851},
                "capacity": 75.0,
                "panel_count": 3750,
                "inverter_count": 38,
                "installation_date": "2021-09-20",
                "status": "active",
                "efficiency_factor": 0.82,
                "weather_factor": 1.0,
                "maintenance_probability": 0.03
            },
            {
                "id": "plant-003",
                "name": "Solar Plant C", 
                "location": "Queens, NY",
                "coordinates": {"lat": 40.6892, "lng": -74.0445},
                "capacity": 120.0,
                "panel_count": 6000,
                "inverter_count": 60,
                "installation_date": "2023-03-10",
                "status": "offline",
                "efficiency_factor": 0.88,
                "weather_factor": 0.0,
                "maintenance_probability": 0.0
            },
            {
                "id": "plant-004",
                "name": "Solar Plant D",
                "location": "Bronx, NY", 
                "coordinates": {"lat": 40.7282, "lng": -73.7949},
                "capacity": 90.0,
                "panel_count": 4500,
                "inverter_count": 45,
                "installation_date": "2022-11-05",
                "status": "maintenance",
                "efficiency_factor": 0.80,
                "weather_factor": 0.3,
                "maintenance_probability": 0.0
            }
        ]
    
    def _get_solar_irradiance(self) -> float:
        """Generate realistic solar irradiance based on time of day and weather"""
        now = datetime.now()
        hour = now.hour
        minute = now.minute
        
        # Solar irradiance follows a bell curve during daylight hours
        if hour < 6 or hour > 19:
            return 0.0  # No sun at night
        
        # Peak sun hours: 10 AM to 2 PM
        time_decimal = hour + minute / 60
        
        # Bell curve calculation with peak at noon (12.0)
        peak_time = 12.0
        curve_width = 4.0  # Hours of significant sunlight
        
        # Basic bell curve
        base_irradiance = math.exp(-0.5 * ((time_decimal - peak_time) / curve_width) ** 2)
        
        # Add realistic weather variations
        weather_factor = random.uniform(0.7, 1.0)  # Cloud coverage
        seasonal_factor = 0.8 + 0.4 * math.sin((now.timetuple().tm_yday / 365) * 2 * math.pi)
        
        # Maximum solar irradiance is around 1000 W/m²
        max_irradiance = 1000
        
        return base_irradiance * weather_factor * seasonal_factor * max_irradiance
    
    def _generate_plant_data(self, plant: Dict[str, Any]) -> Dict[str, Any]:
        """Generate realistic real-time data for a solar plant"""
        irradiance = self._get_solar_irradiance()
        
        # Calculate power output based on irradiance and plant characteristics
        base_power = (irradiance / 1000) * plant["capacity"] * plant["efficiency_factor"] * plant["weather_factor"]
        
        # Add realistic variations and noise
        power_variation = random.uniform(0.95, 1.05)
        current_power = max(0, base_power * power_variation)
        
        # Performance ratio calculation
        theoretical_max = plant["capacity"] if irradiance > 100 else 0
        performance_ratio = (current_power / theoretical_max * 100) if theoretical_max > 0 else 0
        
        # Generate additional metrics
        plant_data = {
            "id": plant["id"],
            "name": plant["name"], 
            "location": plant["location"],
            "coordinates": plant["coordinates"],
            "capacity": plant["capacity"],
            "status": plant["status"],
            "current_power": round(current_power, 2),
            "performance_ratio": round(performance_ratio, 2),
            "daily_energy": round(current_power * 0.25, 2),  # Approximate daily accumulation
            "irradiance": round(irradiance, 2),
            "panel_temperature": round(25 + (irradiance / 50) + random.uniform(-2, 3), 1),
            "ambient_temperature": round(22 + random.uniform(-5, 8), 1),
            "wind_speed": round(random.uniform(0, 15), 1),
            "humidity": round(random.uniform(30, 80), 1),
            "inverter_efficiency": round(random.uniform(95, 98), 2),
            "grid_voltage": round(random.uniform(380, 420), 1),
            "grid_frequency": round(random.uniform(49.8, 50.2), 2),
            "total_energy_today": round(random.uniform(200, 800), 2),
            "total_energy_month": round(random.uniform(5000, 25000), 2),
            "co2_saved_today": round(current_power * 0.6, 2),
            "last_updated": datetime.now().isoformat(),
            "inverters": self._generate_inverter_data(plant["inverter_count"]),
            "alerts": self._generate_alerts(plant)
        }
        
        return plant_data
    
    def _generate_inverter_data(self, count: int) -> List[Dict[str, Any]]:
        """Generate data for individual inverters"""
        inverters = []
        for i in range(min(count, 10)):  # Limit to 10 for demo
            inverters.append({
                "id": f"inv-{i+1:03d}",
                "status": random.choice(["active", "active", "active", "warning", "offline"]),
                "power": round(random.uniform(0.8, 2.2), 2),
                "efficiency": round(random.uniform(94, 98), 2),
                "temperature": round(random.uniform(45, 65), 1),
                "uptime": round(random.uniform(95, 99.9), 2)
            })
        return inverters
    
    def _generate_alerts(self, plant: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Generate realistic alerts for a plant"""
        alerts = []
        
        # Random chance of different alert types
        if random.random() < 0.1:  # 10% chance of performance alert
            alerts.append({
                "id": f"alert-perf-{int(time.time())}",
                "plant_id": plant["id"],
                "type": "performance",
                "severity": "medium",
                "title": "Performance Below Expected",
                "message": f"Plant {plant['name']} showing lower than expected performance ratio",
                "timestamp": datetime.now().isoformat(),
                "status": "active"
            })
        
        if plant["status"] == "maintenance" and random.random() < 0.3:
            alerts.append({
                "id": f"alert-maint-{int(time.time())}",
                "plant_id": plant["id"],
                "type": "maintenance",
                "severity": "low", 
                "title": "Scheduled Maintenance",
                "message": f"Plant {plant['name']} is undergoing scheduled maintenance",
                "timestamp": datetime.now().isoformat(),
                "status": "active"
            })
        
        if plant["status"] == "offline":
            alerts.append({
                "id": f"alert-offline-{int(time.time())}",
                "plant_id": plant["id"],
                "type": "system",
                "severity": "high",
                "title": "Plant Offline", 
                "message": f"Plant {plant['name']} is currently offline",
                "timestamp": datetime.now().isoformat(),
                "status": "active"
            })
        
        return alerts
    
    def _generate_weather_data(self) -> Dict[str, Any]:
        """Generate realistic weather data for the region"""
        return {
            "location": "New York, NY",
            "coordinates": {"lat": 40.7128, "lng": -74.0060},
            "current": {
                "temperature": round(random.uniform(18, 28), 1),
                "humidity": round(random.uniform(45, 75), 1), 
                "wind_speed": round(random.uniform(5, 20), 1),
                "wind_direction": random.choice(["N", "NE", "E", "SE", "S", "SW", "W", "NW"]),
                "pressure": round(random.uniform(1010, 1025), 1),
                "visibility": round(random.uniform(8, 15), 1),
                "uv_index": random.randint(3, 9),
                "cloud_cover": random.randint(10, 60),
                "condition": random.choice(["Clear", "Partly Cloudy", "Mostly Sunny", "Overcast"])
            },
            "forecast": [
                {
                    "date": (datetime.now() + timedelta(days=i)).strftime("%Y-%m-%d"),
                    "high": round(random.uniform(22, 30), 1),
                    "low": round(random.uniform(15, 22), 1),
                    "condition": random.choice(["Sunny", "Partly Cloudy", "Cloudy", "Rain"]),
                    "precipitation": round(random.uniform(0, 0.5), 2),
                    "wind": round(random.uniform(5, 15), 1)
                }
                for i in range(7)
            ],
            "last_updated": datetime.now().isoformat()
        }
    
    async def send_plant_data(self, plant_data: Dict[str, Any]) -> bool:
        """Send plant data to the dashboard server"""
        try:
            # Update plant endpoint
            response = requests.post(
                f"{self.base_url}/plants/{plant_data['id']}/data",
                json=plant_data,
                timeout=5
            )
            
            if response.status_code in [200, 201, 204]:
                print(f"✅ Updated {plant_data['name']}: {plant_data['current_power']}kW")
                return True
            else:
                print(f"⚠️  Failed to update {plant_data['name']}: HTTP {response.status_code}")
                return False
                
        except requests.exceptions.RequestException as e:
            print(f"❌ Network error updating {plant_data['name']}: {e}")
            return False
    
    async def send_weather_data(self, weather_data: Dict[str, Any]) -> bool:
        """Send weather data to the dashboard server"""
        try:
            response = requests.post(
                f"{self.base_url}/weather/update",
                json=weather_data,
                timeout=5
            )
            
            if response.status_code in [200, 201, 204]:
                temp = weather_data['current']['temperature']
                condition = weather_data['current']['condition']
                print(f"🌤️  Weather updated: {temp}°C, {condition}")
                return True
            else:
                print(f"⚠️  Failed to update weather: HTTP {response.status_code}")
                return False
                
        except requests.exceptions.RequestException as e:
            print(f"❌ Network error updating weather: {e}")
            return False
    
    async def send_dashboard_summary(self) -> bool:
        """Send aggregated dashboard summary data"""
        try:
            # Calculate summary from all plants
            total_power = sum(plant.get('current_power', 0) for plant in self.latest_plant_data)
            total_capacity = sum(plant['capacity'] for plant in self.plants)
            active_plants = len([p for p in self.plants if p['status'] == 'active'])
            
            summary = {
                "total_current_power": round(total_power, 2),
                "total_capacity": total_capacity,
                "total_daily_energy": round(total_power * 6, 2),  # Estimated daily
                "performance_ratio": round((total_power / total_capacity) * 100, 2) if total_capacity > 0 else 0,
                "active_plants": active_plants,
                "total_plants": len(self.plants),
                "co2_saved_today": round(total_power * 0.6, 2),
                "revenue_today": round(total_power * 0.12, 2),  # $0.12 per kWh
                "last_updated": datetime.now().isoformat()
            }
            
            response = requests.post(
                f"{self.base_url}/dashboard/summary",
                json=summary,
                timeout=5
            )
            
            if response.status_code in [200, 201, 204]:
                print(f"📊 Dashboard summary updated: {total_power}kW total")
                return True
            else:
                print(f"⚠️  Failed to update dashboard summary: HTTP {response.status_code}")
                return False
                
        except requests.exceptions.RequestException as e:
            print(f"❌ Network error updating dashboard summary: {e}")
            return False
    
    def test_connection(self) -> bool:
        """Test connection to the dashboard server"""
        try:
            response = requests.get(f"{self.base_url}/health", timeout=5)
            if response.status_code == 200:
                print(f"✅ Successfully connected to dashboard server at {self.host}")
                return True
            else:
                print(f"⚠️  Server responded with HTTP {response.status_code}")
                return False
        except requests.exceptions.RequestException as e:
            print(f"❌ Cannot connect to dashboard server at {self.host}: {e}")
            print("💡 Make sure your dashboard server is running on the specified host and port")
            return False
    
    async def run_simulation(self):
        """Main simulation loop"""
        print(f"\n🚀 Starting solar data simulation...")
        print(f"⏰ Data will be sent every {self.interval} seconds")
        print("🛑 Press Ctrl+C to stop the simulation\n")
        
        # Test connection first
        if not self.test_connection():
            print("❌ Cannot continue without server connection")
            return
        
        self.latest_plant_data = []
        cycle_count = 0
        
        try:
            while True:
                cycle_count += 1
                print(f"\n--- Simulation Cycle {cycle_count} ({datetime.now().strftime('%H:%M:%S')}) ---")
                
                # Generate and send data for all plants
                self.latest_plant_data = []
                for plant in self.plants:
                    plant_data = self._generate_plant_data(plant)
                    self.latest_plant_data.append(plant_data)
                    await self.send_plant_data(plant_data)
                
                # Send weather data every few cycles
                if cycle_count % 3 == 0:
                    weather_data = self._generate_weather_data()
                    await self.send_weather_data(weather_data)
                
                # Send dashboard summary
                await self.send_dashboard_summary()
                
                print(f"📈 Cycle {cycle_count} completed - waiting {self.interval}s for next update")
                await asyncio.sleep(self.interval)
                
        except KeyboardInterrupt:
            print(f"\n🛑 Simulation stopped by user after {cycle_count} cycles")
        except Exception as e:
            print(f"\n❌ Simulation error: {e}")

def main():
    parser = argparse.ArgumentParser(description="Volttera RMS Dashboard Data Simulator")
    parser.add_argument("--host", default="localhost:5000", help="Dashboard server host:port")
    parser.add_argument("--interval", type=int, default=15, help="Update interval in seconds")
    parser.add_argument("--test", action="store_true", help="Test connection only")
    
    args = parser.parse_args()
    
    simulator = SolarDataSimulator(host=args.host, interval=args.interval)
    
    if args.test:
        if simulator.test_connection():
            print("✅ Connection test successful")
            sys.exit(0)
        else:
            print("❌ Connection test failed")
            sys.exit(1)
    
    # Run the simulation
    asyncio.run(simulator.run_simulation())

if __name__ == "__main__":
    main()