import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  Bot, 
  Settings, 
  Zap, 
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Gauge,
  TrendingUp,
  Shield,
  Clock,
  Brain,
  Target,
  Wrench,
  Sun,
  Battery,
  Thermometer
} from 'lucide-react';

export default function AutonomousOperations() {
  const [autonomyLevel, setAutonomyLevel] = useState(89);
  const [location, navigate] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [systemsEnabled, setSystemsEnabled] = useState({
    selfHealing: true,
    autoOptimization: true,
    predictiveMaintenance: true,
    gridBalancing: true,
    thermalManagement: true,
    performanceAdjustment: true
  });

  const autonomousStats = {
    totalOperations: 12847,
    successfulInterventions: 12623,
    timesSaved: 847,
    efficiencyGain: 12.7,
    downTimeReduced: 94.2,
    energyOptimized: 156.8
  };

  const activeOperations = [
    {
      id: '1',
      type: 'Performance Optimization',
      status: 'active',
      description: 'Adjusting panel angles for optimal sunlight capture',
      impact: '+8.5% efficiency',
      startTime: '14:23',
      icon: TrendingUp,
      color: 'green'
    },
    {
      id: '2',
      type: 'Thermal Management',
      status: 'active', 
      description: 'Activating cooling systems for inverter arrays',
      impact: 'Temperature reduced 12°C',
      startTime: '14:15',
      icon: Thermometer,
      color: 'blue'
    },
    {
      id: '3',
      type: 'Grid Balancing',
      status: 'completed',
      description: 'Load redistribution across 3 inverters',
      impact: '+15% stability',
      startTime: '13:45',
      icon: Zap,
      color: 'purple'
    },
    {
      id: '4',
      type: 'Self-Healing',
      status: 'monitoring',
      description: 'Bypass faulty panel in Array C-12',
      impact: 'Maintained 98% capacity',
      startTime: '12:30',
      icon: RefreshCw,
      color: 'orange'
    }
  ];

  const systemModules = [
    {
      name: 'Self-Healing Systems',
      enabled: systemsEnabled.selfHealing,
      description: 'Automatic fault detection and system recovery',
      interventions: 145,
      successRate: 97.8,
      key: 'selfHealing'
    },
    {
      name: 'Auto Optimization',
      enabled: systemsEnabled.autoOptimization,
      description: 'Real-time performance parameter adjustments',
      interventions: 2847,
      successRate: 94.2,
      key: 'autoOptimization'
    },
    {
      name: 'Predictive Maintenance',
      enabled: systemsEnabled.predictiveMaintenance,
      description: 'AI-driven maintenance scheduling',
      interventions: 78,
      successRate: 99.1,
      key: 'predictiveMaintenance'
    },
    {
      name: 'Grid Balancing',
      enabled: systemsEnabled.gridBalancing,
      description: 'Automatic load balancing and grid optimization',
      interventions: 567,
      successRate: 96.4,
      key: 'gridBalancing'
    },
    {
      name: 'Thermal Management',
      enabled: systemsEnabled.thermalManagement,
      description: 'Intelligent cooling system control',
      interventions: 234,
      successRate: 98.9,
      key: 'thermalManagement'
    },
    {
      name: 'Performance Adjustment',
      enabled: systemsEnabled.performanceAdjustment,
      description: 'Dynamic system parameter optimization',
      interventions: 1456,
      successRate: 95.7,
      key: 'performanceAdjustment'
    }
  ];

  // Mutation to toggle autonomous systems
  const toggleSystemMutation = useMutation({
    mutationFn: async (data: { system: string; enabled: boolean }) => {
      const token = localStorage.getItem('volttera_token');
      const response = await apiRequest(
        'POST',
        '/api/autonomous/toggle',
        data,
        { Authorization: `Bearer ${token}` }
      );
      return response.json();
    },
    onSuccess: (data, variables) => {
      toast({
        title: "System Updated",
        description: `${variables.system} has been ${variables.enabled ? 'enabled' : 'disabled'}`
      });
      queryClient.invalidateQueries({ queryKey: ['/api/autonomous/status'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update system. Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleSystemToggle = (key: string) => {
    const newState = !systemsEnabled[key as keyof typeof systemsEnabled];
    setSystemsEnabled(prev => ({
      ...prev,
      [key]: newState
    }));
    
    // Update backend
    toggleSystemMutation.mutate({
      system: key,
      enabled: newState
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Bot className="w-8 h-8 text-green-600" />
            Autonomous Operations
          </h2>
          <p className="text-muted-foreground">Self-healing systems that automatically adjust and optimize solar plant operations</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <Activity className="w-4 h-4 mr-1" />
            {autonomyLevel}% Autonomous
          </Badge>
          <Button variant="outline" onClick={() => navigate('/dashboard/ai-automation')}>
            ← Back to AI Hub
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configure AI
          </Button>
        </div>
      </div>

      {/* Autonomy Overview */}
      <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Total Operations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{autonomousStats.totalOperations.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Bot className="w-3 h-3 mr-1" />
              All Time
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Success Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{((autonomousStats.successfulInterventions / autonomousStats.totalOperations) * 100).toFixed(1)}%</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <CheckCircle className="w-3 h-3 mr-1" />
              Reliability
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Time Saved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{autonomousStats.timesSaved}h</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <Clock className="w-3 h-3 mr-1" />
              This Month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Efficiency Gain</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">+{autonomousStats.efficiencyGain}%</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              vs Manual
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-800">Downtime Reduced</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">{autonomousStats.downTimeReduced}%</div>
            <div className="flex items-center text-xs text-red-600 mt-1">
              <Shield className="w-3 h-3 mr-1" />
              Prevention
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-teal-800">Energy Optimized</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-900">{autonomousStats.energyOptimized} MWh</div>
            <div className="flex items-center text-xs text-teal-600 mt-1">
              <Zap className="w-3 h-3 mr-1" />
              Additional Output
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="operations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="operations">Active Operations</TabsTrigger>
          <TabsTrigger value="systems">System Control</TabsTrigger>
          <TabsTrigger value="learning">AI Learning</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="operations" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-green-600" />
                  Real-time Autonomous Operations
                </CardTitle>
                <CardDescription>Live AI interventions and system adjustments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeOperations.map((operation) => {
                    const IconComponent = operation.icon;
                    return (
                      <div key={operation.id} className="p-4 rounded-lg border bg-gray-50/50">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-${operation.color}-100`}>
                              <IconComponent className={`w-4 h-4 text-${operation.color}-600`} />
                            </div>
                            <div>
                              <div className="font-medium">{operation.type}</div>
                              <div className="text-sm text-muted-foreground">{operation.description}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant={
                              operation.status === 'active' ? 'default' :
                              operation.status === 'completed' ? 'secondary' : 'outline'
                            }>
                              {operation.status}
                            </Badge>
                            <div className="text-xs text-muted-foreground mt-1">
                              {operation.startTime}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-green-600 font-medium">{operation.impact}</span>
                          {operation.status === 'active' && (
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                              <span className="text-muted-foreground">Processing...</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-blue-600" />
                  Autonomy Level
                </CardTitle>
                <CardDescription>Current system automation percentage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-900 mb-2">{autonomyLevel}%</div>
                  <Progress value={autonomyLevel} className="h-3" />
                  <div className="text-sm text-muted-foreground mt-2">
                    Fully Autonomous Operations
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Self-Healing</span>
                    <span className="font-medium">97%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Optimization</span>
                    <span className="font-medium">94%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Maintenance</span>
                    <span className="font-medium">89%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Grid Management</span>
                    <span className="font-medium">96%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="systems" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {systemModules.map((module) => (
              <Card key={module.key}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{module.name}</CardTitle>
                      <CardDescription>{module.description}</CardDescription>
                    </div>
                    <Switch
                      checked={module.enabled}
                      onCheckedChange={() => handleSystemToggle(module.key)}
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Interventions</div>
                        <div className="font-semibold">{module.interventions.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Success Rate</div>
                        <div className="font-semibold">{module.successRate}%</div>
                      </div>
                    </div>
                    <Progress value={module.successRate} className="h-2" />
                    
                    {module.enabled ? (
                      <div className="flex items-center gap-2 text-sm text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        System Active & Monitoring
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <AlertTriangle className="w-4 h-4" />
                        System Disabled
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="learning" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-600" />
                AI Learning & Adaptation
              </CardTitle>
              <CardDescription>How the autonomous systems learn and improve over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
                  <Brain className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-purple-900">47,892</div>
                  <div className="text-sm text-purple-600">Learning Data Points</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <Target className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">96.7%</div>
                  <div className="text-sm text-blue-600">Prediction Accuracy</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
                  <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-900">+23%</div>
                  <div className="text-sm text-green-600">Performance Improvement</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Autonomous Operations Performance Dashboard</CardTitle>
              <CardDescription>Comprehensive metrics on autonomous system effectiveness</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-4 rounded-lg border">
                  <RefreshCw className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">99.7%</div>
                  <div className="text-sm text-muted-foreground">System Uptime</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <Zap className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">0.8s</div>
                  <div className="text-sm text-muted-foreground">Response Time</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <Shield className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">98.3%</div>
                  <div className="text-sm text-muted-foreground">Issue Resolution</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <Target className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">94.1%</div>
                  <div className="text-sm text-muted-foreground">Optimization Success</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}