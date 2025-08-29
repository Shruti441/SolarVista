import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  Brain, 
  Send, 
  Bot, 
  User, 
  AlertTriangle, 
  TrendingUp,
  TrendingDown,
  Zap,
  Battery,
  Cloud,
  RefreshCw,
  Trash2,
  Copy,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  plantId?: string;
  riskScore?: number;
  recommendations?: string[];
}

interface RiskAnalysis {
  overallRisk: 'low' | 'medium' | 'high' | 'critical';
  riskScore: number;
  factors: {
    performance: number;
    weather: number;
    maintenance: number;
    equipment: number;
  };
  recommendations: string[];
  urgentActions: string[];
}

interface ChatResponse {
  response: string;
  riskAnalysis?: RiskAnalysis;
  recommendations: string[];
  confidence: number;
}

const getRiskColor = (risk: string) => {
  switch (risk) {
    case 'low': return 'bg-green-100 text-green-800 border-green-200';
    case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'critical': return 'bg-red-100 text-red-800 border-red-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const suggestedQuestions = [
  "What are the current risk factors for my solar plants?",
  "Analyze the performance trends for the past month",
  "What maintenance actions should I prioritize?",
  "How might weather conditions affect plant performance this week?",
  "Show me equipment health predictions",
  "Which plants need immediate attention?"
];

export default function AIChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [sessionId] = useState(() => `session_${Date.now()}`);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Get conversation history
  const { data: historyData } = useQuery({
    queryKey: ['/api/chatbot/history', sessionId],
    enabled: false // Start with fresh conversation
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (data: { message: string; plantId?: string }) => {
      const token = localStorage.getItem('volttera_token');
      const headers: Record<string, string> = {};
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await apiRequest(
        'POST',
        '/api/chatbot/message',
        {
          message: data.message,
          sessionId,
          plantId: data.plantId
        },
        headers
      );
      
      return await response.json() as ChatResponse;
    },
    onSuccess: (response, variables) => {
      // Add user message
      const userMessage: ChatMessage = {
        id: `user_${Date.now()}`,
        role: 'user',
        content: variables.message,
        timestamp: new Date()
      };

      // Add AI response
      const aiMessage: ChatMessage = {
        id: `ai_${Date.now()}`,
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
        riskScore: response.riskAnalysis?.riskScore,
        recommendations: response.recommendations
      };

      setMessages(prev => [...prev, userMessage, aiMessage]);
      setIsTyping(false);
      setInputMessage('');
    },
    onError: (error) => {
      setIsTyping(false);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Clear conversation mutation
  const clearConversationMutation = useMutation({
    mutationFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const headers: Record<string, string> = {};
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await apiRequest(
        'DELETE',
        `/api/chatbot/history/${sessionId}`,
        undefined,
        headers
      );
      
      return await response.json();
    },
    onSuccess: () => {
      setMessages([]);
      toast({
        title: "Conversation Cleared",
        description: "Chat history has been cleared."
      });
    }
  });

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || sendMessageMutation.isPending) return;

    setIsTyping(true);
    sendMessageMutation.mutate({ message: inputMessage.trim() });
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Message copied to clipboard."
    });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: 'welcome',
        role: 'assistant',
        content: `Hello! I'm your AI Risk Prediction Assistant for Volttera RMS. I can help you:

• Analyze solar plant performance and identify potential risks
• Provide maintenance recommendations based on current data
• Predict equipment failures and suggest preventive actions
• Assess weather impact on plant performance
• Offer insights on optimization opportunities

Ask me anything about your solar plants, or choose from the suggested questions below!`,
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Risk Prediction Chatbot</h1>
          <p className="text-muted-foreground">
            Get intelligent insights and risk analysis for your solar plants
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            <Brain className="w-3 h-3 mr-1" />
            AI-Powered
          </Badge>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => clearConversationMutation.mutate()}
            disabled={clearConversationMutation.isPending}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Chat
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50">
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-blue-600" />
                Conversation
              </CardTitle>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white flex-shrink-0">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}
                      
                      <div className={`max-w-[80%] ${message.role === 'user' ? 'order-1' : ''}`}>
                        <div className={`rounded-lg p-3 ${
                          message.role === 'user'
                            ? 'bg-blue-600 text-white ml-auto'
                            : 'bg-gray-100 dark:bg-gray-800'
                        }`}>
                          <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                          
                          {/* Risk Score Badge */}
                          {message.riskScore && (
                            <div className="mt-2">
                              <Badge className={`text-xs ${
                                message.riskScore > 75 ? 'bg-red-100 text-red-800' :
                                message.riskScore > 50 ? 'bg-orange-100 text-orange-800' :
                                message.riskScore > 25 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                Risk Score: {message.riskScore}/100
                              </Badge>
                            </div>
                          )}
                          
                          {/* Recommendations */}
                          {message.recommendations && message.recommendations.length > 0 && (
                            <div className="mt-2 space-y-1">
                              <p className="text-xs font-medium opacity-75">Recommendations:</p>
                              {message.recommendations.slice(0, 3).map((rec, idx) => (
                                <div key={idx} className="text-xs opacity-90 flex items-start gap-1">
                                  <TrendingUp className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                  {rec}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-xs text-muted-foreground">
                            {message.timestamp.toLocaleTimeString()}
                          </span>
                          {message.role === 'assistant' && (
                            <div className="flex items-center gap-1 ml-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() => copyToClipboard(message.content)}
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                              >
                                <ThumbsUp className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                              >
                                <ThumbsDown className="w-3 h-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {message.role === 'user' && (
                        <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white flex-shrink-0">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
              
              {/* Input */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Ask me about solar plant risks, maintenance needs, or performance analysis..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="min-h-[40px] max-h-[120px] resize-none"
                    disabled={sendMessageMutation.isPending}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || sendMessageMutation.isPending}
                    className="self-end"
                  >
                    {sendMessageMutation.isPending ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Suggested Questions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Suggested Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full text-left justify-start h-auto p-3 text-sm"
                  onClick={() => handleSuggestedQuestion(question)}
                  disabled={sendMessageMutation.isPending}
                >
                  {question}
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleSuggestedQuestion("Generate a comprehensive risk report for all plants")}
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Risk Assessment
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleSuggestedQuestion("What maintenance tasks are due this week?")}
              >
                <Zap className="w-4 h-4 mr-2" />
                Maintenance Schedule
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleSuggestedQuestion("Analyze current weather impact on performance")}
              >
                <Cloud className="w-4 h-4 mr-2" />
                Weather Impact
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleSuggestedQuestion("Show equipment health predictions")}
              >
                <Battery className="w-4 h-4 mr-2" />
                Equipment Health
              </Button>
            </CardContent>
          </Card>

          {/* AI Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Model Status</span>
                  <Badge className="bg-green-100 text-green-800">Online</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Data Sources</span>
                  <Badge className="bg-blue-100 text-blue-800">5 Connected</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Confidence</span>
                  <Badge className="bg-purple-100 text-purple-800">94%</Badge>
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}