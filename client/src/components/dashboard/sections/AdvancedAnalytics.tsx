import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Zap, 
  Sun, 
  Wind,
  Gauge,
  Target,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Download
} from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function AdvancedAnalytics() {
  const { data: analyticsData, isLoading } = useQuery({
    queryKey: ['/api/analytics/comprehensive'],
    queryFn: async () => {
      // Generate comprehensive analytics data
      const now = new Date();
      const hourlyData = [];
      const weeklyData = [];
      const monthlyData = [];
      
      // Hourly data for last 24 hours
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 3600000);
        const hour = time.getHours();
        const solarIntensity = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
        
        hourlyData.push({
          time: time.toLocaleTimeString('en-US', { hour: '2-digit' }),
          power: solarIntensity * 850 + Math.random() * 100,
          efficiency: 85 + solarIntensity * 10 + Math.random() * 5,
          temperature: 25 + solarIntensity * 15 + Math.random() * 5,
          irradiance: solarIntensity * 900 + Math.random() * 100,
          pr: 0.75 + solarIntensity * 0.15 + Math.random() * 0.05,
          yield: solarIntensity * 4.2 + Math.random() * 0.5
        });
      }
      
      // Weekly data for last 7 days
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      for (let i = 6; i >= 0; i--) {
        const baseProduction = 15 + Math.random() * 10;
        weeklyData.push({
          day: days[6 - i],
          production: baseProduction,
          target: 20,
          efficiency: 85 + Math.random() * 10,
          revenue: baseProduction * 0.12,
          co2Saved: baseProduction * 0.85
        });
      }
      
      // Monthly data for last 12 months
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      for (let i = 11; i >= 0; i--) {
        const seasonal = Math.sin((12 - i) / 12 * 2 * Math.PI) * 0.3 + 0.7;
        const baseProduction = seasonal * 400 + Math.random() * 100;
        monthlyData.push({
          month: months[11 - i],
          production: baseProduction,
          target: 450,
          efficiency: 80 + seasonal * 15,
          revenue: baseProduction * 0.12,
          maintenance: Math.random() * 50
        });
      }

      // Performance metrics
      const performanceData = [
        { name: 'Inverter 1', value: 95, status: 'optimal' },
        { name: 'Inverter 2', value: 88, status: 'good' },
        { name: 'Inverter 3', value: 92, status: 'optimal' },
        { name: 'Inverter 4', value: 78, status: 'warning' },
        { name: 'String 1-10', value: 96, status: 'optimal' },
        { name: 'String 11-20', value: 85, status: 'good' }
      ];

      // Energy distribution
      const energyDistribution = [
        { name: 'Grid Export', value: 65, amount: 1250 },
        { name: 'Self Consumption', value: 30, amount: 580 },
        { name: 'Battery Storage', value: 5, amount: 95 }
      ];

      // Alerts and anomalies
      const alerts = [
        { id: 1, type: 'warning', message: 'Inverter 4 efficiency below threshold', timestamp: new Date(now.getTime() - 3600000) },
        { id: 2, type: 'info', message: 'Scheduled maintenance due next week', timestamp: new Date(now.getTime() - 7200000) },
        { id: 3, type: 'success', message: 'Monthly production target achieved', timestamp: new Date(now.getTime() - 10800000) }
      ];

      return {
        hourlyData,
        weeklyData,
        monthlyData,
        performanceData,
        energyDistribution,
        alerts,
        kpis: {
          totalProduction: 1925.4,
          targetProduction: 2100,
          averageEfficiency: 89.2,
          peakPower: 987.5,
          capacity: 1200,
          performanceRatio: 0.87,
          availabilty: 99.2,
          co2Avoided: 1847.3,
          revenue: 231.05
        },
        forecast: {
          next7Days: 142.5,
          nextMonth: 580.2,
          confidence: 89
        }
      };
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-4">
          {[...Array(8)].map((_, i) => (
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

  const { kpis, hourlyData, weeklyData, monthlyData, performanceData, energyDistribution, alerts, forecast } = analyticsData;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Advanced Analytics</h2>
          <p className="text-muted-foreground">Comprehensive performance insights and forecasting</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Report
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-900">Total Production</CardTitle>
            <div className="w-8 h-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
              <Zap className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{kpis.totalProduction.toLocaleString()} MWh</div>
            <div className="flex items-center mt-2">
              <Progress value={(kpis.totalProduction / kpis.targetProduction) * 100} className="flex-1 h-2 bg-blue-200" />
              <span className="text-xs text-blue-700 ml-2 font-semibold">
                {((kpis.totalProduction / kpis.targetProduction) * 100).toFixed(1)}%
              </span>
            </div>
            <p className="text-xs text-blue-600 mt-1 font-medium">Target: {kpis.targetProduction} MWh</p>
          </CardContent>
          <div className="absolute top-2 right-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
        </Card>

        <Card className="relative overflow-hidden bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-900">Performance Ratio</CardTitle>
            <div className="w-8 h-8 rounded-lg bg-green-600/10 flex items-center justify-center">
              <Target className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{(kpis.performanceRatio * 100).toFixed(1)}%</div>
            <div className="flex items-center mt-2">
              {kpis.performanceRatio >= 0.85 ? (
                <div className="flex items-center gap-1 px-2 py-1 bg-green-100/80 rounded-full">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-700 font-medium">Excellent</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 px-2 py-1 bg-orange-100/80 rounded-full">
                  <TrendingDown className="w-3 h-3 text-orange-600" />
                  <span className="text-xs text-orange-700 font-medium">Needs Attention</span>
                </div>
              )}
            </div>
            <p className="text-xs text-green-600 mt-1 font-medium">Industry avg: 85%</p>
          </CardContent>
          <div className="absolute top-2 right-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-900">CO₂ Avoided</CardTitle>
            <Sun className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-900">{kpis.co2Avoided.toLocaleString()} kg</div>
            <div className="flex items-center mt-2">
              <CheckCircle className="w-4 h-4 text-green-600 mr-1" />
              <span className="text-xs text-yellow-700">Environmental Impact</span>
            </div>
            <p className="text-xs text-yellow-600 mt-1">Equiv. to {Math.round(kpis.co2Avoided / 2.3)} trees</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-900">Revenue</CardTitle>
            <Activity className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">₹{kpis.revenue.toLocaleString()}k</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              <span className="text-xs text-purple-700">+12.5% vs last month</span>
            </div>
            <p className="text-xs text-purple-600 mt-1">Rate: ₹{(kpis.revenue / kpis.totalProduction).toFixed(2)}/MWh</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="performance" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-md">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="forecast">Forecast</TabsTrigger>
          <TabsTrigger value="energy">Energy Flow</TabsTrigger>
          <TabsTrigger value="maintenance">Health</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>24-Hour Power Generation</CardTitle>
                <CardDescription>Real-time power output trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="power" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Weekly Production vs Target</CardTitle>
                <CardDescription>Daily energy production comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="production" fill="#8884d8" />
                    <Bar dataKey="target" fill="#82ca9d" fillOpacity={0.6} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>System Component Performance</CardTitle>
              <CardDescription>Individual component efficiency ratings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {performanceData.map((component, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{component.name}</span>
                      <Badge 
                        variant={component.status === 'optimal' ? 'default' : component.status === 'warning' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {component.status}
                      </Badge>
                    </div>
                    <Progress value={component.value} className="h-2" />
                    <div className="text-xs text-muted-foreground">{component.value}% efficiency</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecast" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Production Forecast</CardTitle>
                <CardDescription>Predicted energy generation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Next 7 Days</span>
                    <span className="font-semibold">{forecast.next7Days} MWh</span>
                  </div>
                  <Progress value={75} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Next Month</span>
                    <span className="font-semibold">{forecast.nextMonth} MWh</span>
                  </div>
                  <Progress value={85} />
                </div>
                <div className="flex items-center space-x-2 text-sm text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  <span>{forecast.confidence}% confidence level</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>12-Month Trend</CardTitle>
                <CardDescription>Historical and projected performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="production" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="target" stroke="#82ca9d" strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="energy" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Energy Distribution</CardTitle>
                <CardDescription>Current energy allocation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={energyDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {energyDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {energyDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="text-sm font-semibold">{item.amount} kWh</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Alerts</CardTitle>
                <CardDescription>Recent notifications and status updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                      {alert.type === 'warning' && <AlertTriangle className="w-4 h-4 text-orange-500 mt-1" />}
                      {alert.type === 'success' && <CheckCircle className="w-4 h-4 text-green-500 mt-1" />}
                      {alert.type === 'info' && <Activity className="w-4 h-4 text-blue-500 mt-1" />}
                      <div className="flex-1">
                        <p className="text-sm font-medium">{alert.message}</p>
                        <p className="text-xs text-muted-foreground">
                          {alert.timestamp.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Overall system status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Availability</span>
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    {kpis.availabilty}%
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Efficiency</span>
                  <Badge variant="default" className="bg-blue-100 text-blue-800">
                    {kpis.averageEfficiency}%
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Capacity Factor</span>
                  <Badge variant="default" className="bg-purple-100 text-purple-800">
                    {((kpis.peakPower / kpis.capacity) * 100).toFixed(1)}%
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Maintenance Schedule</CardTitle>
                <CardDescription>Upcoming maintenance tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Panel Cleaning</span>
                  <Badge variant="outline">Due in 3 days</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Inverter Check</span>
                  <Badge variant="outline">Due in 1 week</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Cable Inspection</span>
                  <Badge variant="outline">Due in 2 weeks</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Component Health</CardTitle>
                <CardDescription>Individual component status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Inverters</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs">Optimal</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>DC Combiner</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs">Good</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Monitoring</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-xs">Warning</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}