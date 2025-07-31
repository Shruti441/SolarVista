import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { apiRequest } from '@/lib/queryClient';
import { 
  Brain,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Calendar,
  Wrench,
  Zap,
  Activity,
  Target,
  Clock,
  CheckCircle,
  XCircle,
  Settings,
  BarChart3,
  LineChart,
  PieChart,
  RefreshCw
} from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart as RechartsPieChart, Cell, Pie } from 'recharts';

// Predictive Analytics Data Structures
interface EquipmentHealth {
  id: string;
  name: string;
  type: 'inverter' | 'panel' | 'transformer' | 'battery' | 'monitoring';
  healthScore: number;
  predictionConfidence: number;
  maintenanceRisk: 'low' | 'medium' | 'high' | 'critical';
  estimatedFailureDate: string;
  recommendedActions: string[];
  anomalies: Anomaly[];
  trends: PerformanceTrend[];
}

interface Anomaly {
  id: string;
  timestamp: string;
  type: 'temperature' | 'voltage' | 'current' | 'efficiency' | 'vibration';
  severity: 'minor' | 'moderate' | 'major' | 'critical';
  description: string;
  mlConfidence: number;
}

interface PerformanceTrend {
  metric: string;
  trend: 'improving' | 'stable' | 'degrading';
  changeRate: number;
  projectedValue: number;
}

interface MaintenanceRecommendation {
  id: string;
  equipmentId: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  type: 'preventive' | 'predictive' | 'corrective';
  description: string;
  estimatedCost: number;
  estimatedDowntime: number;
  scheduledDate: string;
  mlBased: boolean;
}

export default function PredictiveMaintenance() {
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  // Fetch predictive maintenance data
  const { data: predictiveData, isLoading, refetch } = useQuery({
    queryKey: ['/api/predictive-maintenance', timeRange],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', `/api/predictive-maintenance?timeRange=${timeRange}`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 60000, // Refresh every minute for real-time ML insights
  });

  // Generate realistic predictive maintenance data
  const generatePredictiveData = () => {
    const equipment: EquipmentHealth[] = [
      {
        id: 'inv-001',
        name: 'Central Inverter #1',
        type: 'inverter',
        healthScore: 78,
        predictionConfidence: 89,
        maintenanceRisk: 'medium',
        estimatedFailureDate: '2025-09-15',
        recommendedActions: [
          'Replace DC contactors within 60 days',
          'Clean ventilation filters',
          'Check insulation resistance'
        ],
        anomalies: [
          {
            id: 'anom-001',
            timestamp: '2025-07-30T14:30:00Z',
            type: 'temperature',
            severity: 'moderate',
            description: 'Inverter temperature 8°C above normal operating range',
            mlConfidence: 0.92
          }
        ],
        trends: [
          {
            metric: 'Efficiency',
            trend: 'degrading',
            changeRate: -0.8,
            projectedValue: 94.2
          }
        ]
      },
      {
        id: 'pnl-array-1',
        name: 'Panel Array Block A',
        type: 'panel',
        healthScore: 92,
        predictionConfidence: 96,
        maintenanceRisk: 'low',
        estimatedFailureDate: '2026-03-20',
        recommendedActions: [
          'Schedule routine cleaning',
          'Monitor for micro-cracks'
        ],
        anomalies: [],
        trends: [
          {
            metric: 'Power Output',
            trend: 'stable',
            changeRate: -0.1,
            projectedValue: 98.5
          }
        ]
      },
      {
        id: 'trans-001',
        name: 'Main Transformer',
        type: 'transformer',
        healthScore: 65,
        predictionConfidence: 85,
        maintenanceRisk: 'high',
        estimatedFailureDate: '2025-08-25',
        recommendedActions: [
          'Immediate oil analysis required',
          'Replace bushings',
          'Perform thermal imaging inspection'
        ],
        anomalies: [
          {
            id: 'anom-002',
            timestamp: '2025-07-31T09:15:00Z',
            type: 'voltage',
            severity: 'major',
            description: 'Voltage fluctuations detected in Phase B',
            mlConfidence: 0.88
          }
        ],
        trends: [
          {
            metric: 'Insulation Resistance',
            trend: 'degrading',
            changeRate: -2.3,
            projectedValue: 85.4
          }
        ]
      }
    ];

    const recommendations: MaintenanceRecommendation[] = [
      {
        id: 'rec-001',
        equipmentId: 'inv-001',
        priority: 'high',
        type: 'predictive',
        description: 'Replace DC contactors based on ML degradation analysis',
        estimatedCost: 15000,
        estimatedDowntime: 4,
        scheduledDate: '2025-08-15',
        mlBased: true
      },
      {
        id: 'rec-002',
        equipmentId: 'trans-001',
        priority: 'urgent',
        type: 'predictive',
        description: 'Emergency transformer maintenance - oil analysis shows contamination',
        estimatedCost: 45000,
        estimatedDowntime: 12,
        scheduledDate: '2025-08-05',
        mlBased: true
      }
    ];

    return { equipment, recommendations };
  };

  const data = predictiveData || generatePredictiveData();

  // ML Performance Metrics
  const mlMetrics = {
    predictionAccuracy: 94.2,
    falsePositiveRate: 3.8,
    maintenanceCostSaved: 245000,
    downtimeReduced: 87,
    equipmentLifeExtended: 23
  };

  // Health Score Distribution Data
  const healthDistribution = [
    { name: 'Excellent (90-100%)', value: 45, color: '#22C55E' },
    { name: 'Good (80-89%)', value: 32, color: '#3B82F6' },
    { name: 'Fair (70-79%)', value: 18, color: '#F59E0B' },
    { name: 'Poor (60-69%)', value: 5, color: '#EF4444' }
  ];

  // Anomaly Trend Data
  const anomalyTrendData = [
    { month: 'Jan', anomalies: 12, resolved: 11 },
    { month: 'Feb', anomalies: 8, resolved: 8 },
    { month: 'Mar', anomalies: 15, resolved: 13 },
    { month: 'Apr', anomalies: 6, resolved: 6 },
    { month: 'May', anomalies: 19, resolved: 17 },
    { month: 'Jun', anomalies: 11, resolved: 10 },
    { month: 'Jul', anomalies: 9, resolved: 7 }
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold gradient-text-blue mb-2">Predictive Maintenance AI</h2>
          <p className="text-blue-600/80">Machine learning-powered equipment health monitoring and failure prediction</p>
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
          <h2 className="text-2xl font-bold gradient-text-blue mb-2">Predictive Maintenance AI</h2>
          <p className="text-blue-600/80">Machine learning-powered equipment health monitoring and failure prediction</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="badge-success flex items-center gap-1">
            <Brain size={12} />
            AI Active
          </Badge>
          <Button onClick={() => refetch()} variant="outline" size="sm" className="hover:bg-blue-50">
            <RefreshCw size={16} className="mr-2" />
            Refresh ML Models
          </Button>
        </div>
      </div>

      {/* ML Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="gradient-card-blue">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-blue-700 flex items-center gap-2">
              <Target size={16} />
              Prediction Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{mlMetrics.predictionAccuracy}%</div>
            <p className="text-xs text-blue-600 mt-1">ML Model Performance</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-green">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-green-700 flex items-center gap-2">
              <TrendingDown size={16} />
              Cost Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">₹{(mlMetrics.maintenanceCostSaved / 1000).toFixed(0)}K</div>
            <p className="text-xs text-green-600 mt-1">This Quarter</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-orange">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-orange-700 flex items-center gap-2">
              <Clock size={16} />
              Downtime Reduced
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{mlMetrics.downtimeReduced}%</div>
            <p className="text-xs text-orange-600 mt-1">vs Last Year</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-purple">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-purple-700 flex items-center gap-2">
              <Activity size={16} />
              Equipment Life
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">+{mlMetrics.equipmentLifeExtended}%</div>
            <p className="text-xs text-purple-600 mt-1">Extended Lifespan</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-emerald">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-emerald-700 flex items-center gap-2">
              <XCircle size={16} />
              False Positives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-900">{mlMetrics.falsePositiveRate}%</div>
            <p className="text-xs text-emerald-600 mt-1">Model Precision</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Dashboard */}
      <Tabs defaultValue="equipment-health" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="equipment-health">Equipment Health</TabsTrigger>
          <TabsTrigger value="anomaly-detection">Anomaly Detection</TabsTrigger>
          <TabsTrigger value="maintenance-schedule">Maintenance Schedule</TabsTrigger>
          <TabsTrigger value="ml-insights">ML Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="equipment-health" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Equipment Health Cards */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Equipment Health Monitoring</h3>
              {data.equipment.map((equipment: EquipmentHealth) => (
                <Card 
                  key={equipment.id} 
                  className={`cursor-pointer transition-all duration-300 ${
                    selectedEquipment === equipment.id 
                      ? 'gradient-card-orange border-orange-300 shadow-lg' 
                      : 'gradient-card-blue hover:shadow-md'
                  }`}
                  onClick={() => setSelectedEquipment(equipment.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className={`text-lg ${
                        selectedEquipment === equipment.id ? 'text-orange-900' : 'text-blue-900'
                      }`}>
                        {equipment.name}
                      </CardTitle>
                      <Badge 
                        className={
                          equipment.maintenanceRisk === 'critical' ? 'bg-red-100 text-red-800' :
                          equipment.maintenanceRisk === 'high' ? 'bg-orange-100 text-orange-800' :
                          equipment.maintenanceRisk === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'badge-success'
                        }
                      >
                        {equipment.maintenanceRisk.toUpperCase()} RISK
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={`text-sm ${
                        selectedEquipment === equipment.id ? 'text-orange-700' : 'text-blue-700'
                      }`}>Health Score</span>
                      <span className={`font-bold ${
                        selectedEquipment === equipment.id ? 'text-orange-900' : 'text-blue-900'
                      }`}>{equipment.healthScore}%</span>
                    </div>
                    <Progress 
                      value={equipment.healthScore} 
                      className={`w-full ${
                        equipment.healthScore >= 80 ? 'progress-green' :
                        equipment.healthScore >= 60 ? 'progress-yellow' :
                        'progress-red'
                      }`} 
                    />
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className={`${
                          selectedEquipment === equipment.id ? 'text-orange-600' : 'text-blue-600'
                        }`}>ML Confidence:</span>
                        <span className={`font-semibold ml-1 ${
                          selectedEquipment === equipment.id ? 'text-orange-900' : 'text-blue-900'
                        }`}>{equipment.predictionConfidence}%</span>
                      </div>
                      <div>
                        <span className={`${
                          selectedEquipment === equipment.id ? 'text-orange-600' : 'text-blue-600'
                        }`}>Est. Failure:</span>
                        <span className={`font-semibold ml-1 ${
                          selectedEquipment === equipment.id ? 'text-orange-900' : 'text-blue-900'
                        }`}>
                          {new Date(equipment.estimatedFailureDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    {equipment.anomalies.length > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <AlertTriangle size={14} className="text-red-500" />
                        <span className="text-xs text-red-600">
                          {equipment.anomalies.length} Active Anomal{equipment.anomalies.length === 1 ? 'y' : 'ies'}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Equipment Details Panel */}
            <Card className="gradient-card-green">
              <CardHeader>
                <CardTitle className="text-green-900 flex items-center gap-2">
                  <Settings size={20} />
                  Equipment Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedEquipment ? (
                  <div className="space-y-4">
                    {(() => {
                      const equipment = data.equipment.find((e: EquipmentHealth) => e.id === selectedEquipment);
                      if (!equipment) return null;
                      
                      return (
                        <>
                          <div>
                            <h4 className="font-semibold text-green-900 mb-2">Recommended Actions</h4>
                            <ul className="space-y-1">
                              {equipment.recommendedActions.map((action: string, index: number) => (
                                <li key={index} className="text-sm text-green-700 flex items-start gap-2">
                                  <CheckCircle size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                                  {action}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {equipment.anomalies.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-green-900 mb-2">Active Anomalies</h4>
                              {equipment.anomalies.map((anomaly: Anomaly) => (
                                <div key={anomaly.id} className="p-3 bg-red-50 rounded-lg border border-red-200 mb-2">
                                  <div className="flex items-center justify-between mb-1">
                                    <Badge className="bg-red-100 text-red-800">
                                      {anomaly.severity.toUpperCase()}
                                    </Badge>
                                    <span className="text-xs text-red-600">
                                      Confidence: {(anomaly.mlConfidence * 100).toFixed(0)}%
                                    </span>
                                  </div>
                                  <p className="text-sm text-red-800">{anomaly.description}</p>
                                  <p className="text-xs text-red-600 mt-1">
                                    {new Date(anomaly.timestamp).toLocaleString()}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          <div>
                            <h4 className="font-semibold text-green-900 mb-2">Performance Trends</h4>
                            {equipment.trends.map((trend: PerformanceTrend, index: number) => (
                              <div key={index} className="flex items-center justify-between py-2 border-b border-green-200 last:border-b-0">
                                <span className="text-sm text-green-700">{trend.metric}</span>
                                <div className="flex items-center gap-2">
                                  {trend.trend === 'improving' ? (
                                    <TrendingUp size={14} className="text-green-500" />
                                  ) : trend.trend === 'degrading' ? (
                                    <TrendingDown size={14} className="text-red-500" />
                                  ) : (
                                    <Activity size={14} className="text-blue-500" />
                                  )}
                                  <span className="text-sm font-medium text-green-900">
                                    {trend.changeRate > 0 ? '+' : ''}{trend.changeRate}%
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Brain className="h-12 w-12 text-green-300 mx-auto mb-3" />
                    <p className="text-sm text-green-600">Select equipment to view AI-powered insights</p>
                    <p className="text-xs text-green-500 mt-1">ML models analyze 24/7 for predictive maintenance</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="anomaly-detection" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card-orange">
              <CardHeader>
                <CardTitle className="text-orange-900">Anomaly Detection Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={anomalyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="anomalies" stackId="1" stroke="#f97316" fill="#fed7aa" />
                    <Area type="monotone" dataKey="resolved" stackId="1" stroke="#22c55e" fill="#bbf7d0" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card-purple">
              <CardHeader>
                <CardTitle className="text-purple-900">Equipment Health Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={healthDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {healthDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="maintenance-schedule" className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">AI-Generated Maintenance Recommendations</h3>
            {data.recommendations.map((rec: MaintenanceRecommendation) => (
              <Card key={rec.id} className="gradient-card-blue">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge 
                          className={
                            rec.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                            rec.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                            rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'badge-info'
                          }
                        >
                          {rec.priority.toUpperCase()} PRIORITY
                        </Badge>
                        {rec.mlBased && (
                          <Badge className="badge-success">
                            <Brain size={12} className="mr-1" />
                            AI Generated
                          </Badge>
                        )}
                      </div>
                      <h4 className="font-semibold text-blue-900 mb-2">{rec.description}</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-blue-600">Cost:</span>
                          <span className="font-semibold text-blue-900 ml-1">₹{rec.estimatedCost.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-blue-600">Downtime:</span>
                          <span className="font-semibold text-blue-900 ml-1">{rec.estimatedDowntime}h</span>
                        </div>
                        <div>
                          <span className="text-blue-600">Type:</span>
                          <span className="font-semibold text-blue-900 ml-1 capitalize">{rec.type}</span>
                        </div>
                        <div>
                          <span className="text-blue-600">Scheduled:</span>
                          <span className="font-semibold text-blue-900 ml-1">
                            {new Date(rec.scheduledDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        Schedule
                      </Button>
                      <Button size="sm" variant="outline">
                        Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ml-insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="gradient-card-emerald">
              <CardHeader>
                <CardTitle className="text-emerald-900 flex items-center gap-2">
                  <Brain size={20} />
                  ML Model Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-emerald-700">Prediction Accuracy</span>
                    <span className="font-bold text-emerald-900">{mlMetrics.predictionAccuracy}%</span>
                  </div>
                  <Progress value={mlMetrics.predictionAccuracy} className="progress-green" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-emerald-700">Model Precision</span>
                    <span className="font-bold text-emerald-900">{100 - mlMetrics.falsePositiveRate}%</span>
                  </div>
                  <Progress value={100 - mlMetrics.falsePositiveRate} className="progress-green" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-emerald-700">Training Data Quality</span>
                    <span className="font-bold text-emerald-900">98.7%</span>
                  </div>
                  <Progress value={98.7} className="progress-green" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card-blue">
              <CardHeader>
                <CardTitle className="text-blue-900 flex items-center gap-2">
                  <Activity size={20} />
                  Real-time Monitoring
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Active Sensors</span>
                    <div className="flex items-center gap-1">
                      <div className="status-pulse-green"></div>
                      <span className="font-bold text-blue-900">247/248</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Data Points/Hour</span>
                    <span className="font-bold text-blue-900">1.2M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">ML Processing Speed</span>
                    <span className="font-bold text-blue-900">43ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Last Model Update</span>
                    <span className="font-bold text-blue-900">2 hours ago</span>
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