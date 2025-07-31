import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { apiRequest } from '@/lib/queryClient';
import { 
  Shield,
  AlertTriangle,
  CheckCircle,
  TrendingDown,
  TrendingUp,
  Thermometer,
  Activity,
  Clock,
  Battery,
  Zap,
  RefreshCw,
  Calendar,
  Settings,
  BarChart3
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, RadialBarChart, RadialBar, PieChart, Pie, Cell } from 'recharts';

interface BatteryHealthData {
  id: string;
  name: string;
  overallHealth: number; // %
  capacityRetention: number; // %
  internalResistance: number; // mΩ
  cycleCount: number;
  estimatedRemainingLife: number; // years
  temperatureHealth: number; // %
  voltageHealth: number; // %
  currentHealth: number; // %
  lastMaintenanceDate: string;
  nextMaintenanceDate: string;
  healthTrend: 'improving' | 'stable' | 'degrading';
  criticalAlerts: HealthAlert[];
  recommendations: string[];
}

interface HealthAlert {
  id: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: 'temperature' | 'voltage' | 'capacity' | 'resistance' | 'cycling';
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

interface HealthMetrics {
  averageHealth: number;
  systemsAtRisk: number;
  totalMaintenanceEvents: number;
  predictedFailures: number;
  maintenanceCostSavings: number;
  uptimeImprovement: number;
}

export default function BatteryHealthMonitoring() {
  const [selectedBattery, setSelectedBattery] = useState<string | null>(null);
  const [alertFilter, setAlertFilter] = useState<'all' | 'critical' | 'unacknowledged'>('all');

  // Fetch health monitoring data
  const { data: healthData, isLoading, refetch } = useQuery({
    queryKey: ['/api/energy-storage/health'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/energy-storage/health', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Generate realistic health data
  const generateHealthData = () => {
    const batteries: BatteryHealthData[] = [
      {
        id: 'bess-001',
        name: 'Main Battery Bank A',
        overallHealth: 87.5,
        capacityRetention: 89.2,
        internalResistance: 125.8,
        cycleCount: 1247,
        estimatedRemainingLife: 8.3,
        temperatureHealth: 92.1,
        voltageHealth: 94.7,
        currentHealth: 88.4,
        lastMaintenanceDate: '2025-06-15',
        nextMaintenanceDate: '2025-09-15',
        healthTrend: 'degrading',
        criticalAlerts: [
          {
            id: 'alert-001',
            severity: 'medium',
            type: 'capacity',
            message: 'Capacity retention below 90% threshold',
            timestamp: '2025-07-30T14:30:00Z',
            acknowledged: false
          }
        ],
        recommendations: [
          'Schedule capacity recalibration',
          'Monitor cell balancing performance',
          'Consider thermal management optimization'
        ]
      },
      {
        id: 'bess-002',
        name: 'Battery Bank B',
        overallHealth: 94.2,
        capacityRetention: 96.1,
        internalResistance: 98.4,
        cycleCount: 891,
        estimatedRemainingLife: 11.7,
        temperatureHealth: 95.8,
        voltageHealth: 97.2,
        currentHealth: 91.9,
        lastMaintenanceDate: '2025-07-01',
        nextMaintenanceDate: '2025-10-01',
        healthTrend: 'stable',
        criticalAlerts: [],
        recommendations: [
          'Maintain current operating parameters',
          'Continue regular monitoring'
        ]
      },
      {
        id: 'bess-003',
        name: 'Backup Battery System',
        overallHealth: 78.3,
        capacityRetention: 82.7,
        internalResistance: 158.2,
        cycleCount: 2156,
        estimatedRemainingLife: 4.2,
        temperatureHealth: 85.1,
        voltageHealth: 79.8,
        currentHealth: 74.6,
        lastMaintenanceDate: '2025-05-20',
        nextMaintenanceDate: '2025-08-05',
        healthTrend: 'degrading',
        criticalAlerts: [
          {
            id: 'alert-002',
            severity: 'high',
            type: 'voltage',
            message: 'Cell voltage imbalance detected in Module 3',
            timestamp: '2025-07-31T08:45:00Z',
            acknowledged: false
          },
          {
            id: 'alert-003',
            severity: 'critical',
            type: 'resistance',
            message: 'Internal resistance exceeding safe operating limits',
            timestamp: '2025-07-31T12:15:00Z',
            acknowledged: true
          }
        ],
        recommendations: [
          'Immediate cell balancing required',
          'Replace degraded cells in Module 3',
          'Conduct comprehensive health assessment',
          'Consider early replacement planning'
        ]
      }
    ];

    const metrics: HealthMetrics = {
      averageHealth: 86.7,
      systemsAtRisk: 2,
      totalMaintenanceEvents: 12,
      predictedFailures: 1,
      maintenanceCostSavings: 185000,
      uptimeImprovement: 15.3
    };

    // Generate health trend data over time
    const healthTrendData = [];
    for (let i = 30; i >= 0; i--) {
      const date = new Date(Date.now() - i * 24 * 3600000);
      healthTrendData.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        bess001Health: Math.max(75, 90 - (30 - i) * 0.1 + Math.random() * 2),
        bess002Health: Math.max(90, 95 - Math.random() * 1),
        bess003Health: Math.max(70, 85 - (30 - i) * 0.25 + Math.random() * 3)
      });
    }

    // Health distribution data
    const healthDistribution = [
      { name: 'Excellent (90-100%)', value: 1, color: '#22C55E' },
      { name: 'Good (80-89%)', value: 1, color: '#3B82F6' },
      { name: 'Fair (70-79%)', value: 1, color: '#F59E0B' },
      { name: 'Poor (60-69%)', value: 0, color: '#EF4444' }
    ];

    return { batteries, metrics, healthTrendData, healthDistribution };
  };

  const data = healthData || generateHealthData();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold gradient-text-orange mb-2">Battery Health Monitoring</h2>
          <p className="text-orange-600/80">Advanced diagnostics and predictive health analytics</p>
        </div>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="gradient-card-orange h-32"></Card>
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
          <h2 className="text-2xl font-bold gradient-text-orange mb-2">Battery Health Monitoring</h2>
          <p className="text-orange-600/80">Advanced diagnostics and predictive health analytics</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className={`flex items-center gap-1 ${
            data.metrics.systemsAtRisk > 0 ? 'bg-red-100 text-red-800' : 'badge-success'
          }`}>
            <Shield size={12} />
            {data.metrics.systemsAtRisk > 0 ? 
              `${data.metrics.systemsAtRisk} At Risk` : 
              'All Systems Healthy'
            }
          </Badge>
          <Button onClick={() => refetch()} variant="outline" size="sm" className="hover:bg-orange-50">
            <RefreshCw size={16} className="mr-2" />
            Update Health
          </Button>
        </div>
      </div>

      {/* Health Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="gradient-card-orange">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-orange-700 flex items-center gap-2">
              <Shield size={16} />
              Average Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{data.metrics.averageHealth.toFixed(1)}%</div>
            <Progress value={data.metrics.averageHealth} className="progress-orange mt-2" />
          </CardContent>
        </Card>

        <Card className="gradient-card-red">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-red-700 flex items-center gap-2">
              <AlertTriangle size={16} />
              Systems at Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">{data.metrics.systemsAtRisk}</div>
            <p className="text-xs text-red-600 mt-1">Require Attention</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-green">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-green-700 flex items-center gap-2">
              <Calendar size={16} />
              Maintenance Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{data.metrics.totalMaintenanceEvents}</div>
            <p className="text-xs text-green-600 mt-1">This Year</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-blue">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-blue-700 flex items-center gap-2">
              <TrendingUp size={16} />
              Uptime Improvement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">+{data.metrics.uptimeImprovement}%</div>
            <p className="text-xs text-blue-600 mt-1">vs Last Year</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Health Overview</TabsTrigger>
          <TabsTrigger value="diagnostics">Detailed Diagnostics</TabsTrigger>
          <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
          <TabsTrigger value="trends">Health Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {data.batteries.map((battery: BatteryHealthData) => (
              <Card 
                key={battery.id}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedBattery === battery.id 
                    ? 'gradient-card-blue border-blue-300 shadow-lg' 
                    : battery.overallHealth >= 90 
                      ? 'gradient-card-green'
                      : battery.overallHealth >= 80
                        ? 'gradient-card-orange'
                        : 'gradient-card-red'
                }`}
                onClick={() => setSelectedBattery(battery.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className={`text-lg ${
                      selectedBattery === battery.id ? 'text-blue-900' :
                      battery.overallHealth >= 90 ? 'text-green-900' :
                      battery.overallHealth >= 80 ? 'text-orange-900' : 'text-red-900'
                    }`}>
                      {battery.name}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge 
                        className={
                          battery.overallHealth >= 90 ? 'badge-success' :
                          battery.overallHealth >= 80 ? 'bg-orange-100 text-orange-800' :
                          'bg-red-100 text-red-800'
                        }
                      >
                        {battery.overallHealth >= 90 ? 'EXCELLENT' :
                         battery.overallHealth >= 80 ? 'GOOD' : 'NEEDS ATTENTION'}
                      </Badge>
                      {battery.healthTrend === 'degrading' && <TrendingDown size={16} className="text-red-500" />}
                      {battery.healthTrend === 'stable' && <Activity size={16} className="text-blue-500" />}
                      {battery.healthTrend === 'improving' && <TrendingUp size={16} className="text-green-500" />}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${
                      selectedBattery === battery.id ? 'text-blue-700' :
                      battery.overallHealth >= 90 ? 'text-green-700' :
                      battery.overallHealth >= 80 ? 'text-orange-700' : 'text-red-700'
                    }`}>Overall Health</span>
                    <span className={`font-bold ${
                      selectedBattery === battery.id ? 'text-blue-900' :
                      battery.overallHealth >= 90 ? 'text-green-900' :
                      battery.overallHealth >= 80 ? 'text-orange-900' : 'text-red-900'
                    }`}>{battery.overallHealth}%</span>
                  </div>
                  <Progress 
                    value={battery.overallHealth} 
                    className={`w-full ${
                      battery.overallHealth >= 90 ? 'progress-green' :
                      battery.overallHealth >= 80 ? 'progress-orange' :
                      'progress-red'
                    }`} 
                  />
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-blue-600' :
                        battery.overallHealth >= 90 ? 'text-green-600' :
                        battery.overallHealth >= 80 ? 'text-orange-600' : 'text-red-600'
                      }`}>Capacity:</span>
                      <span className={`font-semibold ml-1 ${
                        selectedBattery === battery.id ? 'text-blue-900' :
                        battery.overallHealth >= 90 ? 'text-green-900' :
                        battery.overallHealth >= 80 ? 'text-orange-900' : 'text-red-900'
                      }`}>{battery.capacityRetention}%</span>
                    </div>
                    <div>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-blue-600' :
                        battery.overallHealth >= 90 ? 'text-green-600' :
                        battery.overallHealth >= 80 ? 'text-orange-600' : 'text-red-600'
                      }`}>Cycles:</span>
                      <span className={`font-semibold ml-1 ${
                        selectedBattery === battery.id ? 'text-blue-900' :
                        battery.overallHealth >= 90 ? 'text-green-900' :
                        battery.overallHealth >= 80 ? 'text-orange-900' : 'text-red-900'
                      }`}>{battery.cycleCount.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-blue-600' :
                        battery.overallHealth >= 90 ? 'text-green-600' :
                        battery.overallHealth >= 80 ? 'text-orange-600' : 'text-red-600'
                      }`}>Est. Life:</span>
                      <span className={`font-semibold ml-1 ${
                        selectedBattery === battery.id ? 'text-blue-900' :
                        battery.overallHealth >= 90 ? 'text-green-900' :
                        battery.overallHealth >= 80 ? 'text-orange-900' : 'text-red-900'
                      }`}>{battery.estimatedRemainingLife}y</span>
                    </div>
                    <div>
                      <span className={`${
                        selectedBattery === battery.id ? 'text-blue-600' :
                        battery.overallHealth >= 90 ? 'text-green-600' :
                        battery.overallHealth >= 80 ? 'text-orange-600' : 'text-red-600'
                      }`}>Alerts:</span>
                      <span className={`font-semibold ml-1 ${
                        battery.criticalAlerts.length > 0 ? 'text-red-900' : 
                        selectedBattery === battery.id ? 'text-blue-900' :
                        battery.overallHealth >= 90 ? 'text-green-900' :
                        battery.overallHealth >= 80 ? 'text-orange-900' : 'text-red-900'
                      }`}>{battery.criticalAlerts.length}</span>
                    </div>
                  </div>
                  
                  <div className="pt-2 border-t border-opacity-20 border-gray-300">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`${
                        selectedBattery === battery.id ? 'text-blue-600' :
                        battery.overallHealth >= 90 ? 'text-green-600' :
                        battery.overallHealth >= 80 ? 'text-orange-600' : 'text-red-600'
                      }`}>
                        Next Maintenance: {new Date(battery.nextMaintenanceDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {battery.criticalAlerts.length > 0 && (
                    <div className="flex items-center gap-2 mt-2">
                      <AlertTriangle size={14} className="text-red-500" />
                      <span className="text-xs text-red-600">
                        {battery.criticalAlerts.length} Active Alert{battery.criticalAlerts.length === 1 ? '' : 's'}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="diagnostics" className="space-y-6">
          {selectedBattery ? (
            <div className="space-y-6">
              {(() => {
                const battery = data.batteries.find((b: BatteryHealthData) => b.id === selectedBattery);
                if (!battery) return null;
                
                return (
                  <>
                    <Card className="gradient-card-blue">
                      <CardHeader>
                        <CardTitle className="text-blue-900">{battery.name} - Detailed Health Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-900 mb-1">{battery.temperatureHealth}%</div>
                            <p className="text-sm text-blue-600">Temperature Health</p>
                            <Progress value={battery.temperatureHealth} className="progress-blue mt-2" />
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-900 mb-1">{battery.voltageHealth}%</div>
                            <p className="text-sm text-green-600">Voltage Health</p>
                            <Progress value={battery.voltageHealth} className="progress-green mt-2" />
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-orange-900 mb-1">{battery.currentHealth}%</div>
                            <p className="text-sm text-orange-600">Current Health</p>
                            <Progress value={battery.currentHealth} className="progress-orange mt-2" />
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-900 mb-1">{battery.internalResistance}mΩ</div>
                            <p className="text-sm text-purple-600">Internal Resistance</p>
                            <div className={`text-xs mt-1 ${
                              battery.internalResistance > 150 ? 'text-red-600' :
                              battery.internalResistance > 120 ? 'text-orange-600' : 'text-green-600'
                            }`}>
                              {battery.internalResistance > 150 ? 'HIGH' :
                               battery.internalResistance > 120 ? 'ELEVATED' : 'NORMAL'}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="gradient-card-green">
                      <CardHeader>
                        <CardTitle className="text-green-900">Health Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {battery.recommendations.map((rec: string, index: number) => (
                            <li key={index} className="text-sm text-green-700 flex items-start gap-2">
                              <CheckCircle size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </>
                );
              })()}
            </div>
          ) : (
            <Card className="gradient-card-gray">
              <CardContent className="text-center py-12">
                <Shield className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">Select a battery system to view detailed diagnostics</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Health Alerts</h3>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                variant={alertFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setAlertFilter('all')}
              >
                All
              </Button>
              <Button 
                size="sm" 
                variant={alertFilter === 'critical' ? 'default' : 'outline'}
                onClick={() => setAlertFilter('critical')}
              >
                Critical
              </Button>
              <Button 
                size="sm" 
                variant={alertFilter === 'unacknowledged' ? 'default' : 'outline'}
                onClick={() => setAlertFilter('unacknowledged')}
              >
                Unacknowledged
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {data.batteries.flatMap((battery: BatteryHealthData) => 
              battery.criticalAlerts
                .filter((alert: HealthAlert) => {
                  if (alertFilter === 'critical') return alert.severity === 'critical';
                  if (alertFilter === 'unacknowledged') return !alert.acknowledged;
                  return true;
                })
                .map((alert: HealthAlert) => (
                  <Card key={alert.id} className="gradient-card-red">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={
                              alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                              alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                              alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }>
                              {alert.severity.toUpperCase()}
                            </Badge>
                            <Badge className="bg-blue-100 text-blue-800">
                              {alert.type.toUpperCase()}
                            </Badge>
                            <span className="text-sm text-red-600">{battery.name}</span>
                          </div>
                          <p className="text-sm text-red-800 mb-2">{alert.message}</p>
                          <p className="text-xs text-red-600">
                            {new Date(alert.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex gap-2 ml-4">
                          {!alert.acknowledged && (
                            <Button size="sm" variant="outline">
                              Acknowledge
                            </Button>
                          )}
                          <Button size="sm" className="bg-red-600 hover:bg-red-700">
                            Resolve
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card-blue">
              <CardHeader>
                <CardTitle className="text-blue-900">Health Trends (30 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.healthTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[70, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="bess001Health" stroke="#22c55e" strokeWidth={2} name="BESS-001" />
                    <Line type="monotone" dataKey="bess002Health" stroke="#3b82f6" strokeWidth={2} name="BESS-002" />
                    <Line type="monotone" dataKey="bess003Health" stroke="#f97316" strokeWidth={2} name="BESS-003" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card-purple">
              <CardHeader>
                <CardTitle className="text-purple-900">Health Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.healthDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {data.healthDistribution.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}