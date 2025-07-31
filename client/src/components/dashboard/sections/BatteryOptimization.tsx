import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { apiRequest } from '@/lib/queryClient';
import { 
  Settings,
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  Clock,
  DollarSign,
  Activity,
  Brain,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Battery,
  BarChart3
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

interface OptimizationStrategy {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  priority: 'high' | 'medium' | 'low';
  estimatedSavings: number; // Annual ₹
  impact: string;
  parameters: {
    [key: string]: number | boolean | string;
  };
}

interface OptimizationMetrics {
  currentSavings: number;
  potentialSavings: number;
  efficiency: number;
  costReduction: number;
  peakShaving: number;
  loadShifting: number;
  gridIndependence: number;
}

export default function BatteryOptimization() {
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [autoOptimization, setAutoOptimization] = useState(true);

  // Fetch optimization data
  const { data: optimizationData, isLoading, refetch } = useQuery({
    queryKey: ['/api/energy-storage/optimization'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/energy-storage/optimization', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 60000, // Refresh every minute
  });

  // Generate realistic optimization data
  const generateOptimizationData = () => {
    const strategies: OptimizationStrategy[] = [
      {
        id: 'peak-shaving',
        name: 'Peak Demand Shaving',
        description: 'Reduce peak electricity costs by discharging batteries during high-demand periods',
        enabled: true,
        priority: 'high',
        estimatedSavings: 245000,
        impact: 'Reduces peak demand charges by 25-35%',
        parameters: {
          triggerThreshold: 75, // % of peak demand
          minSOC: 20, // % minimum state of charge
          duration: 4, // hours
          aggressiveness: 85 // % how aggressive the strategy is
        }
      },
      {
        id: 'load-shifting',
        name: 'Time-of-Use Load Shifting',
        description: 'Charge during low-cost periods and discharge during high-cost periods',
        enabled: true,
        priority: 'high',
        estimatedSavings: 180000,
        impact: 'Optimizes energy costs based on time-of-use rates',
        parameters: {
          chargeWindow: '10:00-14:00',
          dischargeWindow: '18:00-22:00',
          targetSOC: 90,
          rateThreshold: 8.5 // ₹/kWh threshold
        }
      },
      {
        id: 'solar-smoothing',
        name: 'Solar Output Smoothing',
        description: 'Smooth solar power output to reduce grid fluctuations and improve power quality',
        enabled: false,
        priority: 'medium',
        estimatedSavings: 95000,
        impact: 'Improves grid stability and reduces curtailment',
        parameters: {
          smoothingFactor: 0.15,
          responseTime: 2, // seconds
          maxChargePower: 200, // kW
          maxDischargePower: 150 // kW
        }
      },
      {
        id: 'frequency-regulation',
        name: 'Grid Frequency Regulation',
        description: 'Provide frequency regulation services to the grid for additional revenue',
        enabled: false,
        priority: 'low',
        estimatedSavings: 125000,
        impact: 'Additional revenue stream from grid services',
        parameters: {
          responseTime: 1, // seconds
          reserveCapacity: 10, // % of total capacity
          bidPrice: 15.5, // ₹/MW/hour
          deadband: 0.02 // Hz
        }
      },
      {
        id: 'backup-reserve',
        name: 'Emergency Backup Reserve',
        description: 'Maintain minimum charge for critical loads during grid outages',
        enabled: true,
        priority: 'medium',
        estimatedSavings: 0,
        impact: 'Ensures business continuity during outages',
        parameters: {
          reserveCapacity: 25, // % of total capacity
          criticalLoads: 'Control Systems, Security, Communications',
          testFrequency: 30 // days
        }
      }
    ];

    const metrics: OptimizationMetrics = {
      currentSavings: 425000,
      potentialSavings: 645000,
      efficiency: 94.5,
      costReduction: 32.5,
      peakShaving: 28.3,
      loadShifting: 15.7,
      gridIndependence: 67.2
    };

    // Generate hourly optimization impact data
    const hourlyData = [];
    for (let i = 0; i < 24; i++) {
      const baseLoad = 300 + Math.sin(i / 24 * 2 * Math.PI) * 150;
      const solarGen = Math.max(0, Math.sin((i - 6) / 12 * Math.PI) * 400);
      const gridPrice = i >= 18 && i <= 22 ? 12 + Math.random() * 3 :
                       i >= 10 && i <= 16 ? 4 + Math.random() * 2 :
                       6 + Math.random() * 2;
      
      hourlyData.push({
        hour: `${i.toString().padStart(2, '0')}:00`,
        demand: Math.round(baseLoad),
        solar: Math.round(solarGen),
        batteryCharge: solarGen > baseLoad ? Math.min(200, solarGen - baseLoad) : 0,
        batteryDischarge: baseLoad > solarGen && i >= 18 ? Math.min(150, baseLoad - solarGen) : 0,
        gridPrice: Math.round(gridPrice * 100) / 100,
        savings: Math.round((gridPrice > 8 ? (baseLoad * 0.3 * (gridPrice - 6)) : 0) * 100) / 100
      });
    }

    return { strategies, metrics, hourlyData };
  };

  const data = optimizationData || generateOptimizationData();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold gradient-text-blue mb-2">Battery Optimization</h2>
          <p className="text-blue-600/80">AI-powered energy storage optimization strategies</p>
        </div>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="gradient-card-blue h-32"></Card>
            ))}
          </div>
          <Card className="gradient-card-green h-96"></Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold gradient-text-blue mb-2">Battery Optimization</h2>
          <p className="text-blue-600/80">AI-powered energy storage optimization strategies</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Switch checked={autoOptimization} onCheckedChange={setAutoOptimization} />
            <span className="text-sm text-gray-600">Auto Optimization</span>
          </div>
          <Button onClick={() => refetch()} variant="outline" size="sm" className="hover:bg-blue-50">
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Optimization Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="gradient-card-green">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-green-700 flex items-center gap-2">
              <DollarSign size={16} />
              Current Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">₹{(data.metrics.currentSavings / 1000).toFixed(0)}K</div>
            <p className="text-xs text-green-600 mt-1">This Year</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-blue">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-blue-700 flex items-center gap-2">
              <Target size={16} />
              Potential Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">₹{(data.metrics.potentialSavings / 1000).toFixed(0)}K</div>
            <p className="text-xs text-blue-600 mt-1">With All Strategies</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-orange">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-orange-700 flex items-center gap-2">
              <TrendingUp size={16} />
              Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{data.metrics.efficiency}%</div>
            <Progress value={data.metrics.efficiency} className="progress-orange mt-2" />
          </CardContent>
        </Card>

        <Card className="gradient-card-purple">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-purple-700 flex items-center gap-2">
              <BarChart3 size={16} />
              Cost Reduction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{data.metrics.costReduction}%</div>
            <p className="text-xs text-purple-600 mt-1">vs No Optimization</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="strategies" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="strategies">Optimization Strategies</TabsTrigger>
          <TabsTrigger value="performance">Performance Impact</TabsTrigger>
          <TabsTrigger value="settings">Advanced Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="strategies" className="space-y-6">
          <div className="space-y-4">
            {data.strategies && data.strategies.map((strategy: OptimizationStrategy) => (
              <Card 
                key={strategy.id}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedStrategy === strategy.id 
                    ? 'gradient-card-orange border-orange-300 shadow-lg' 
                    : strategy.enabled 
                      ? 'gradient-card-green' 
                      : 'gradient-card-gray'
                }`}
                onClick={() => setSelectedStrategy(strategy.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`font-semibold text-lg ${
                          selectedStrategy === strategy.id ? 'text-orange-900' :
                          strategy.enabled ? 'text-green-900' : 'text-gray-600'
                        }`}>
                          {strategy.name}
                        </h3>
                        <Badge 
                          className={
                            strategy.priority === 'high' ? 'bg-red-100 text-red-800' :
                            strategy.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }
                        >
                          {strategy.priority.toUpperCase()} PRIORITY
                        </Badge>
                        {strategy.enabled && (
                          <Badge className="badge-success">
                            <CheckCircle size={12} className="mr-1" />
                            ACTIVE
                          </Badge>
                        )}
                      </div>
                      <p className={`text-sm mb-3 ${
                        selectedStrategy === strategy.id ? 'text-orange-700' :
                        strategy.enabled ? 'text-green-700' : 'text-gray-500'
                      }`}>
                        {strategy.description}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className={`${
                            selectedStrategy === strategy.id ? 'text-orange-600' :
                            strategy.enabled ? 'text-green-600' : 'text-gray-500'
                          }`}>Annual Savings:</span>
                          <span className={`font-semibold ml-1 ${
                            selectedStrategy === strategy.id ? 'text-orange-900' :
                            strategy.enabled ? 'text-green-900' : 'text-gray-600'
                          }`}>
                            ₹{(strategy.estimatedSavings / 1000).toFixed(0)}K
                          </span>
                        </div>
                        <div className="col-span-2">
                          <span className={`${
                            selectedStrategy === strategy.id ? 'text-orange-600' :
                            strategy.enabled ? 'text-green-600' : 'text-gray-500'
                          }`}>Impact: </span>
                          <span className={`text-xs ${
                            selectedStrategy === strategy.id ? 'text-orange-700' :
                            strategy.enabled ? 'text-green-700' : 'text-gray-500'
                          }`}>
                            {strategy.impact}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Switch 
                        checked={strategy.enabled} 
                        onCheckedChange={() => {
                          // Handle strategy toggle
                        }} 
                      />
                      <Button size="sm" variant="outline">
                        Configure
                      </Button>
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
                <CardTitle className="text-blue-900">24-Hour Optimization Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={data.hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="batteryCharge" stackId="1" stroke="#22c55e" fill="#bbf7d0" />
                    <Area type="monotone" dataKey="batteryDischarge" stackId="1" stroke="#f97316" fill="#fed7aa" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card-green">
              <CardHeader>
                <CardTitle className="text-green-900">Cost Savings Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="savings" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="gradient-card-orange">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-orange-700">Peak Shaving</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-900">{data.metrics.peakShaving}%</div>
                <Progress value={data.metrics.peakShaving} className="progress-orange mt-2" />
                <p className="text-xs text-orange-600 mt-1">Demand Reduction</p>
              </CardContent>
            </Card>

            <Card className="gradient-card-purple">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-purple-700">Load Shifting</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-900">{data.metrics.loadShifting}%</div>
                <Progress value={data.metrics.loadShifting} className="progress-purple mt-2" />
                <p className="text-xs text-purple-600 mt-1">Energy Shifted</p>
              </CardContent>
            </Card>

            <Card className="gradient-card-emerald">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-emerald-700">Grid Independence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-900">{data.metrics.gridIndependence}%</div>
                <Progress value={data.metrics.gridIndependence} className="progress-green mt-2" />
                <p className="text-xs text-emerald-600 mt-1">Self-Sufficiency</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="gradient-card-blue">
              <CardHeader>
                <CardTitle className="text-blue-900 flex items-center gap-2">
                  <Settings size={20} />
                  Global Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-blue-800 mb-2 block">
                    Optimization Aggressiveness
                  </label>
                  <Slider
                    defaultValue={[75]}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-blue-600 mt-1">
                    <span>Conservative</span>
                    <span>Aggressive</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-800 mb-2 block">
                    Minimum SOC Reserve (%)
                  </label>
                  <Slider
                    defaultValue={[20]}
                    max={50}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-800 mb-2 block">
                    Response Time (seconds)
                  </label>
                  <Slider
                    defaultValue={[2]}
                    max={10}
                    step={1}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card-green">
              <CardHeader>
                <CardTitle className="text-green-900 flex items-center gap-2">
                  <Brain size={20} />
                  AI Learning
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-700">Machine Learning</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-700">Predictive Analytics</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-700">Auto Parameter Tuning</span>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-700">Weather Integration</span>
                  <Switch defaultChecked />
                </div>

                <div className="pt-4 border-t border-green-200">
                  <h4 className="text-sm font-medium text-green-800 mb-2">Learning Performance</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-green-600">Model Accuracy:</span>
                      <span className="font-semibold text-green-900">94.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-600">Training Data:</span>
                      <span className="font-semibold text-green-900">2.3M points</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-600">Last Update:</span>
                      <span className="font-semibold text-green-900">2 hours ago</span>
                    </div>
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