import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { 
  Sun, 
  Wind, 
  Thermometer, 
  ThermometerSun,
  TrendingUp,
  Cloud,
  RefreshCw,
  Zap
} from 'lucide-react';
import WeatherChart from '@/components/charts/WeatherChart';
import WeatherForecast from './sections/WeatherForecast';

export default function Weather() {
  const [showEnhancedForecast, setShowEnhancedForecast] = useState(false);
  
  const { data: plants, isLoading, refetch } = useQuery({
    queryKey: ['/api/plants'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/plants', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 30000,
  });

  // Get latest weather data from the first plant
  const weatherData = plants?.[0]?.weatherData;

  // Get enhanced weather data from third-party APIs
  const { data: enhancedWeather } = useQuery({
    queryKey: ['/api/weather/current', 28.6139, 77.2090], // Default Delhi coordinates
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/weather/current/28.6139/77.2090', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 300000, // 5 minutes
  });

  // Get provider status
  const { data: providers } = useQuery({
    queryKey: ['/api/weather/providers'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/weather/providers', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 300000,
  });

  if (showEnhancedForecast) {
    return <WeatherForecast />;
  }



  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Weather Monitoring</h2>
          <p className="text-gray-600">Real-time environmental data from weather sensors</p>
        </div>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="h-32 bg-gray-200 rounded-xl"></Card>
            ))}
          </div>
          <Card className="h-96 bg-gray-200 rounded-xl"></Card>
        </div>
      </div>
    );
  }

  const currentWeather = enhancedWeather?.fallback || enhancedWeather || weatherData;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Weather Monitoring</h2>
          <p className="text-gray-600">Real-time environmental data from weather sensors and third-party APIs</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button 
            onClick={() => refetch()}
            variant="outline"
            size="sm"
            className="flex items-center space-x-2"
          >
            <RefreshCw size={16} />
            <span>Refresh</span>
          </Button>
          <Button 
            onClick={() => setShowEnhancedForecast(true)}
            className="flex items-center space-x-2"
            style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}
          >
            <TrendingUp size={16} />
            <span>Enhanced Forecast</span>
          </Button>
        </div>
      </div>

      {/* Third-party API Provider Status */}
      {providers && (
        <Card className="solar-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Cloud size={20} />
              <span>Weather API Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {providers.map((provider: any, index: number) => (
                <Badge 
                  key={index} 
                  className={
                    provider.available && provider.apiKey
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }
                >
                  {provider.name}: {provider.available ? 'Active' : 'Inactive'}
                  {provider.apiKey && ` (${provider.requests}/${provider.rateLimit})`}
                </Badge>
              ))}
            </div>
            <div className="text-sm text-gray-600 mt-3 space-y-1">
              <p><strong>Demo Mode Active:</strong> All providers running with realistic simulated data</p>
              <p>Integrated APIs: OpenWeatherMap, Solcast (solar), Visual Crossing, Meteomatics</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Enhanced Weather Data Alert */}
      {enhancedWeather && (
        <Card className="solar-card border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Zap className="text-blue-600" size={20} />
              <div>
                <h4 className="font-semibold text-blue-900">Enhanced Weather Data Available</h4>
                <p className="text-sm text-blue-700">
                  Real-time data from {enhancedWeather.provider} with solar irradiance: {enhancedWeather.irradiance} W/m²
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Weather Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="solar-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-900">Solar Irradiance</h4>
              <Sun className="text-yellow-500" size={20} />
            </div>
            <div className="text-3xl font-bold mb-2 text-yellow-500">
              {currentWeather?.irradiance 
                ? (typeof currentWeather.irradiance === 'string' 
                    ? parseFloat(currentWeather.irradiance).toFixed(0) 
                    : currentWeather.irradiance.toFixed(0))
                : 'N/A'} W/m²
            </div>
            <div className="text-sm text-gray-600">
              {enhancedWeather ? `From ${enhancedWeather.provider}` : 'Sensor data'}
            </div>
          </CardContent>
        </Card>

        <Card className="solar-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-900">Wind Speed</h4>
              <Wind className="text-blue-500" size={20} />
            </div>
            <div className="text-3xl font-bold mb-2 text-blue-500">
              {currentWeather?.windSpeed 
                ? (typeof currentWeather.windSpeed === 'string' 
                    ? parseFloat(currentWeather.windSpeed).toFixed(1) 
                    : currentWeather.windSpeed.toFixed(1))
                : 'N/A'} km/h
            </div>
            <div className="text-sm text-gray-600">
              {enhancedWeather?.windDirection ? `Direction: ${enhancedWeather.windDirection}°` : 'Light breeze'}
            </div>
          </CardContent>
        </Card>

        <Card className="solar-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-900">Temperature</h4>
              <Thermometer className="text-red-500" size={20} />
            </div>
            <div className="text-3xl font-bold mb-2 text-red-500">
              {currentWeather?.temperature 
                ? currentWeather.temperature.toFixed(1)
                : (currentWeather?.moduleTemperature 
                    ? parseFloat(currentWeather.moduleTemperature).toFixed(1) 
                    : 'N/A')
              }°C
            </div>
            <div className="text-sm text-gray-600">
              {enhancedWeather?.humidity ? `Humidity: ${enhancedWeather.humidity}%` : 'Within range'}
            </div>
          </CardContent>
        </Card>

        <Card className="solar-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-900">Ambient Temperature</h4>
              <ThermometerSun className="text-orange-500" size={20} />
            </div>
            <div className="text-3xl font-bold mb-2 text-orange-500">
              {currentWeather?.temperature 
                ? currentWeather.temperature.toFixed(1)
                : (currentWeather?.ambientTemperature 
                    ? parseFloat(currentWeather.ambientTemperature).toFixed(1) 
                    : 'N/A')
              }°C
            </div>
            <div className="text-sm text-gray-600">
              {enhancedWeather?.cloudCover ? `Cloud cover: ${enhancedWeather.cloudCover}%` : 'Optimal'}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weather Trends Chart */}
      <Card className="solar-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Weather Trends (24h)</CardTitle>
            <div className="flex space-x-2">
              <Button size="sm" variant="default" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>Irradiance</Button>
              <Button size="sm" variant="outline">Temperature</Button>
              <Button size="sm" variant="outline">Wind</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <WeatherChart />
        </CardContent>
      </Card>

      {/* Detailed Weather Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="solar-card">
          <CardHeader>
            <CardTitle>Current Conditions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weatherData && (
                <>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Humidity</span>
                    <span className="font-medium">{parseFloat(weatherData.humidity).toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Atmospheric Pressure</span>
                    <span className="font-medium">{parseFloat(weatherData.pressure).toFixed(1)} hPa</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">UV Index</span>
                    <span className="font-medium">{parseFloat(weatherData.uvIndex).toFixed(1)} (High)</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Cloud Cover</span>
                    <span className="font-medium">{parseFloat(weatherData.cloudCover).toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Visibility</span>
                    <span className="font-medium">{parseFloat(weatherData.visibility).toFixed(1)} km</span>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="solar-card">
          <CardHeader>
            <CardTitle>Weather Impact Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Expected vs Actual Output</span>
                <span className="font-medium text-green-600">+12.3%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Temperature Derating</span>
                <span className="font-medium text-orange-600">-3.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Soiling Loss</span>
                <span className="font-medium text-red-600">-1.8%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Optimal Cleaning Time</span>
                <span className="font-medium text-blue-600">Early Morning</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Weather Forecast</span>
                <span className="font-medium text-green-600">Clear Skies</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
