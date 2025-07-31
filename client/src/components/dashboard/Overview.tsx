import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { 
  Zap, 
  TrendingUp, 
  Percent, 
  Leaf,
  ArrowUp,
  ArrowDown,
  Activity,
  AlertTriangle,
  TriangleAlert,
  Thermometer
} from 'lucide-react';
import PowerChart from '@/components/charts/PowerChart';
import IrradianceChart from '@/components/charts/IrradianceChart';

export default function Overview() {
  const { data: summary, isLoading } = useQuery({
    queryKey: ['/api/dashboard/summary'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/dashboard/summary', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 30000, // Refresh every 30 seconds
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
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const kpiCards = [
    {
      title: 'Total Current Power',
      value: `${summary?.totalCurrentPower?.toFixed(1) || '0.0'} kW`,
      change: '+12.3%',
      trend: 'up',
      icon: Zap,
      color: 'blue',
      bgGradient: 'bg-gradient-to-br from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600',
      textColor: 'text-blue-900',
      trendColor: 'text-green-700'
    },
    {
      title: 'Daily Energy',
      value: `${summary?.totalDailyEnergy?.toFixed(0) || '0'} kWh`,
      change: '+5.7%',
      trend: 'up',
      icon: TrendingUp,
      color: 'green',
      bgGradient: 'bg-gradient-to-br from-green-50 to-green-100',
      borderColor: 'border-green-200',
      iconColor: 'text-green-600',
      textColor: 'text-green-900',
      trendColor: 'text-green-700'
    },
    {
      title: 'Avg Performance Ratio',
      value: `${summary?.avgPerformanceRatio?.toFixed(1) || '0.0'}%`,
      change: '-2.1%',
      trend: 'down',
      icon: Percent,
      color: 'orange',
      bgGradient: 'bg-gradient-to-br from-orange-50 to-orange-100',
      borderColor: 'border-orange-200',
      iconColor: 'text-orange-600',
      textColor: 'text-orange-900',
      trendColor: 'text-red-700'
    },
    {
      title: 'CO₂ Savings Today',
      value: `${summary?.totalCo2Savings?.toFixed(2) || '0.00'} tons`,
      change: 'Today',
      trend: 'neutral',
      icon: Leaf,
      color: 'emerald',
      bgGradient: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
      borderColor: 'border-emerald-200',
      iconColor: 'text-emerald-600',
      textColor: 'text-emerald-900',
      trendColor: 'text-emerald-700'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-100 text-volttera-blue';
      case 'green': return 'bg-green-100 text-volttera-green';
      case 'orange': return 'bg-orange-100 text-volttera-orange';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index} className={`relative overflow-hidden ${kpi.bgGradient} ${kpi.borderColor} shadow-lg hover:shadow-xl transition-all duration-300`}>
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                      <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center ${kpi.iconColor} bg-white/80 shadow-sm flex-shrink-0`}>
                        <Icon size={16} className="lg:w-5 lg:h-5" />
                      </div>
                      <p className={`text-xs lg:text-sm font-semibold ${kpi.textColor} truncate`}>{kpi.title}</p>
                    </div>
                    <p className={`text-xl lg:text-3xl font-bold ${kpi.textColor} mb-2 lg:mb-3 truncate`}>{kpi.value}</p>
                    <div className="flex items-center">
                      {kpi.trend === 'up' && (
                        <div className="flex items-center gap-1 px-3 py-1 bg-green-100/80 rounded-full backdrop-blur-sm">
                          <ArrowUp size={14} className="text-green-600" />
                          <span className="text-xs font-medium text-green-600">{kpi.change}</span>
                        </div>
                      )}
                      {kpi.trend === 'down' && (
                        <div className="flex items-center gap-1 px-3 py-1 bg-red-100/80 rounded-full backdrop-blur-sm">
                          <ArrowDown size={14} className="text-red-600" />
                          <span className="text-xs font-medium text-red-600">{kpi.change}</span>
                        </div>
                      )}
                      {kpi.trend === 'neutral' && (
                        <div className="flex items-center gap-1 px-3 py-1 bg-blue-100/80 rounded-full backdrop-blur-sm">
                          <Leaf size={14} className="text-blue-600" />
                          <span className="text-xs font-medium text-blue-600">{kpi.change}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <Card className="solar-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Power Generation Today</CardTitle>
              <div className="flex space-x-2">
                <Button size="sm" variant="default" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>Live</Button>
                <Button size="sm" variant="outline">Day</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <PowerChart />
          </CardContent>
        </Card>
        
        <Card className="solar-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Power vs Irradiance</CardTitle>
              <select className="px-3 py-1 text-sm border border-gray-300 rounded-lg">
                <option>Today</option>
                <option>Yesterday</option>
                <option>Last 7 days</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <IrradianceChart />
          </CardContent>
        </Card>
      </div>

      {/* Plant Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Active Plants */}
        <Card className="solar-card">
          <CardHeader>
            <CardTitle>Active Plants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plants?.filter((plant: any) => plant.status === 'online').map((plant: any) => (
                <div key={plant.id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-gray-900">{plant.name}</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {plant.latestData?.currentPower ? `${parseFloat(plant.latestData.currentPower).toFixed(1)} kW` : 'N/A'}
                  </span>
                </div>
              ))}
              {plants?.filter((plant: any) => plant.status === 'maintenance').map((plant: any) => (
                <div key={plant.id} className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="font-medium text-gray-900">{plant.name}</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {plant.latestData?.currentPower ? `${parseFloat(plant.latestData.currentPower).toFixed(1)} kW` : 'N/A'}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card className="solar-card">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts?.slice(0, 3).map((alert: any) => {
                const getAlertIcon = (type: string) => {
                  switch (type) {
                    case 'critical': return <AlertTriangle className="text-red-500" size={16} />;
                    case 'high': return <TriangleAlert className="text-orange-500" size={16} />;
                    case 'medium': return <TriangleAlert className="text-yellow-500" size={16} />;
                    default: return <Activity className="text-blue-500" size={16} />;
                  }
                };

                const getAlertBg = (type: string) => {
                  switch (type) {
                    case 'critical': return 'bg-red-50';
                    case 'high': return 'bg-orange-50';
                    case 'medium': return 'bg-yellow-50';
                    default: return 'bg-blue-50';
                  }
                };

                return (
                  <div key={alert.id} className={`flex items-start space-x-3 p-3 rounded-lg ${getAlertBg(alert.type)}`}>
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        {new Date(alert.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Weather Summary */}
        <Card className="solar-card">
          <CardHeader>
            <CardTitle>Weather Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plants?.[0]?.weatherData && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Irradiance</span>
                    <span className="font-medium text-gray-900">
                      {parseFloat(plants[0].weatherData.irradiance).toFixed(0)} W/m²
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Wind Speed</span>
                    <span className="font-medium text-gray-900">
                      {parseFloat(plants[0].weatherData.windSpeed).toFixed(1)} km/h
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Module Temp</span>
                    <span className="font-medium text-gray-900">
                      {parseFloat(plants[0].weatherData.moduleTemperature).toFixed(1)}°C
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Ambient Temp</span>
                    <span className="font-medium text-gray-900">
                      {parseFloat(plants[0].weatherData.ambientTemperature).toFixed(1)}°C
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Humidity</span>
                    <span className="font-medium text-gray-900">
                      {parseFloat(plants[0].weatherData.humidity).toFixed(0)}%
                    </span>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
