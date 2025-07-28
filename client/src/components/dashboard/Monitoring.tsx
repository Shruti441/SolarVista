import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { apiRequest } from '@/lib/queryClient';
import { 
  Zap, 
  BarChart3, 
  Clock, 
  DollarSign 
} from 'lucide-react';
import WeeklyChart from '@/components/charts/WeeklyChart';

export default function Monitoring() {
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

  const realtimeMetrics = [
    {
      title: 'Current Power',
      value: `${summary?.totalCurrentPower?.toFixed(1) || '0.0'} kW`,
      subtitle: `${((summary?.totalCurrentPower || 0) / 1050 * 100).toFixed(1)}% of capacity`,
      icon: Zap,
      color: 'volttera-blue'
    },
    {
      title: 'Energy Today',
      value: `${summary?.totalDailyEnergy?.toFixed(0) || '0'} kWh`,
      subtitle: '12.5% above target',
      icon: BarChart3,
      color: 'volttera-green'
    },
    {
      title: 'Availability',
      value: `${summary?.avgPerformanceRatio?.toFixed(1) || '0.0'}%`,
      subtitle: '23h 42m uptime',
      icon: Clock,
      color: 'volttera-orange'
    },
    {
      title: 'Revenue Today',
      value: `₹${((summary?.totalDailyEnergy || 0) * 0.6).toFixed(0)}`,
      subtitle: '₹0.60 per kWh',
      icon: DollarSign,
      color: 'green-600'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'volttera-blue': return 'text-volttera-blue';
      case 'volttera-green': return 'text-volttera-green';
      case 'volttera-orange': return 'text-volttera-orange';
      case 'green-600': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Live Monitoring</h2>
          <p className="text-gray-600">Real-time performance data from connected data loggers</p>
        </div>
        <div className="animate-pulse space-y-6">
          <Card className="h-96 bg-gray-200 rounded-xl"></Card>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="h-32 bg-gray-200 rounded-xl"></Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Live Monitoring</h2>
        <p className="text-gray-600">Real-time performance data from connected data loggers</p>
      </div>

      {/* Weekly Generation Chart */}
      <Card className="solar-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Weekly Generation Analysis</CardTitle>
            <select className="px-3 py-1 text-sm border border-gray-300 rounded-lg">
              <option>This Week</option>
              <option>Last Week</option>
              <option>Last Month</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <WeeklyChart />
        </CardContent>
      </Card>

      {/* Real-time Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {realtimeMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="solar-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900">{metric.title}</h4>
                  <Icon className={getColorClasses(metric.color)} size={20} />
                </div>
                <div className={`text-3xl font-bold mb-2 ${getColorClasses(metric.color)}`}>
                  {metric.value}
                </div>
                <div className="text-sm text-gray-600">{metric.subtitle}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Additional monitoring data can be added here */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="solar-card">
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Peak Power Today</span>
                <span className="font-medium">{summary?.totalCurrentPower?.toFixed(1) || '0.0'} kW</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Energy vs Target</span>
                <span className="font-medium text-green-600">+12.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">System Efficiency</span>
                <span className="font-medium">{summary?.avgPerformanceRatio?.toFixed(1) || '0.0'}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Uptime This Month</span>
                <span className="font-medium">99.2%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="solar-card">
          <CardHeader>
            <CardTitle>Data Logger Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Main Data Logger</span>
                </div>
                <span className="text-xs text-gray-500">Online</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Weather Station</span>
                </div>
                <span className="text-xs text-gray-500">Online</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Backup Logger</span>
                </div>
                <span className="text-xs text-gray-500">Standby</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">GSM Gateway</span>
                </div>
                <span className="text-xs text-gray-500">Connected</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
