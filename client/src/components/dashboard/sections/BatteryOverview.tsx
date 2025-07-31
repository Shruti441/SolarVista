import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { apiRequest } from '@/lib/queryClient';
import { 
  Battery,
  Zap,
  TrendingUp,
  TrendingDown,
  Thermometer,
  Activity,
  Clock,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Power,
  Gauge
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

interface BatterySystem {
  id: string;
  name: string;
  capacity: number; // kWh
  currentCharge: number; // %
  powerOutput: number; // kW
  status: 'charging' | 'discharging' | 'idle' | 'maintenance';
  temperature: number; // °C
  voltage: number; // V
  current: number; // A
  cycleCount: number;
  health: number; // %
  efficiency: number; // %
  estimatedLife: number; // years
}

interface BatteryMetrics {
  totalCapacity: number;
  totalStored: number;
  avgSOC: number;
  totalPowerFlow: number;
  dailyThroughput: number;
  efficiency: number;
  activeSystems: number;
  totalSystems: number;
}

export default function BatteryOverview() {
  const [selectedBattery, setSelectedBattery] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h');

  // Fetch battery data
  const { data: batteryData, isLoading, refetch } = useQuery({
    queryKey: ['/api/energy-storage/overview', timeRange],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', `/api/energy-storage/overview?timeRange=${timeRange}`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Generate realistic battery data
  const generateBatteryData = () => {
    const batteries: BatterySystem[] = [
      {
        id: 'bess-001',
        name: 'Main Battery Bank A',
        capacity: 500,
        currentCharge: 78,
        powerOutput: 125.5,
        status: 'discharging',
        temperature: 24.5,
        voltage: 800.2,
        current: 156.8,
        cycleCount: 1247,
        health: 94.2,
        efficiency: 96.8,
        estimatedLife: 12.5
      },
      {
        id: 'bess-002',
        name: 'Battery Bank B',
        capacity: 350,
        currentCharge: 45,
        powerOutput: -87.2,
        status: 'charging',
        temperature: 23.8,
        voltage: 802.5,
        current: -108.7,
        cycleCount: 891,
        health: 97.1,
        efficiency: 97.2,
        estimatedLife: 14.2
      },
      {
        id: 'bess-003',
        name: 'Backup Battery System',
        capacity: 200,
        currentCharge: 92,
        powerOutput: 0,
        status: 'idle',
        temperature: 22.1,
        voltage: 799.8,
        current: 0,
        cycleCount: 456,
        health: 98.5,
        efficiency: 98.1,
        estimatedLife: 16.8
      }
    ];

    const metrics: BatteryMetrics = {
      totalCapacity: 1050,
      totalStored: 687.5,
      avgSOC: 71.7,
      totalPowerFlow: 38.3,
      dailyThroughput: 2347.8,
      efficiency: 97.1,
      activeSystems: 2,
      totalSystems: 3
    };

    // Generate hourly data for charts
    const hourlyData = [];
    for (let i = 23; i >= 0; i--) {
      const time = new Date(Date.now() - i * 3600000);
      const hour = time.getHours();
      
      // Simulate charging during day (solar), discharging at night
      const solarActive = hour >= 6 && hour <= 18;
      const peakDemand = hour >= 18 && hour <= 22;
      
      let powerFlow = 0;
      let soc = 65 + Math.sin((hour - 6) / 12 * Math.PI) * 20;
      
      if (solarActive && hour < 16) {
        powerFlow = Math.random() * 80 + 40; // Charging
      } else if (peakDemand) {
        powerFlow = -(Math.random() * 120 + 80); // Heavy discharging
      } else if (hour > 22 || hour < 6) {
        powerFlow = -(Math.random() * 40 + 20); // Light discharging
      }
      
      hourlyData.push({
        time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        powerFlow: Math.round(powerFlow * 10) / 10,
        soc: Math.max(20, Math.min(95, Math.round(soc * 10) / 10)),
        efficiency: Math.round((96 + Math.random() * 2) * 10) / 10,
        temperature: Math.round((22 + Math.random() * 4) * 10) / 10
      });
    }

    return { batteries, metrics, hourlyData };
  };

  const data = batteryData || generateBatteryData();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold gradient-text-green mb-2">Battery Overview</h2>
          <p className="text-green-600/80">Comprehensive energy storage system monitoring</p>
        </div>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="gradient-card-green h-32"></Card>
            ))}
          </div>
          <Card className="gradient-card-blue h-96"></Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold gradient-text-green mb-2">Battery Overview</h2>
          <p className="text-green-600/80">Comprehensive energy storage system monitoring</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="badge-success flex items-center gap-1">
            <Battery size={12} />
            {data.metrics.activeSystems}/{data.metrics.totalSystems} Active
          </Badge>
          <Button onClick={() => refetch()} variant="outline" size="sm" className="hover:bg-green-50">
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="gradient-card-green">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-green-700 flex items-center gap-2">
              <Battery size={16} />
              Total Capacity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{data.metrics.totalCapacity} kWh</div>
            <p className="text-xs text-green-600 mt-1">Available: {data.metrics.totalStored.toFixed(1)} kWh</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-blue">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-blue-700 flex items-center gap-2">
              <Gauge size={16} />
              Average SOC
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{data.metrics.avgSOC.toFixed(1)}%</div>
            <Progress value={data.metrics.avgSOC} className="progress-blue mt-2" />
          </CardContent>
        </Card>

        <Card className="gradient-card-orange">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-orange-700 flex items-center gap-2">
              <Power size={16} />
              Power Flow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">
              {data.metrics.totalPowerFlow > 0 ? '+' : ''}{data.metrics.totalPowerFlow.toFixed(1)} kW
            </div>
            <p className="text-xs text-orange-600 mt-1">
              {data.metrics.totalPowerFlow > 0 ? 'Charging' : 'Discharging'}
            </p>
          </CardContent>
        </Card>

        <Card className="gradient-card-purple">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-purple-700 flex items-center gap-2">
              <TrendingUp size={16} />
              Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{data.metrics.efficiency.toFixed(1)}%</div>
            <p className="text-xs text-purple-600 mt-1">Daily: {data.metrics.dailyThroughput.toFixed(1)} kWh</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="systems" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="systems">Battery Systems</TabsTrigger>
          <TabsTrigger value="performance">Performance Charts</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="systems" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {data.batteries.map((battery: BatterySystem) => (
              <Card 
                key={battery.id} 
                className={`cursor-pointer transition-all duration-300 ${
                  selectedBattery === battery.id 
                    ? 'gradient-card-orange border-orange-300 shadow-lg' 
                    : 'gradient-card-green hover:shadow-md'
                }`}
                onClick={() => setSelectedBattery(battery.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className={`text-lg ${
                      selectedBattery === battery.id ? 'text-orange-900' : 'text-green-900'
                    }`}>
                      {battery.name}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge 
                        className={
                          battery.status === 'charging' ? 'bg-blue-100 text-blue-800' :
                          battery.status === 'discharging' ? 'bg-orange-100 text-orange-800' :
                          battery.status === 'idle' ? 'badge-success' :
                          'bg-gray-100 text-gray-800'
                        }
                      >
                        {battery.status.toUpperCase()}
                      </Badge>
                      {battery.status === 'charging' && <Zap size={16} className="text-blue-500" />}
                      {battery.status === 'discharging' && <TrendingDown size={16} className="text-orange-500" />}
                      {battery.status === 'idle' && <CheckCircle size={16} className="text-green-500" />}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${
                      selectedBattery === battery.id ? 'text-orange-700' : 'text-green-700'
                    }`}>State of Charge</span>
                    <span className={`font-bold ${
                      selectedBattery === battery.id ? 'text-orange-900' : 'text-green-900'
                    }`}>{battery.currentCharge}%</span>
                  </div>
                  <Progress 
                    value={battery.currentCharge} 
                    className={`w-full ${
                      battery.currentCharge >= 80 ? 'progress-green' :
                      battery.currentCharge >= 50 ? 'progress-blue' :
                      battery.currentCharge >= 20 ? 'progress-yellow' :
                      'progress-red'
                    }`} 
                  />
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-orange-600' : 'text-green-600'
                      }`}>Capacity:</span>
                      <span className={`font-semibold ml-1 ${
                        selectedBattery === battery.id ? 'text-orange-900' : 'text-green-900'
                      }`}>{battery.capacity} kWh</span>
                    </div>
                    <div>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-orange-600' : 'text-green-600'
                      }`}>Power:</span>
                      <span className={`font-semibold ml-1 ${
                        selectedBattery === battery.id ? 'text-orange-900' : 'text-green-900'
                      }`}>
                        {battery.powerOutput > 0 ? '+' : ''}{battery.powerOutput.toFixed(1)} kW
                      </span>
                    </div>
                    <div>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-orange-600' : 'text-green-600'
                      }`}>Health:</span>
                      <span className={`font-semibold ml-1 ${
                        selectedBattery === battery.id ? 'text-orange-900' : 'text-green-900'
                      }`}>{battery.health}%</span>
                    </div>
                    <div>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-orange-600' : 'text-green-600'
                      }`}>Temperature:</span>
                      <span className={`font-semibold ml-1 ${
                        selectedBattery === battery.id ? 'text-orange-900' : 'text-green-900'
                      }`}>{battery.temperature}°C</span>
                    </div>
                  </div>
                  
                  <div className="pt-2 border-t border-opacity-20 border-gray-300">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`${
                        selectedBattery === battery.id ? 'text-orange-600' : 'text-green-600'
                      }`}>Cycles: {battery.cycleCount.toLocaleString()}</span>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-orange-600' : 'text-green-600'
                      }`}>Est. Life: {battery.estimatedLife}y</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card-blue">
              <CardHeader>
                <CardTitle className="text-blue-900">Power Flow (24h)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={data.hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="powerFlow" 
                      stroke="#3b82f6" 
                      fill="#dbeafe" 
                      fillOpacity={0.6} 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card-green">
              <CardHeader>
                <CardTitle className="text-green-900">State of Charge Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="soc" 
                      stroke="#22c55e" 
                      strokeWidth={2}
                      dot={{ fill: '#22c55e', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="gradient-card-purple">
              <CardHeader>
                <CardTitle className="text-purple-900">System Efficiency</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis domain={[90, 100]} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="efficiency" 
                      stroke="#8b5cf6" 
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card-orange">
              <CardHeader>
                <CardTitle className="text-orange-900">Temperature Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={data.hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="temperature" 
                      stroke="#f97316" 
                      fill="#fed7aa" 
                      fillOpacity={0.6} 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}