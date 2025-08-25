import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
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
  Thermometer,
  Sparkles
} from 'lucide-react';
import PowerChart from '@/components/charts/PowerChart';
import IrradianceChart from '@/components/charts/IrradianceChart';

// Animated counter component
function AnimatedCounter({ value, suffix = '', duration = 2000 }: { value: number | string, suffix?: string, duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = typeof value === 'string' ? parseFloat(value) || 0 : value;

  useEffect(() => {
    if (numericValue === 0) {
      setDisplayValue(0);
      return;
    }

    const increment = numericValue / (duration / 16); // 60 FPS
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [numericValue, duration]);

  return (
    <span>
      {typeof value === 'string' && value.includes('.') 
        ? displayValue.toFixed(1) 
        : Math.round(displayValue)
      }{suffix}
    </span>
  );
}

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
            <Card key={index} className={`group relative overflow-hidden ${kpi.bgGradient} ${kpi.borderColor} shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02] backdrop-blur-sm border-opacity-50`}>
              <CardContent className="p-4 lg:p-6 relative">
                {/* Floating particles effect */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-0"></div>
                  <div className="absolute top-4 right-8 w-0.5 h-0.5 bg-white/20 rounded-full animate-ping delay-1000"></div>
                  <div className="absolute top-8 right-4 w-0.5 h-0.5 bg-white/25 rounded-full animate-ping delay-2000"></div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                      <div className={`w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center ${kpi.iconColor} bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40`}>
                        <Icon size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                      </div>
                      <div className="flex-1">
                        <p className={`text-xs lg:text-sm font-semibold ${kpi.textColor} truncate opacity-90`}>{kpi.title}</p>
                        <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                      </div>
                    </div>
                    <p className={`text-xl lg:text-3xl font-bold ${kpi.textColor} mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300`}>
                      {kpi.title.includes('Power') || kpi.title.includes('Energy') || kpi.title.includes('Ratio') ? (
                        <>
                          <AnimatedCounter value={parseFloat(kpi.value)} />
                          {kpi.value.match(/[a-zA-Z%°]+/)?.[0] || ''}
                        </>
                      ) : (
                        kpi.value
                      )}
                    </p>
                    <div className="flex items-center">
                      {kpi.trend === 'up' && (
                        <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-green-100/90 to-green-50/90 rounded-full backdrop-blur-sm border border-green-200/50 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                          <ArrowUp size={14} className="text-green-600 animate-bounce" />
                          <span className="text-xs font-semibold text-green-700">{kpi.change}</span>
                          <Sparkles size={12} className="text-green-500 opacity-70" />
                        </div>
                      )}
                      {kpi.trend === 'down' && (
                        <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-red-100/90 to-red-50/90 rounded-full backdrop-blur-sm border border-red-200/50 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                          <ArrowDown size={14} className="text-red-600 animate-bounce" />
                          <span className="text-xs font-semibold text-red-700">{kpi.change}</span>
                        </div>
                      )}
                      {kpi.trend === 'neutral' && (
                        <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-emerald-100/90 to-emerald-50/90 rounded-full backdrop-blur-sm border border-emerald-200/50 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                          <Leaf size={14} className="text-emerald-600 group-hover:rotate-12 transition-transform duration-300" />
                          <span className="text-xs font-semibold text-emerald-700">{kpi.change}</span>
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
        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Power Generation Today</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Real-time monitoring</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button size="sm" className="btn-modern text-xs px-4 py-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                  Live
                </Button>
                <Button size="sm" variant="outline" className="text-xs px-4 py-2 hover:bg-blue-50 transition-colors">Day</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-green-400 to-blue-400 rounded-full opacity-60 animate-pulse"></div>
              <PowerChart />
            </div>
          </CardContent>
        </Card>
        
        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
                  <Thermometer className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Power vs Irradiance</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Performance correlation</p>
                </div>
              </div>
              <select className="px-4 py-2 text-sm border border-gray-200 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option>Today</option>
                <option>Yesterday</option>
                <option>Last 7 days</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-400 rounded-full opacity-60 animate-pulse"></div>
              <IrradianceChart />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Plant Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Active Plants */}
        <Card className="glass-card animate-float" style={{ animationDelay: '0s' }}>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-md">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <CardTitle className="bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">Active Plants</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {plants?.filter((plant: any) => plant.status === 'online').map((plant: any, index: number) => (
                <div key={plant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50 hover:shadow-md transition-all duration-300 hover:scale-[1.02] group">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full animate-pulse shadow-sm"></div>
                    <span className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">{plant.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-600">
                      {plant.latestData?.currentPower ? `${parseFloat(plant.latestData.currentPower).toFixed(1)} kW` : 'N/A'}
                    </span>
                    <TrendingUp className="w-4 h-4 text-green-600 opacity-70" />
                  </div>
                </div>
              ))}
              {plants?.filter((plant: any) => plant.status === 'maintenance').map((plant: any, index: number) => (
                <div key={plant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200/50 hover:shadow-md transition-all duration-300 hover:scale-[1.02] group">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full animate-pulse shadow-sm"></div>
                    <span className="font-semibold text-gray-900 group-hover:text-orange-700 transition-colors">{plant.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-600">
                      {plant.latestData?.currentPower ? `${parseFloat(plant.latestData.currentPower).toFixed(1)} kW` : 'N/A'}
                    </span>
                    <AlertTriangle className="w-4 h-4 text-orange-600 opacity-70" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card className="glass-card animate-float" style={{ animationDelay: '0.5s' }}>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-md">
                <AlertTriangle className="w-4 h-4 text-white" />
              </div>
              <CardTitle className="bg-gradient-to-r from-red-700 to-orange-700 bg-clip-text text-transparent">Recent Alerts</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts?.slice(0, 3).map((alert: any, index: number) => {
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
                    case 'critical': return 'bg-gradient-to-r from-red-50 to-pink-50 border-red-200/50';
                    case 'high': return 'bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200/50';
                    case 'medium': return 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200/50';
                    default: return 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200/50';
                  }
                };

                return (
                  <div key={alert.id} className={`flex items-start space-x-3 p-4 rounded-xl border hover:shadow-md transition-all duration-300 hover:scale-[1.02] group ${getAlertBg(alert.type)}`}>
                    <div className="mt-0.5 group-hover:scale-110 transition-transform duration-300">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-gray-800 transition-colors">{alert.title}</p>
                      <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                        <Activity className="w-3 h-3 opacity-50" />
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
        <Card className="glass-card animate-float" style={{ animationDelay: '1s' }}>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-md">
                <Thermometer className="w-4 h-4 text-white" />
              </div>
              <CardTitle className="bg-gradient-to-r from-sky-700 to-blue-700 bg-clip-text text-transparent">Weather Summary</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plants?.[0]?.weatherData && (
                <>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200/50 hover:shadow-sm transition-all duration-300 group">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Irradiance</span>
                    </div>
                    <span className="font-bold text-gray-900 group-hover:text-orange-700 transition-colors">
                      {parseFloat(plants[0].weatherData.irradiance).toFixed(0)} W/m²
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl border border-cyan-200/50 hover:shadow-sm transition-all duration-300 group">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                        <Activity className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Wind Speed</span>
                    </div>
                    <span className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                      {parseFloat(plants[0].weatherData.windSpeed).toFixed(1)} km/h
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200/50 hover:shadow-sm transition-all duration-300 group">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                        <Thermometer className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Module Temp</span>
                    </div>
                    <span className="font-bold text-gray-900 group-hover:text-red-700 transition-colors">
                      {parseFloat(plants[0].weatherData.moduleTemperature).toFixed(1)}°C
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50 hover:shadow-sm transition-all duration-300 group">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                        <Leaf className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Ambient Temp</span>
                    </div>
                    <span className="font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                      {parseFloat(plants[0].weatherData.ambientTemperature).toFixed(1)}°C
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200/50 hover:shadow-sm transition-all duration-300 group">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Activity className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Humidity</span>
                    </div>
                    <span className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors">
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
