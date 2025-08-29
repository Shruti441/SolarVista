import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Cpu, 
  Router, 
  Satellite, 
  Eye, 
  Lock,
  Zap,
  Activity,
  Shield,
  TrendingUp,
  Settings,
  MonitorSpeaker,
  Gauge,
  Brain,
  Target,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

export default function TechnologyStack() {
  const [selectedTech, setSelectedTech] = useState<string>('edge');

  const techMetrics = {
    edgeComputing: {
      nodesActive: 47,
      latency: 12,
      processingPower: 85.7,
      dataProcessed: 156.8
    },
    iotIntegration: {
      connectedDevices: 12847,
      networkUptime: 99.7,
      dataPoints: 47892,
      signalStrength: 94.2
    },
    arFeatures: {
      activeUsers: 234,
      arSessions: 1567,
      accuracyRate: 97.3,
      issuesResolved: 89
    },
    quantumReady: {
      qubits: 127,
      coherenceTime: 0.45,
      gateFidelity: 99.2,
      algorithmOptimizations: 15
    },
    security: {
      threatsBlocked: 15678,
      vulnerabilitiesFixed: 23,
      securityScore: 98.7,
      encryptionLevel: 256
    }
  };

  const performanceData = [
    { time: '00:00', edge: 12, iot: 45, ar: 8, quantum: 2, security: 95 },
    { time: '06:00', edge: 8, iot: 67, ar: 15, quantum: 4, security: 96 },
    { time: '12:00', edge: 6, iot: 89, ar: 32, quantum: 8, security: 97 },
    { time: '18:00', edge: 10, iot: 72, ar: 28, quantum: 6, security: 98 },
    { time: '24:00', edge: 14, iot: 54, ar: 12, quantum: 3, security: 97 }
  ];

  const technologies = [
    {
      id: 'edge',
      name: 'Edge Computing',
      description: 'Ultra-low latency on-site processing',
      status: 'active',
      performance: 95.7,
      icon: Router,
      color: 'blue',
      metrics: {
        'Processing Speed': '85.7 TFLOPS',
        'Latency': '12ms average', 
        'Active Nodes': '47 locations',
        'Data Processed': '156.8 TB/day'
      }
    },
    {
      id: 'iot',
      name: '5G/IoT Integration',
      description: 'Next-generation sensor networks',
      status: 'active',
      performance: 94.2,
      icon: Satellite,
      color: 'green',
      metrics: {
        'Connected Devices': '12,847 sensors',
        'Network Uptime': '99.7%',
        'Data Points': '47,892/hour',
        'Signal Strength': '94.2 dBm'
      }
    },
    {
      id: 'ar',
      name: 'Augmented Reality',
      description: 'AR-guided maintenance and troubleshooting',
      status: 'active',
      performance: 97.3,
      icon: Eye,
      color: 'purple',
      metrics: {
        'Active Users': '234 technicians',
        'AR Sessions': '1,567/month',
        'Accuracy Rate': '97.3%',
        'Issues Resolved': '89% success rate'
      }
    },
    {
      id: 'quantum',
      name: 'Quantum Computing',
      description: 'Quantum optimization algorithms',
      status: 'beta',
      performance: 78.9,
      icon: Cpu,
      color: 'orange',
      metrics: {
        'Qubits Available': '127 qubits',
        'Coherence Time': '0.45ms',
        'Gate Fidelity': '99.2%',
        'Optimizations': '15 algorithms'
      }
    },
    {
      id: 'security',
      name: 'Digital Security Suite',
      description: 'Cybersecurity for critical infrastructure',
      status: 'active',
      performance: 98.7,
      icon: Lock,
      color: 'red',
      metrics: {
        'Threats Blocked': '15,678/month',
        'Vulnerabilities': '23 fixed',
        'Security Score': '98.7/100',
        'Encryption': '256-bit AES'
      }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600" />
            Cutting-edge Technology Stack
          </h2>
          <p className="text-muted-foreground">Edge computing, 5G/IoT, AR, quantum computing, and cybersecurity for technical superiority</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <Shield className="w-4 h-4 mr-1" />
            All Systems Operational
          </Badge>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Tech Config
          </Button>
        </div>
      </div>

      {/* Technology Overview */}
      <div className="grid gap-6 md:grid-cols-5">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Edge Nodes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{techMetrics.edgeComputing.nodesActive}</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <Router className="w-3 h-3 mr-1" />
              Active Locations
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">IoT Devices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{techMetrics.iotIntegration.connectedDevices.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Satellite className="w-3 h-3 mr-1" />
              Connected
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">AR Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{techMetrics.arFeatures.activeUsers}</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <Eye className="w-3 h-3 mr-1" />
              Technicians
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Quantum Qubits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{techMetrics.quantumReady.qubits}</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <Cpu className="w-3 h-3 mr-1" />
              Available
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-800">Security Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">{techMetrics.security.securityScore}%</div>
            <div className="flex items-center text-xs text-red-600 mt-1">
              <Lock className="w-3 h-3 mr-1" />
              Protection Level
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Technology Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
          <TabsTrigger value="quantum">Quantum Computing</TabsTrigger>
          <TabsTrigger value="security">Security Suite</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technologies.map((tech) => {
              const IconComponent = tech.icon;
              return (
                <Card key={tech.id} className={`hover:shadow-lg transition-all duration-200 cursor-pointer ${
                  selectedTech === tech.id ? 'ring-2 ring-blue-500' : ''
                }`} onClick={() => setSelectedTech(tech.id)}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-${tech.color}-100`}>
                          <IconComponent className={`w-5 h-5 text-${tech.color}-600`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{tech.name}</CardTitle>
                          <CardDescription>{tech.description}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={tech.status === 'active' ? 'default' : 'secondary'}>
                        {tech.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Performance</span>
                        <span className="text-sm text-muted-foreground">{tech.performance}%</span>
                      </div>
                      <Progress value={tech.performance} className="h-2" />
                      
                      <div className="space-y-2 mt-4">
                        {Object.entries(tech.metrics).map(([key, value]) => (
                          <div key={key} className="flex justify-between text-xs">
                            <span className="text-muted-foreground">{key}:</span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                Real-time Technology Performance
              </CardTitle>
              <CardDescription>System performance metrics across all technology components</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="edge" stroke="#3b82f6" strokeWidth={2} name="Edge Latency (ms)" />
                  <Line type="monotone" dataKey="iot" stroke="#10b981" strokeWidth={2} name="IoT Load (%)" />
                  <Line type="monotone" dataKey="ar" stroke="#8b5cf6" strokeWidth={2} name="AR Sessions" />
                  <Line type="monotone" dataKey="security" stroke="#ef4444" strokeWidth={2} name="Security Score" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quantum" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-orange-600" />
                Quantum Computing Integration
              </CardTitle>
              <CardDescription>Next-generation quantum algorithms for optimization problems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold mb-3">Quantum Metrics</h4>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Qubit Coherence</span>
                        <span className="text-sm font-medium">{techMetrics.quantumReady.coherenceTime}ms</span>
                      </div>
                      <Progress value={(techMetrics.quantumReady.coherenceTime / 1) * 100} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Gate Fidelity</span>
                        <span className="text-sm font-medium">{techMetrics.quantumReady.gateFidelity}%</span>
                      </div>
                      <Progress value={techMetrics.quantumReady.gateFidelity} className="h-2" />
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3">Quantum Applications</h4>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-orange-50 border border-orange-200">
                      <div className="font-medium text-orange-800">Portfolio Optimization</div>
                      <div className="text-sm text-orange-600">+15% improved investment returns</div>
                    </div>
                    <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                      <div className="font-medium text-blue-800">Grid Load Balancing</div>
                      <div className="text-sm text-blue-600">Real-time demand optimization</div>
                    </div>
                    <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                      <div className="font-medium text-green-800">Weather Prediction</div>
                      <div className="text-sm text-green-600">72-hour accuracy improvement</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-600" />
                  Threat Protection
                </CardTitle>
                <CardDescription>Real-time cybersecurity monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-800">Threats Blocked</span>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-900">
                      {techMetrics.security.threatsBlocked.toLocaleString()}
                    </div>
                    <div className="text-sm text-green-600">This month</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-gray-50">
                      <div className="text-lg font-bold">{techMetrics.security.vulnerabilitiesFixed}</div>
                      <div className="text-sm text-muted-foreground">Vulnerabilities Fixed</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-gray-50">
                      <div className="text-lg font-bold">{techMetrics.security.encryptionLevel}-bit</div>
                      <div className="text-sm text-muted-foreground">Encryption Level</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-blue-600" />
                  Security Dashboard
                </CardTitle>
                <CardDescription>Critical infrastructure protection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Overall Security Score</span>
                      <span className="text-sm font-medium">{techMetrics.security.securityScore}%</span>
                    </div>
                    <Progress value={techMetrics.security.securityScore} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Network Security</span>
                      <span className="font-medium text-green-600">Secure</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Data Encryption</span>
                      <span className="font-medium text-green-600">Active</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Access Control</span>
                      <span className="font-medium text-green-600">Verified</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Intrusion Detection</span>
                      <span className="font-medium text-green-600">Monitoring</span>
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