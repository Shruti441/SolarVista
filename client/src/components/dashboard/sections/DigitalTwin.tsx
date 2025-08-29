import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { 
  Cpu, 
  Zap, 
  Activity, 
  TrendingUp, 
  Play, 
  Pause, 
  RotateCcw,
  Settings,
  MonitorSpeaker,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Clock,
  Gauge
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function DigitalTwin() {
  const [selectedTwin, setSelectedTwin] = useState<string>('plant-001');
  const [simulationMode, setSimulationMode] = useState<string>('real-time');
  const [isSimulating, setIsSimulating] = useState(false);
  const [location, navigate] = useLocation();
  
  // Fetch real plant data for digital twin
  const { data: plants, isLoading } = useQuery({
    queryKey: ['/api/plants'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/plants', undefined, {
        Authorization: `Bearer ${token}`
      });
      return await res.json();
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Generate digital twins from real plant data
  const digitalTwins = plants ? plants.map((plant: any, index: number) => ({
    id: plant.id,
    name: plant.name,
    status: plant.status === 'active' ? 'active' : 'calibrating',
    accuracy: 95 + Math.random() * 4, // 95-99% accuracy
    lastSync: ['1 minute ago', '2 minutes ago', '3 minutes ago'][index % 3],
    scenarios: 8 + Math.floor(Math.random() * 10), // 8-18 scenarios
    predictions: plant.status === 'active' ? 'Optimal' : 'Calibrating',
    realData: {
      currentPower: parseFloat(plant.latestData?.currentPower || '0'),
      capacity: parseFloat(plant.capacity || '0'),
      efficiency: parseFloat(plant.efficiency || '0'),
      location: plant.location
    }
  })) : [];

  const scenarioData = [
    { time: '00:00', actual: 0, predicted: 0, optimized: 0 },
    { time: '06:00', actual: 150, predicted: 145, optimized: 160 },
    { time: '12:00', actual: 850, predicted: 840, optimized: 920 },
    { time: '18:00', actual: 200, predicted: 195, optimized: 210 },
    { time: '24:00', actual: 0, predicted: 0, optimized: 0 }
  ];

  const twinMetrics = {
    syncAccuracy: 98.5,
    modelConfidence: 96.2,
    predictionReliability: 94.8,
    computeEfficiency: 97.1
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600" />
            Digital Twin Technology
          </h2>
          <p className="text-muted-foreground">Virtual replicas of solar plants for advanced scenario modeling and optimization</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedTwin} onValueChange={setSelectedTwin}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Digital Twin" />
            </SelectTrigger>
            <SelectContent>
              {digitalTwins.map((twin) => (
                <SelectItem key={twin.id} value={twin.id}>
                  {twin.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => navigate('/dashboard/ai-automation')}>
            ← Back to AI Hub
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Twin Status Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        {digitalTwins.map((twin) => (
          <Card key={twin.id} className={`cursor-pointer transition-all duration-200 ${
            selectedTwin === twin.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
          }`} onClick={() => setSelectedTwin(twin.id)}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{twin.name}</CardTitle>
                <Badge variant={twin.status === 'active' ? 'default' : 'secondary'}>
                  {twin.status}
                </Badge>
              </div>
              <CardDescription>Last sync: {twin.lastSync}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Accuracy</span>
                  <span className="font-semibold">{twin.accuracy}%</span>
                </div>
                <Progress value={twin.accuracy} className="h-2" />
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Scenarios</div>
                    <div className="font-semibold">{twin.scenarios}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Predictions</div>
                    <div className="font-semibold">{twin.predictions}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="simulation" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="simulation">Scenario Simulation</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
          <TabsTrigger value="prediction">Prediction Models</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="simulation" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Scenario Simulation</CardTitle>
                    <CardDescription>Real-time vs Predicted vs Optimized Performance</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select value={simulationMode} onValueChange={setSimulationMode}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="real-time">Real-time</SelectItem>
                        <SelectItem value="weather-scenario">Weather Scenario</SelectItem>
                        <SelectItem value="equipment-failure">Equipment Failure</SelectItem>
                        <SelectItem value="peak-demand">Peak Demand</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button size="sm" variant="outline">
                      <Play className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={scenarioData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="actual" stroke="#8884d8" strokeWidth={2} name="Actual" />
                    <Line type="monotone" dataKey="predicted" stroke="#82ca9d" strokeWidth={2} name="Predicted" />
                    <Line type="monotone" dataKey="optimized" stroke="#ffc658" strokeWidth={2} name="Optimized" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Twin Metrics</CardTitle>
                <CardDescription>Digital twin performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Sync Accuracy</span>
                    <span className="text-sm font-medium">{twinMetrics.syncAccuracy}%</span>
                  </div>
                  <Progress value={twinMetrics.syncAccuracy} className="h-1" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Model Confidence</span>
                    <span className="text-sm font-medium">{twinMetrics.modelConfidence}%</span>
                  </div>
                  <Progress value={twinMetrics.modelConfidence} className="h-1" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Prediction Reliability</span>
                    <span className="text-sm font-medium">{twinMetrics.predictionReliability}%</span>
                  </div>
                  <Progress value={twinMetrics.predictionReliability} className="h-1" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Compute Efficiency</span>
                    <span className="text-sm font-medium">{twinMetrics.computeEfficiency}%</span>
                  </div>
                  <Progress value={twinMetrics.computeEfficiency} className="h-1" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Optimization Scenarios
                </CardTitle>
                <CardDescription>AI-driven optimization recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-800">Panel Angle Optimization</span>
                      <Badge className="bg-green-100 text-green-800">+12% Efficiency</Badge>
                    </div>
                    <p className="text-sm text-green-600">Adjust panel angles by 15° to maximize solar exposure</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-blue-800">Inverter Load Balancing</span>
                      <Badge className="bg-blue-100 text-blue-800">+8% Output</Badge>
                    </div>
                    <p className="text-sm text-blue-600">Redistribute load across inverters for optimal performance</p>
                  </div>
                  <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-purple-800">Maintenance Scheduling</span>
                      <Badge className="bg-purple-100 text-purple-800">+5% Uptime</Badge>
                    </div>
                    <p className="text-sm text-purple-600">Optimize maintenance windows to minimize downtime</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-blue-600" />
                  Real-time Adjustments
                </CardTitle>
                <CardDescription>Autonomous system adjustments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm font-medium">Panel Tracking</span>
                    </div>
                    <span className="text-sm text-green-600">Auto-adjusting</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="text-sm font-medium">Inverter Output</span>
                    </div>
                    <span className="text-sm text-blue-600">Optimized</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <span className="text-sm font-medium">Cooling System</span>
                    </div>
                    <span className="text-sm text-orange-600">Active</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prediction" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Prediction Models</CardTitle>
              <CardDescription>Advanced machine learning models for performance forecasting</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <Activity className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">96.2%</div>
                  <div className="text-sm text-blue-600">Weather Prediction Accuracy</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
                  <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-900">98.5%</div>
                  <div className="text-sm text-green-600">Performance Prediction</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
                  <AlertTriangle className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-purple-900">94.8%</div>
                  <div className="text-sm text-purple-600">Anomaly Detection</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Digital Twin Performance Dashboard</CardTitle>
              <CardDescription>Comprehensive performance metrics and system health</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-4 rounded-lg border">
                  <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">99.8%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <Cpu className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">34ms</div>
                  <div className="text-sm text-muted-foreground">Latency</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <BarChart3 className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">156TB</div>
                  <div className="text-sm text-muted-foreground">Data Processed</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <CheckCircle className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">99.2%</div>
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}