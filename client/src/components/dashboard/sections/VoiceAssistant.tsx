import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Play, 
  Square,
  Settings,
  Brain,
  Zap,
  Activity,
  Sun,
  Battery,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Gauge
} from 'lucide-react';

interface VoiceCommand {
  id: string;
  command: string;
  response: string;
  timestamp: Date;
  status: 'success' | 'error' | 'processing';
  action?: string;
}

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false);
  const [location, navigate] = useLocation();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentCommand, setCurrentCommand] = useState('');
  const [commandHistory, setCommandHistory] = useState<VoiceCommand[]>([
    {
      id: '1',
      command: 'Show me the power output for Plant Delhi',
      response: 'Delhi Solar Farm is currently generating 1,245 kW with 92% efficiency.',
      timestamp: new Date(Date.now() - 300000),
      status: 'success',
      action: 'power_query'
    },
    {
      id: '2', 
      command: 'Start maintenance mode for inverter 3',
      response: 'Maintenance mode activated for Inverter 3. System will redirect power flow.',
      timestamp: new Date(Date.now() - 600000),
      status: 'success',
      action: 'maintenance_mode'
    },
    {
      id: '3',
      command: 'What\'s the weather forecast for tomorrow?',
      response: 'Tomorrow: Sunny, 28°C, 15% cloud cover. Expect 95% solar generation capacity.',
      timestamp: new Date(Date.now() - 900000),
      status: 'success',
      action: 'weather_query'
    }
  ]);

  const voiceStats = {
    totalCommands: 1247,
    successRate: 97.8,
    averageResponseTime: 0.8,
    activeLanguages: 12
  };

  const quickCommands = [
    { text: 'Show plant overview', icon: Gauge, category: 'monitoring' },
    { text: 'Check system alerts', icon: AlertTriangle, category: 'alerts' },
    { text: 'Start maintenance mode', icon: Settings, category: 'maintenance' },
    { text: 'Power output report', icon: Zap, category: 'reports' },
    { text: 'Weather conditions', icon: Sun, category: 'weather' },
    { text: 'Battery status', icon: Battery, category: 'storage' }
  ];

  const handleVoiceCommand = (command: string) => {
    const newCommand: VoiceCommand = {
      id: Date.now().toString(),
      command,
      response: 'Processing your request...',
      timestamp: new Date(),
      status: 'processing'
    };
    
    setCommandHistory(prev => [newCommand, ...prev]);
    
    // Simulate AI processing
    setTimeout(() => {
      const responses = [
        'Command executed successfully. Solar plant parameters updated.',
        'I\'ve retrieved the requested information. Here are the details...',
        'Task completed. System is now optimized for current conditions.',
        'Alert acknowledged. Maintenance team has been notified.'
      ];
      
      const updatedCommand = {
        ...newCommand,
        response: responses[Math.floor(Math.random() * responses.length)],
        status: 'success' as const
      };
      
      setCommandHistory(prev => 
        prev.map(cmd => cmd.id === newCommand.id ? updatedCommand : cmd)
      );
    }, 2000);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setCurrentCommand('Listening...');
      // Simulate speech recognition
      setTimeout(() => {
        const sampleCommands = [
          'Show me today\'s energy production',
          'What is the status of all inverters?',
          'Check battery charge levels',
          'Generate performance report'
        ];
        const randomCommand = sampleCommands[Math.floor(Math.random() * sampleCommands.length)];
        setCurrentCommand(randomCommand);
        setIsListening(false);
        handleVoiceCommand(randomCommand);
      }, 3000);
    } else {
      setCurrentCommand('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Mic className="w-8 h-8 text-blue-600" />
            Voice AI Assistant
          </h2>
          <p className="text-muted-foreground">Natural language control for solar plant operations - "Alexa for Solar"</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className={`${isListening ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
            {isListening ? 'Listening...' : 'Ready'}
          </Badge>
          <Button variant="outline" onClick={() => navigate('/dashboard/ai-automation')}>
            ← Back to AI Hub
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Voice Settings
          </Button>
        </div>
      </div>

      {/* Voice Stats */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Total Commands</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{voiceStats.totalCommands.toLocaleString()}</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              All Time
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Success Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{voiceStats.successRate}%</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <CheckCircle className="w-3 h-3 mr-1" />
              Accuracy
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{voiceStats.averageResponseTime}s</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <Clock className="w-3 h-3 mr-1" />
              Average
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Languages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{voiceStats.activeLanguages}</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <Brain className="w-3 h-3 mr-1" />
              Supported
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Voice Control Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600" />
              Voice Control Center
            </CardTitle>
            <CardDescription>Speak naturally to control your solar plant operations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Voice Input Area */}
            <div className="text-center p-8 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Button
                size="lg"
                variant={isListening ? "destructive" : "default"}
                className={`w-20 h-20 rounded-full ${isListening ? 'animate-pulse' : ''}`}
                onClick={toggleListening}
              >
                {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
              </Button>
              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2">
                  {isListening ? 'Listening...' : 'Press to Speak'}
                </h3>
                {currentCommand && (
                  <p className="text-sm text-muted-foreground italic">"{currentCommand}"</p>
                )}
              </div>
            </div>

            {/* Quick Commands */}
            <div>
              <h4 className="font-medium mb-3">Quick Commands</h4>
              <div className="grid gap-2 md:grid-cols-2">
                {quickCommands.map((cmd, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="justify-start h-auto p-3"
                    onClick={() => handleVoiceCommand(cmd.text)}
                  >
                    <cmd.icon className="w-4 h-4 mr-2" />
                    <span className="text-sm">{cmd.text}</span>
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Command History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-green-600" />
              Command History
            </CardTitle>
            <CardDescription>Recent voice interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <div className="space-y-3">
                {commandHistory.map((cmd) => (
                  <div key={cmd.id} className="p-3 rounded-lg border bg-gray-50/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={
                        cmd.status === 'success' ? 'default' : 
                        cmd.status === 'error' ? 'destructive' : 
                        'secondary'
                      } className="text-xs">
                        {cmd.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {cmd.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">"{cmd.command}"</p>
                      <p className="text-xs text-muted-foreground">{cmd.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Voice AI Features */}
      <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-600" />
            Advanced Voice AI Features
          </CardTitle>
          <CardDescription>
            Cutting-edge natural language processing for solar plant management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center p-4 rounded-lg bg-white/50">
              <Mic className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="font-semibold">Multi-language</div>
              <div className="text-sm text-muted-foreground">12 languages supported</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-white/50">
              <Brain className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold">Context Aware</div>
              <div className="text-sm text-muted-foreground">Understands complex queries</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-white/50">
              <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="font-semibold">Real-time Actions</div>
              <div className="text-sm text-muted-foreground">Instant system control</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-white/50">
              <Settings className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <div className="font-semibold">Learning System</div>
              <div className="text-sm text-muted-foreground">Adapts to your voice</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}