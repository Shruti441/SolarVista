import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Bot, 
  Cpu, 
  Activity, 
  Eye, 
  Mic, 
  Zap, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Brain,
  Sparkles,
  Gauge
} from 'lucide-react';

export default function AIAutomation() {
  const automationStats = {
    digitalTwinsActive: 12,
    autonomousOperations: 89,
    visionInspections: 156,
    voiceCommands: 234,
    gridOptimizations: 45
  };

  const aiSystems = [
    {
      id: 'digital-twin',
      name: 'Digital Twin Technology',
      status: 'active',
      accuracy: 98.5,
      description: 'Virtual replicas for scenario modeling',
      icon: Cpu,
      color: 'blue'
    },
    {
      id: 'autonomous-ops',
      name: 'Autonomous Operations',
      status: 'active',
      accuracy: 96.2,
      description: 'Self-healing plant operations',
      icon: Activity,
      color: 'green'
    },
    {
      id: 'computer-vision',
      name: 'Computer Vision',
      status: 'active',
      accuracy: 94.8,
      description: 'AI-powered visual inspections',
      icon: Eye,
      color: 'purple'
    },
    {
      id: 'voice-assistant',
      name: 'Voice AI Assistant',
      status: 'active',
      accuracy: 97.1,
      description: 'Natural language plant control',
      icon: Mic,
      color: 'orange'
    },
    {
      id: 'grid-integration',
      name: 'Grid Integration AI',
      status: 'active',
      accuracy: 95.7,
      description: 'Smart grid optimization',
      icon: Zap,
      color: 'yellow'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Bot className="w-8 h-8 text-blue-600" />
            AI Automation Hub
          </h2>
          <p className="text-muted-foreground">Next-generation AI systems for autonomous solar plant operations</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="w-4 h-4 mr-1" />
            All Systems Online
          </Badge>
          <Button variant="outline">
            <Brain className="w-4 h-4 mr-2" />
            AI Training Center
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-6 md:grid-cols-5">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Digital Twins</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{automationStats.digitalTwinsActive}</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              Active Models
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Autonomous Operations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{automationStats.autonomousOperations}%</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Activity className="w-3 h-3 mr-1" />
              Automation Level
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Vision Inspections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{automationStats.visionInspections}</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <Eye className="w-3 h-3 mr-1" />
              This Month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Voice Commands</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{automationStats.voiceCommands}</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <Mic className="w-3 h-3 mr-1" />
              Last 30 Days
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-yellow-800">Grid Optimizations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-900">{automationStats.gridOptimizations}</div>
            <div className="flex items-center text-xs text-yellow-600 mt-1">
              <Zap className="w-3 h-3 mr-1" />
              Today
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Systems Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {aiSystems.map((system) => {
          const IconComponent = system.icon;
          return (
            <Card key={system.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-${system.color}-100`}>
                      <IconComponent className={`w-5 h-5 text-${system.color}-600`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                        {system.name}
                      </CardTitle>
                      <CardDescription>{system.description}</CardDescription>
                    </div>
                  </div>
                  <Badge variant={system.status === 'active' ? 'default' : 'secondary'}>
                    {system.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">AI Accuracy</span>
                    <span className="text-sm text-muted-foreground">{system.accuracy}%</span>
                  </div>
                  <Progress value={system.accuracy} className="h-2" />
                  
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Gauge className="w-4 h-4 mr-1" />
                      Monitor
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Sparkles className="w-4 h-4 mr-1" />
                      Optimize
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* AI Learning Center */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-indigo-600" />
            AI Learning & Training Center
          </CardTitle>
          <CardDescription>
            Advanced machine learning models continuously improving system performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 rounded-lg bg-white/50">
              <div className="text-2xl font-bold text-indigo-900">24/7</div>
              <div className="text-sm text-indigo-600">Continuous Learning</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-white/50">
              <div className="text-2xl font-bold text-indigo-900">99.2%</div>
              <div className="text-sm text-indigo-600">Model Accuracy</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-white/50">
              <div className="text-2xl font-bold text-indigo-900">156TB</div>
              <div className="text-sm text-indigo-600">Training Data</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}