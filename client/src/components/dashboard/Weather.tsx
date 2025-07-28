import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { apiRequest } from '@/lib/queryClient';
import { 
  Sun, 
  Wind, 
  Thermometer, 
  ThermometerSun 
} from 'lucide-react';
import WeatherChart from '@/components/charts/WeatherChart';

export default function Weather() {
  const { data: plants, isLoading } = useQuery({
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

  const weatherCards = [
    {
      title: 'Solar Irradiance',
      value: weatherData ? `${parseFloat(weatherData.irradiance).toFixed(0)} W/m²` : 'N/A',
      status: 'Excellent conditions',
      icon: Sun,
      color: 'yellow-500'
    },
    {
      title: 'Wind Speed',
      value: weatherData ? `${parseFloat(weatherData.windSpeed).toFixed(1)} km/h` : 'N/A',
      status: 'Light breeze',
      icon: Wind,
      color: 'blue-500'
    },
    {
      title: 'Module Temperature',
      value: weatherData ? `${parseFloat(weatherData.moduleTemperature).toFixed(1)}°C` : 'N/A',
      status: 'Within range',
      icon: Thermometer,
      color: 'red-500'
    },
    {
      title: 'Ambient Temperature',
      value: weatherData ? `${parseFloat(weatherData.ambientTemperature).toFixed(1)}°C` : 'N/A',
      status: 'Optimal',
      icon: ThermometerSun,
      color: 'orange-500'
    }
  ];

  const getIconColor = (color: string) => {
    return `text-${color}`;
  };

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

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Weather Monitoring</h2>
        <p className="text-gray-600">Real-time environmental data from weather sensors</p>
      </div>

      {/* Weather Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {weatherCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} className="solar-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900">{card.title}</h4>
                  <Icon className={getIconColor(card.color)} size={20} />
                </div>
                <div className={`text-3xl font-bold mb-2 ${getIconColor(card.color)}`}>
                  {card.value}
                </div>
                <div className="text-sm text-gray-600">{card.status}</div>
              </CardContent>
            </Card>
          );
        })}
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
