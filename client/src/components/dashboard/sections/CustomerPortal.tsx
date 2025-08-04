import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { useAuth } from '@/hooks/useAuth';
import { 
  Zap, 
  TrendingUp, 
  Sun,
  Activity,
  MapPin,
  Calendar,
  ArrowRight,
  Thermometer,
  Wind,
  Eye,
  Download,
  AlertTriangle,
  CheckCircle,
  Leaf,
  PieChart,
  BarChart3
} from 'lucide-react';
import { useLocation } from 'wouter';

export default function CustomerPortal() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const { data: summary, isLoading } = useQuery({
    queryKey: ['/api/dashboard/summary'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/dashboard/summary', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 30000,
  });

  const { data: plants } = useQuery({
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

  const { data: alerts } = useQuery({
    queryKey: ['/api/alerts'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/alerts', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 10000,
  });

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 bg-gradient-to-r from-blue-100 to-green-100 rounded-2xl"></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  const mainPlant = plants?.[0]; // Customer's primary plant
  const todaysGeneration = summary?.totalDailyEnergy || 0;
  const currentPower = summary?.totalCurrentPower || 0;
  const efficiency = summary?.avgPerformanceRatio || 0;

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-8 text-white shadow-2xl">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-white/5 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.1),transparent_70%),radial-gradient(circle_at_70%_60%,rgba(255,255,255,0.05),transparent_70%)]"></div>
        </div>
        
        {/* Floating Icons */}
        <Sun className="absolute top-6 right-12 w-12 h-12 text-yellow-300/30 animate-pulse" />
        <Zap className="absolute bottom-8 right-20 w-8 h-8 text-green-300/30 animate-bounce" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">
                Welcome back, {user?.email?.split('@')[0]}! 👋
              </h1>
              <p className="text-blue-100 text-lg">
                Your solar plants are performing excellently today
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Sun className="w-10 h-10 text-yellow-300" />
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-300" />
                </div>
                <div>
                  <p className="text-sm text-blue-100">Today's Generation</p>
                  <p className="text-2xl font-bold">{todaysGeneration.toFixed(0)} kWh</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-yellow-300" />
                </div>
                <div>
                  <p className="text-sm text-blue-100">Live Power</p>
                  <p className="text-2xl font-bold">{currentPower.toFixed(1)} kW</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-400/20 rounded-xl flex items-center justify-center">
                  <Activity className="w-6 h-6 text-orange-300" />
                </div>
                <div>
                  <p className="text-sm text-blue-100">System Efficiency</p>
                  <p className="text-2xl font-bold">{efficiency.toFixed(1)}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 cursor-pointer" 
              onClick={() => setLocation('/dashboard/plants')}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sun className="w-7 h-7 text-white" />
              </div>
              <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">My Solar Plants</h3>
            <p className="text-gray-600 mb-4">View detailed performance and monitor all your installations</p>
            <div className="flex items-center space-x-2">
              <Badge className="bg-blue-100 text-blue-800">
                {plants?.length || 0} Active
              </Badge>
              {plants?.filter((p: any) => p.status === 'online').length === plants?.length && (
                <Badge className="bg-green-100 text-green-800">All Online</Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-green-200 cursor-pointer"
              onClick={() => setLocation('/dashboard/monitoring')}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Live Monitoring</h3>
            <p className="text-gray-600 mb-4">Real-time power generation and performance analytics</p>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-600 font-medium">Live Data</span>
            </div>
          </CardContent>
        </Card>

        <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-200 cursor-pointer"
              onClick={() => setLocation('/dashboard/alerts')}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-7 h-7 text-white" />
              </div>
              <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">System Alerts</h3>
            <p className="text-gray-600 mb-4">Monitor notifications and system health status</p>
            <div className="flex items-center space-x-2">
              <Badge className={alerts?.filter((a: any) => a.type === 'critical').length > 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}>
                {alerts?.filter((a: any) => a.type === 'critical').length || 0} Critical
              </Badge>
              <Badge className="bg-blue-100 text-blue-800">
                {alerts?.length || 0} Total
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Plant Performance Overview */}
      {mainPlant && (
        <Card className="overflow-hidden border-2 border-blue-100">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                  {mainPlant.name} Performance
                </CardTitle>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{mainPlant.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Installed: {new Date(mainPlant.installationDate).getFullYear()}</span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button 
                  size="sm" 
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={() => setLocation('/dashboard/plants')}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{parseFloat(mainPlant.capacity).toFixed(0)} kW</p>
                <p className="text-sm text-gray-600">Total Capacity</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {mainPlant.latestData?.currentPower ? parseFloat(mainPlant.latestData.currentPower).toFixed(1) : '0.0'} kW
                </p>
                <p className="text-sm text-gray-600">Current Output</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <PieChart className="w-8 h-8 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {mainPlant.latestData?.performanceRatio ? parseFloat(mainPlant.latestData.performanceRatio).toFixed(1) : parseFloat(mainPlant.efficiency).toFixed(1)}%
                </p>
                <p className="text-sm text-gray-600">Efficiency</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {summary?.totalCo2Savings?.toFixed(1) || '0.0'} tons
                </p>
                <p className="text-sm text-gray-600">CO₂ Saved Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Conditions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2 border-green-100">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
            <CardTitle className="flex items-center text-green-800">
              <Sun className="w-6 h-6 mr-2" />
              Current Weather Conditions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {mainPlant?.weatherData ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-yellow-50 p-4 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Sun className="w-8 h-8 text-yellow-500" />
                      <div>
                        <p className="text-2xl font-bold text-gray-900">
                          {parseFloat(mainPlant.weatherData.irradiance).toFixed(0)}
                        </p>
                        <p className="text-sm text-gray-600">W/m² Irradiance</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Thermometer className="w-8 h-8 text-blue-500" />
                      <div>
                        <p className="text-2xl font-bold text-gray-900">
                          {parseFloat(mainPlant.weatherData.ambientTemperature).toFixed(0)}°C
                        </p>
                        <p className="text-sm text-gray-600">Temperature</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="text-gray-600">Wind: </span>
                    <span className="font-medium">{parseFloat(mainPlant.weatherData.windSpeed).toFixed(1)} km/h</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Humidity: </span>
                    <span className="font-medium">{parseFloat(mainPlant.weatherData.humidity).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Weather data not available</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-2 border-orange-100">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50">
            <CardTitle className="flex items-center text-orange-800">
              <AlertTriangle className="w-6 h-6 mr-2" />
              Recent System Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              {alerts?.slice(0, 3).map((alert: any) => (
                <div key={alert.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    alert.type === 'critical' ? 'bg-red-100' : 
                    alert.type === 'high' ? 'bg-orange-100' : 'bg-blue-100'
                  }`}>
                    {alert.type === 'critical' ? (
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{alert.title}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(alert.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              )) || (
                <div className="text-center py-8">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <p className="text-gray-500">All systems running smoothly!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}