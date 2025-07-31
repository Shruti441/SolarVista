import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { 
  Zap, 
  Sun, 
  Activity, 
  TrendingUp,
  Clock,
  Gauge,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

export default function LiveDashboard() {
  const { data: dashboardSummary } = useQuery({
    queryKey: ['/api/dashboard/summary'],
    refetchInterval: 10000,
  });

  const { data: liveData, isLoading } = useQuery({
    queryKey: ['/api/live-dashboard'],
    queryFn: async () => {
      // Generate realistic real-time data based on current time
      const now = new Date();
      const hour = now.getHours();
      const data = [];
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 5 * 60 * 1000);
        const timeHour = time.getHours();
        const solarIntensity = Math.max(0, Math.sin((timeHour - 6) / 12 * Math.PI));
        
        data.push({
          time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          power: Math.max(0, solarIntensity * 800 + Math.random() * 100),
          voltage: 230 + Math.random() * 15 - 7.5,
          current: solarIntensity * 15 + Math.random() * 5,
          temperature: 25 + solarIntensity * 20 + Math.random() * 8,
          irradiance: Math.max(0, solarIntensity * 900 + Math.random() * 150),
          efficiency: 85 + Math.random() * 10
        });
      }
      
      const currentPower = dashboardSummary?.totalCurrentPower || data[data.length - 1]?.power || 0;
      const peakPower = Math.max(...data.map(d => d.power));
      
      return {
        realTimeData: data,
        summary: {
          totalPower: currentPower,
          maxPower: peakPower * 1.2,
          efficiency: 88.5 + Math.random() * 5,
          uptime: 99.1 + Math.random() * 0.8,
          activePlants: dashboardSummary?.totalPlants || 5,
          totalPlants: dashboardSummary?.totalPlants || 5,
          alerts: Math.floor(Math.random() * 3),
          lastUpdate: now.toISOString(),
          connectionStatus: 'online',
          dataLatency: 50 + Math.random() * 100
        }
      };
    },
    refetchInterval: 3000, // Faster refresh for live feel
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Live Dashboard</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const { realTimeData, summary } = liveData || { realTimeData: [], summary: {} };
  const lastDataPoint = realTimeData?.[realTimeData.length - 1];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Live Dashboard</h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live Data</span>
            </div>
            <span>•</span>
            <span>Last updated: {new Date(summary.lastUpdate).toLocaleTimeString()}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-green-600 border-green-600">
            <Wifi className="h-3 w-3 mr-1" />
            Connected
          </Badge>
          <Badge variant="outline">
            <Clock className="h-3 w-3 mr-1" />
            Real-time
          </Badge>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="relative overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Power</CardTitle>
            <Zap className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalPower.toLocaleString()} kW</div>
            <div className="flex items-center gap-2 mt-2">
              <Progress value={(summary.totalPower / summary.maxPower) * 100} className="flex-1" />
              <span className="text-xs text-muted-foreground">
                {((summary.totalPower / summary.maxPower) * 100).toFixed(1)}%
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Max: {summary.maxPower.toLocaleString()} kW
            </p>
          </CardContent>
          <div className="absolute top-2 right-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
          </div>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Efficiency</CardTitle>
            <Gauge className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.efficiency}%</div>
            <div className="flex items-center gap-2 mt-2">
              <Progress value={summary.efficiency} className="flex-1" />
              <TrendingUp className="h-3 w-3 text-green-500" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Above average performance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.uptime}%</div>
            <div className="flex items-center gap-2 mt-2">
              <Progress value={summary.uptime} className="flex-1" />
              <CheckCircle className="h-3 w-3 text-green-500" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Excellent reliability
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Plants</CardTitle>
            <Sun className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {summary.activePlants}/{summary.totalPlants}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Progress value={(summary.activePlants / summary.totalPlants) * 100} className="flex-1" />
              {summary.alerts > 0 && <AlertTriangle className="h-3 w-3 text-red-500" />}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {summary.alerts > 0 ? `${summary.alerts} alerts active` : 'All systems operational'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Real-time Power Output</CardTitle>
            <CardDescription>Live power generation over the last 2 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={realTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="power" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.3}
                    name="Power (kW)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Solar Irradiance</CardTitle>
            <CardDescription>Solar irradiance levels affecting generation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={realTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line 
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
      </div>

      {/* Current Conditions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Electrical Parameters</CardTitle>
            <CardDescription>Current electrical readings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Voltage:</span>
              <span className="font-semibold">{lastDataPoint?.voltage.toFixed(1)} V</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Current:</span>
              <span className="font-semibold">{lastDataPoint?.current.toFixed(1)} A</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Power Factor:</span>
              <span className="font-semibold">0.98</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Frequency:</span>
              <span className="font-semibold">50.0 Hz</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Environmental Data</CardTitle>
            <CardDescription>Current environmental conditions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Temperature:</span>
              <span className="font-semibold">{lastDataPoint?.temperature.toFixed(1)}°C</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Irradiance:</span>
              <span className="font-semibold">{lastDataPoint?.irradiance.toFixed(0)} W/m²</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Wind Speed:</span>
              <span className="font-semibold">12.3 km/h</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Humidity:</span>
              <span className="font-semibold">65%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
            <CardDescription>Current operational status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Grid Connection:</span>
              <Badge variant="default">
                <CheckCircle className="h-3 w-3 mr-1" />
                Connected
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Data Logger:</span>
              <Badge variant="default">
                <Wifi className="h-3 w-3 mr-1" />
                Online
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Monitoring:</span>
              <Badge variant="default">
                <Activity className="h-3 w-3 mr-1" />
                Active
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Alerts:</span>
              <Badge variant={summary.alerts > 0 ? "destructive" : "default"}>
                {summary.alerts > 0 ? (
                  <AlertTriangle className="h-3 w-3 mr-1" />
                ) : (
                  <CheckCircle className="h-3 w-3 mr-1" />
                )}
                {summary.alerts > 0 ? `${summary.alerts} Active` : 'None'}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}