import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { 
  ArrowLeft,
  Zap, 
  TrendingUp, 
  Leaf, 
  MapPin, 
  Calendar,
  Activity,
  BarChart3,
  Thermometer,
  Wind,
  Sun,
  Gauge,
  Battery,
  Wifi,
  Settings,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface PlantDetailProps {
  plantId: string;
  onBack: () => void;
}

export default function PlantDetail({ plantId, onBack }: PlantDetailProps) {
  const { data: plant, isLoading } = useQuery({
    queryKey: ['/api/plants', plantId],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', `/api/plants/${plantId}`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 15000,
  });

  const { data: historyData } = useQuery({
    queryKey: ['/api/plants', plantId, 'history'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', `/api/plants/${plantId}/data/history?hours=24`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 30000,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4 mb-6">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Plants
          </Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-24 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!plant) {
    return (
      <div className="text-center py-12">
        <AlertTriangle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Plant Not Found</h3>
        <p className="text-gray-600 mb-4">The requested plant could not be found.</p>
        <Button onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Plants
        </Button>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Online</Badge>;
      case 'offline':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Offline</Badge>;
      case 'maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Maintenance</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  // Generate sample hourly data for charts if not available
  const chartData = historyData?.length ? historyData : Array.from({ length: 24 }, (_, i) => {
    const hour = i;
    const solarCurve = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
    const baseOutput = parseFloat(plant.capacity) * solarCurve * 0.8;
    const variation = (Math.random() - 0.5) * 0.2;
    
    return {
      time: `${hour.toString().padStart(2, '0')}:00`,
      power: Math.max(0, baseOutput * (1 + variation)),
      efficiency: 75 + solarCurve * 20 + (Math.random() - 0.5) * 10,
      irradiance: solarCurve * 1000 + (Math.random() - 0.5) * 200,
      temperature: 25 + solarCurve * 15 + (Math.random() - 0.5) * 5
    };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="hover:bg-gray-100">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Plants
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{plant.name}</h1>
            <div className="flex items-center space-x-4 mt-2">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">{plant.location}</span>
              </div>
              {getStatusBadge(plant.status)}
            </div>
          </div>
        </div>
        <Button variant="outline" className="border-gray-300">
          <Settings className="w-4 h-4 mr-2" />
          Configure
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Current Power</p>
                <p className="text-2xl font-bold text-blue-900">
                  {plant.latestData?.currentPower ? `${parseFloat(plant.latestData.currentPower).toFixed(1)} kW` : 'N/A'}
                </p>
              </div>
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Today's Energy</p>
                <p className="text-2xl font-bold text-green-900">
                  {plant.latestData?.dailyEnergy ? `${parseFloat(plant.latestData.dailyEnergy).toFixed(0)} kWh` : 'N/A'}
                </p>
              </div>
              <BarChart3 className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">Efficiency</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {plant.latestData?.performanceRatio ? `${parseFloat(plant.latestData.performanceRatio).toFixed(1)}%` : `${parseFloat(plant.efficiency).toFixed(1)}%`}
                </p>
              </div>
              <Activity className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Capacity</p>
                <p className="text-2xl font-bold text-purple-900">
                  {parseFloat(plant.capacity).toFixed(0)} kW
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5" />
              <span>Power Generation (24h)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value: any, name: string) => [
                      `${parseFloat(value).toFixed(1)} ${name === 'power' ? 'kW' : ''}`,
                      name === 'power' ? 'Power Output' : name
                    ]}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="power" 
                    stroke="#3b82f6" 
                    fill="#93c5fd" 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sun className="w-5 h-5" />
              <span>Solar Irradiance & Temperature</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip 
                    formatter={(value: any, name: string) => [
                      `${parseFloat(value).toFixed(1)} ${name === 'irradiance' ? 'W/m²' : '°C'}`,
                      name === 'irradiance' ? 'Irradiance' : 'Temperature'
                    ]}
                  />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="irradiance" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Plant Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="w-5 h-5" />
              <span>Plant Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Installation Date</span>
              <span className="font-medium">
                {plant.commissionDate ? new Date(plant.commissionDate).toLocaleDateString() : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Plant Type</span>
              <span className="font-medium capitalize">{plant.plantType || 'Commercial'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Inverter Brand</span>
              <span className="font-medium">{plant.inverterBrand || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Data Logger</span>
              <span className="font-medium">{plant.dataLoggerType || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Connection Status</span>
              <div className="flex items-center space-x-2">
                {plant.dataLoggerStatus === 'connected' ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                )}
                <span className="font-medium capitalize">{plant.dataLoggerStatus || 'Unknown'}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Thermometer className="w-5 h-5" />
              <span>Environmental Data</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Solar Irradiance</span>
              <span className="font-medium">
                {plant.weatherData?.irradiance ? `${parseFloat(plant.weatherData.irradiance).toFixed(0)} W/m²` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Ambient Temperature</span>
              <span className="font-medium">
                {plant.weatherData?.ambientTemperature ? `${parseFloat(plant.weatherData.ambientTemperature).toFixed(1)}°C` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Module Temperature</span>
              <span className="font-medium">
                {plant.weatherData?.moduleTemperature ? `${parseFloat(plant.weatherData.moduleTemperature).toFixed(1)}°C` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Wind Speed</span>
              <span className="font-medium">
                {plant.weatherData?.windSpeed ? `${parseFloat(plant.weatherData.windSpeed).toFixed(1)} m/s` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Humidity</span>
              <span className="font-medium">
                {plant.weatherData?.humidity ? `${parseFloat(plant.weatherData.humidity).toFixed(0)}%` : 'N/A'}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="w-5 h-5" />
              <span>Performance Metrics</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Performance Ratio</span>
              <span className="font-medium">
                {plant.latestData?.performanceRatio ? `${parseFloat(plant.latestData.performanceRatio).toFixed(1)}%` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Availability</span>
              <span className="font-medium">
                {plant.latestData?.availability ? `${parseFloat(plant.latestData.availability).toFixed(1)}%` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">CO₂ Savings Today</span>
              <span className="font-medium">
                {plant.latestData?.co2Savings ? `${parseFloat(plant.latestData.co2Savings).toFixed(1)} kg` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Capacity Factor</span>
              <span className="font-medium">
                {plant.latestData?.currentPower && plant.capacity 
                  ? `${((parseFloat(plant.latestData.currentPower) / parseFloat(plant.capacity)) * 100).toFixed(1)}%` 
                  : 'N/A'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}