import React, { useState, useRef } from 'react';
import { useLocation } from 'wouter';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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
  Gauge,
  Send,
  User,
  MessageSquare,
  BarChart3,
  Shield,
  Clock
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIAutomation() {
  const [location, navigate] = useLocation();
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const automationStats = {
    digitalTwinsActive: 12,
    autonomousOperations: 89,
    visionInspections: 156,
    voiceCommands: 234,
    gridOptimizations: 45
  };

  // Get real-time predictive maintenance data
  const { data: predictiveData } = useQuery({
    queryKey: ['/api/predictive-maintenance/insights'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/predictive-maintenance/insights', undefined, {
        Authorization: `Bearer ${token}`
      });
      return await res.json();
    },
    refetchInterval: 60000 // Refresh every minute
  });

  // Send chat message to AI
  const sendChatMessage = useMutation({
    mutationFn: async (message: string) => {
      const token = localStorage.getItem('volttera_token');
      const response = await apiRequest(
        'POST',
        '/api/chatbot/message',
        { message, sessionId: 'ai-automation-' + Date.now() },
        { Authorization: `Bearer ${token}` }
      );
      return response.json();
    },
    onSuccess: (response, message) => {
      const userMessage: ChatMessage = {
        id: 'user-' + Date.now(),
        role: 'user',
        content: message,
        timestamp: new Date()
      };
      
      const aiMessage: ChatMessage = {
        id: 'ai-' + Date.now(),
        role: 'assistant',
        content: response.response || 'AI analysis complete.',
        timestamp: new Date()
      };
      
      setChatMessages(prev => [...prev, userMessage, aiMessage]);
      setIsTyping(false);
    },
    onError: () => {
      setIsTyping(false);
      toast({
        title: "Error",
        description: "Failed to send message to AI assistant",
        variant: "destructive"
      });
    }
  });

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    setIsTyping(true);
    sendChatMessage.mutate(chatInput);
    setChatInput('');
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
      id: 'autonomous',
      name: 'Autonomous Operations',
      status: 'active',
      accuracy: 96.2,
      description: 'Self-healing plant operations',
      icon: Activity,
      color: 'green'
    },
    {
      id: 'vision',
      name: 'Computer Vision',
      status: 'active',
      accuracy: 94.8,
      description: 'AI-powered visual inspections',
      icon: Eye,
      color: 'purple'
    },
    {
      id: 'voice',
      name: 'Voice AI Assistant',
      status: 'active',
      accuracy: 97.1,
      description: 'Natural language plant control',
      icon: Mic,
      color: 'orange'
    },
    {
      id: 'grid',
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
            <Card 
              key={system.id} 
              className="hover:shadow-lg transition-all duration-200 cursor-pointer group"
              onClick={() => navigate(`/dashboard/ai-automation/${system.id}`)}
            >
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
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Monitor action
                      }}
                    >
                      <Gauge className="w-4 h-4 mr-1" />
                      Monitor
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Optimize action
                      }}
                    >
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

      {/* AI Assistant & Predictive Intelligence */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* AI Assistant Chat */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-blue-600" />
              AI Risk Assistant
            </CardTitle>
            <CardDescription>
              Ask questions about plant performance, risks, and optimization opportunities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ScrollArea className="h-64 p-4 rounded-lg bg-white/50 border">
              <div className="space-y-3">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    <Brain className="w-12 h-12 mx-auto mb-3 text-blue-400" />
                    <p>Start a conversation with your AI assistant</p>
                    <p className="text-sm">Try: "What are the current risk factors?"</p>
                  </div>
                ) : (
                  chatMessages.map((msg) => (
                    <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-lg ${
                        msg.role === 'user' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white border border-gray-200'
                      }`}>
                        <p className="text-sm">{msg.content}</p>
                        <span className="text-xs opacity-70">
                          {msg.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))
                )}
                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="bg-white border border-gray-200 p-3 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
            
            <div className="flex gap-2">
              <Input
                placeholder="Ask AI about risks, performance, maintenance..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
                disabled={isTyping}
              />
              <Button onClick={handleSendMessage} disabled={isTyping || !chatInput.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {[
                "What are current risk factors?",
                "Show performance trends",
                "Maintenance recommendations",
                "Weather impact analysis"
              ].map((question) => (
                <Button
                  key={question}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setChatInput(question);
                    setTimeout(() => handleSendMessage(), 100);
                  }}
                  className="text-xs"
                >
                  {question}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Predictive Intelligence Panel */}
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-purple-600" />
              Predictive Intelligence
            </CardTitle>
            <CardDescription>AI-powered insights and predictions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-white/50 border border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  <span className="font-medium text-sm">Risk Prediction</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  High probability of equipment maintenance needed in Delhi Plant within 7 days
                </p>
              </div>
              
              <div className="p-3 rounded-lg bg-white/50 border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="font-medium text-sm">Performance Forecast</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Expected 15% efficiency gain with optimal panel angle adjustments
                </p>
              </div>
              
              <div className="p-3 rounded-lg bg-white/50 border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-4 h-4 text-blue-500" />
                  <span className="font-medium text-sm">Market Intelligence</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Energy prices will peak at 2 PM - recommend battery discharge
                </p>
              </div>
            </div>
            
            <Button className="w-full" size="sm">
              <Brain className="w-4 h-4 mr-2" />
              View Full AI Report
            </Button>
          </CardContent>
        </Card>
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