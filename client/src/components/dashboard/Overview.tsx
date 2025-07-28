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
      color: 'blue'
    },
    {
      title: 'Daily Energy',
      value: `${summary?.totalDailyEnergy?.toFixed(0) || '0'} kWh`,
      change: '+5.7%',
      trend: 'up',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Avg Performance Ratio',
      value: `${summary?.avgPerformanceRatio?.toFixed(1) || '0.0'}%`,
      change: '-2.1%',
      trend: 'down',
      icon: Percent,
      color: 'orange'
    },
    {
      title: 'CO₂ Savings Today',
      value: `${summary?.totalCo2Savings?.toFixed(2) || '0.00'} tons`,
      change: 'Today',
      trend: 'neutral',
      icon: Leaf,
      color: 'green'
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index} className="solar-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                    <div className="flex items-center mt-2">
                      {kpi.trend === 'up' && (
                        <div className="flex items-center text-volttera-green text-sm">
                          <ArrowUp size={16} className="mr-1" />
                          {kpi.change}
                        </div>
                      )}
                      {kpi.trend === 'down' && (
                        <div className="flex items-center text-red-500 text-sm">
                          <ArrowDown size={16} className="mr-1" />
                          {kpi.change}
                        </div>
                      )}
                      {kpi.trend === 'neutral' && (
                        <div className="flex items-center text-volttera-green text-sm">
                          <Leaf size={16} className="mr-1" />
                          {kpi.change}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(kpi.color)}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
