import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { apiRequest } from '@/lib/queryClient';
import { 
  Sun, 
  Wind, 
  Thermometer, 
  Cloud,
  Droplets,
  Eye,
  Gauge,
  TrendingUp,
  MapPin,
  RefreshCw,
  Zap,
  Activity
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface WeatherData {
  timestamp: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  irradiance: number;
  cloudCover: number;
  uvIndex: number;
  pressure: number;
  visibility: number;
  precipitationProbability: number;
  precipitationAmount: number;
  provider: string;
  location: {
    lat: number;
    lon: number;
  };
}

interface EnhancedWeatherData extends WeatherData {
  estimatedPower?: number;
  solarScore?: number;
  estimatedDailyEnergy?: number;
}

interface WeatherForecast {
  current: EnhancedWeatherData;
  hourly: EnhancedWeatherData[];
  daily: EnhancedWeatherData[];
}

interface ProviderStatus {
  name: string;
  available: boolean;
  apiKey: boolean;
  rateLimit: number;
  requests: number;
}

export default function WeatherForecast() {
  const [selectedLocation, setSelectedLocation] = useState({ lat: 28.6139, lon: 77.2090 }); // Default: Delhi
  const [activeTab, setActiveTab] = useState('forecast');
  
  // Get current weather
  const { data: currentWeather, isLoading: loadingCurrent, refetch: refetchCurrent } = useQuery({
    queryKey: ['/api/weather/current', selectedLocation.lat, selectedLocation.lon],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', `/api/weather/current/${selectedLocation.lat}/${selectedLocation.lon}`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 300000, // 5 minutes
  });

  // Get weather forecast
  const { data: forecast, isLoading: loadingForecast } = useQuery({
    queryKey: ['/api/weather/forecast', selectedLocation.lat, selectedLocation.lon],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', `/api/weather/forecast/${selectedLocation.lat}/${selectedLocation.lon}?days=7`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 900000, // 15 minutes
  });

  // Get solar forecast
  const { data: solarForecast, isLoading: loadingSolar } = useQuery({
    queryKey: ['/api/weather/solar-forecast', selectedLocation.lat, selectedLocation.lon],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', `/api/weather/solar-forecast/${selectedLocation.lat}/${selectedLocation.lon}?days=7`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 900000, // 15 minutes
  });

  // Get enhanced forecast (multiple providers)
  const { data: enhancedForecast, isLoading: loadingEnhanced } = useQuery({
    queryKey: ['/api/weather/enhanced', selectedLocation.lat, selectedLocation.lon],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', `/api/weather/enhanced/${selectedLocation.lat}/${selectedLocation.lon}`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 900000, // 15 minutes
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
    refetchInterval: 300000, // 5 minutes
  });

  const handleLocationChange = (lat: number, lon: number) => {
    setSelectedLocation({ lat, lon });
  };

  const formatWeatherData = (data: EnhancedWeatherData[]) => {
    return data?.slice(0, 24).map(item => ({
      time: new Date(item.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      temperature: item.temperature,
      irradiance: item.irradiance,
      windSpeed: item.windSpeed,
      humidity: item.humidity,
      estimatedPower: item.estimatedPower || 0,
      solarScore: item.solarScore || 0
    })) || [];
  };

  const getSolarScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600 bg-green-100';
    if (score >= 6) return 'text-yellow-600 bg-yellow-100';
    if (score >= 4) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getProviderStatusColor = (provider: ProviderStatus) => {
    if (!provider.apiKey) return 'bg-gray-100 text-gray-800';
    if (provider.available && provider.requests < provider.rateLimit * 0.8) return 'bg-green-100 text-green-800';
    if (provider.available && provider.requests < provider.rateLimit) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  if (loadingCurrent || loadingForecast) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Enhanced Weather Forecast</h2>
          <p className="text-gray-600">Real-time weather data from multiple third-party providers</p>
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

  const weatherData = currentWeather?.fallback || currentWeather;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Enhanced Weather Forecast</h2>
          <p className="text-gray-600">Real-time weather data from multiple third-party providers</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button 
            onClick={() => refetchCurrent()}
            variant="outline"
            size="sm"
            className="flex items-center space-x-2"
          >
            <RefreshCw size={16} />
            <span>Refresh</span>
          </Button>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin size={16} />
            <span>{selectedLocation.lat.toFixed(4)}, {selectedLocation.lon.toFixed(4)}</span>
          </div>
        </div>
      </div>

      {/* Provider Status */}
      {providers && (
        <Card className="solar-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity size={20} />
              <span>Weather API Providers</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {providers.map((provider: ProviderStatus, index: number) => (
                <Badge 
                  key={index} 
                  className={getProviderStatusColor(provider)}
                >
                  {provider.name}: {provider.requests}/{provider.rateLimit}
                  {!provider.apiKey && ' (Demo Mode)'}
                </Badge>
              ))}
            </div>
            <div className="text-sm text-gray-600 space-y-2">
              <p><strong>Demo Mode:</strong> System is running with realistic simulated data for all weather providers.</p>
              <p><strong>Integrated APIs:</strong> OpenWeatherMap, Solcast (solar-specific), Visual Crossing, Meteomatics</p>
              <p><strong>Features:</strong> Multi-provider consensus, solar irradiance forecasting, power estimation</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Weather Summary */}
      {weatherData && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="solar-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">Solar Irradiance</h4>
                <Sun className="text-yellow-500" size={20} />
              </div>
              <div className="text-3xl font-bold mb-2 text-yellow-500">
                {weatherData.irradiance.toFixed(0)} W/m²
              </div>
              <div className="text-sm text-gray-600">
                Provider: {weatherData.provider}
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
                {weatherData.temperature.toFixed(1)}°C
              </div>
              <div className="text-sm text-gray-600">
                Humidity: {weatherData.humidity}%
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
                {weatherData.windSpeed.toFixed(1)} km/h
              </div>
              <div className="text-sm text-gray-600">
                Direction: {weatherData.windDirection}°
              </div>
            </CardContent>
          </Card>

          <Card className="solar-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">Cloud Cover</h4>
                <Cloud className="text-gray-500" size={20} />
              </div>
              <div className="text-3xl font-bold mb-2 text-gray-500">
                {weatherData.cloudCover.toFixed(0)}%
              </div>
              <div className="text-sm text-gray-600">
                UV Index: {weatherData.uvIndex.toFixed(1)}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Detailed Weather Information */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="forecast">7-Day Forecast</TabsTrigger>
          <TabsTrigger value="solar">Solar Forecast</TabsTrigger>
          <TabsTrigger value="hourly">24-Hour Trend</TabsTrigger>
          <TabsTrigger value="enhanced">Multi-Provider</TabsTrigger>
        </TabsList>

        <TabsContent value="forecast">
          <Card className="solar-card">
            <CardHeader>
              <CardTitle>Weather Forecast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={formatWeatherData(forecast?.hourly || [])}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="time" />
                    <YAxis yAxisId="temp" orientation="left" />
                    <YAxis yAxisId="irr" orientation="right" />
                    <Tooltip />
                    <Line 
                      yAxisId="temp"
                      type="monotone" 
                      dataKey="temperature" 
                      stroke="hsl(var(--volttera-blue))" 
                      strokeWidth={2}
                      name="Temperature (°C)"
                    />
                    <Line 
                      yAxisId="irr"
                      type="monotone" 
                      dataKey="irradiance" 
                      stroke="#f59e0b" 
                      strokeWidth={2}
                      name="Irradiance (W/m²)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="solar">
          <div className="space-y-6">
            {/* Solar Score */}
            {solarForecast?.current && (
              <Card className="solar-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap size={20} />
                    <span>Current Solar Conditions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-2">
                        {solarForecast.current.estimatedPower?.toFixed(2)} kW
                      </div>
                      <div className="text-sm text-gray-600">Estimated Power</div>
                    </div>
                    <div className="text-center">
                      <Badge className={getSolarScoreColor(solarForecast.current.solarScore || 0)}>
                        Score: {solarForecast.current.solarScore?.toFixed(1)}/10
                      </Badge>
                      <div className="text-sm text-gray-600 mt-2">Solar Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-2">
                        {solarForecast.current.estimatedDailyEnergy?.toFixed(1)} kWh
                      </div>
                      <div className="text-sm text-gray-600">Estimated Daily</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Solar Power Forecast Chart */}
            <Card className="solar-card">
              <CardHeader>
                <CardTitle>Solar Power Forecast</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={formatWeatherData(solarForecast?.hourly || [])}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="estimatedPower" 
                        stroke="hsl(var(--volttera-blue))" 
                        fill="hsl(var(--volttera-blue))"
                        fillOpacity={0.3}
                        name="Estimated Power (kW)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="hourly">
          <Card className="solar-card">
            <CardHeader>
              <CardTitle>24-Hour Weather Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={formatWeatherData(forecast?.hourly || [])}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="temperature" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      name="Temperature (°C)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="humidity" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Humidity (%)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="windSpeed" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      name="Wind Speed (km/h)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="enhanced">
          <div className="space-y-6">
            {enhancedForecast && (
              <>
                <Card className="solar-card">
                  <CardHeader>
                    <CardTitle>Multi-Provider Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {enhancedForecast.primary && (
                        <div className="p-4 border rounded-lg">
                          <h4 className="font-semibold mb-2">Primary Provider</h4>
                          <Badge className="mb-2">{enhancedForecast.primary.current.provider}</Badge>
                          <div className="space-y-2 text-sm">
                            <div>Temperature: {enhancedForecast.primary.current.temperature}°C</div>
                            <div>Irradiance: {enhancedForecast.primary.current.irradiance} W/m²</div>
                            <div>Humidity: {enhancedForecast.primary.current.humidity}%</div>
                          </div>
                        </div>
                      )}
                      
                      {enhancedForecast.secondary && (
                        <div className="p-4 border rounded-lg">
                          <h4 className="font-semibold mb-2">Secondary Provider</h4>
                          <Badge className="mb-2">{enhancedForecast.secondary.current.provider}</Badge>
                          <div className="space-y-2 text-sm">
                            <div>Temperature: {enhancedForecast.secondary.current.temperature}°C</div>
                            <div>Irradiance: {enhancedForecast.secondary.current.irradiance} W/m²</div>
                            <div>Humidity: {enhancedForecast.secondary.current.humidity}%</div>
                          </div>
                        </div>
                      )}
                      
                      {enhancedForecast.consensus && enhancedForecast.consensus.length > 0 && (
                        <div className="p-4 border rounded-lg">
                          <h4 className="font-semibold mb-2">Consensus Forecast</h4>
                          <Badge className="mb-2">Average</Badge>
                          <div className="space-y-2 text-sm">
                            <div>Temperature: {enhancedForecast.consensus[0].temperature.toFixed(1)}°C</div>
                            <div>Irradiance: {enhancedForecast.consensus[0].irradiance.toFixed(0)} W/m²</div>
                            <div>Humidity: {enhancedForecast.consensus[0].humidity.toFixed(0)}%</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Consensus Forecast Chart */}
                {enhancedForecast.consensus && enhancedForecast.consensus.length > 0 && (
                  <Card className="solar-card">
                    <CardHeader>
                      <CardTitle>Consensus Weather Forecast</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={formatWeatherData(enhancedForecast.consensus)}>
                            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                            <XAxis dataKey="time" />
                            <YAxis yAxisId="temp" orientation="left" />
                            <YAxis yAxisId="irr" orientation="right" />
                            <Tooltip />
                            <Line 
                              yAxisId="temp"
                              type="monotone" 
                              dataKey="temperature" 
                              stroke="hsl(var(--volttera-blue))" 
                              strokeWidth={3}
                              name="Consensus Temperature (°C)"
                            />
                            <Line 
                              yAxisId="irr"
                              type="monotone" 
                              dataKey="irradiance" 
                              stroke="#f59e0b" 
                              strokeWidth={3}
                              name="Consensus Irradiance (W/m²)"
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}