import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { 
  Sparkles, 
  LayoutDashboard, 
  Trophy, 
  MessageCircle,
  Video,
  Smartphone,
  Users,
  Target,
  TrendingUp,
  Settings,
  Heart,
  Star,
  Award,
  Clock,
  Zap,
  Brain,
  CheckCircle,
  Play
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function CustomerExperience() {
  const [gamificationEnabled, setGamificationEnabled] = useState(true);
  const [personalizedDashboard, setPersonalizedDashboard] = useState(true);

  const experienceMetrics = {
    userSatisfaction: 97.3,
    engagementRate: 89.7,
    activeUsers: 45620,
    averageSessionTime: 847,
    completedAchievements: 15640,
    communityMembers: 12890
  };

  const engagementData = [
    { month: 'Jan', satisfaction: 92, engagement: 85, retention: 88 },
    { month: 'Feb', satisfaction: 94, engagement: 87, retention: 90 },
    { month: 'Mar', satisfaction: 95, engagement: 88, retention: 91 },
    { month: 'Apr', satisfaction: 96, engagement: 89, retention: 92 },
    { month: 'May', satisfaction: 97, engagement: 90, retention: 94 },
    { month: 'Jun', satisfaction: 97, engagement: 90, retention: 95 }
  ];

  const achievements = [
    {
      title: 'Energy Efficiency Master',
      description: 'Achieved 95%+ efficiency for 30 consecutive days',
      users: 1250,
      icon: Target,
      color: 'green',
      points: 500
    },
    {
      title: 'Carbon Neutral Champion',
      description: 'Offset 10,000 kg of CO₂ emissions',
      users: 890,
      icon: Sparkles,
      color: 'blue',
      points: 1000
    },
    {
      title: 'Community Leader',
      description: 'Helped 50+ community members',
      users: 340,
      icon: Users,
      color: 'purple',
      points: 750
    },
    {
      title: 'Innovation Pioneer',
      description: 'First to adopt 5 new features',
      users: 156,
      icon: Brain,
      color: 'orange',
      points: 1500
    }
  ];

  const userPersona = [
    { type: 'Plant Manager', percentage: 35, color: '#10b981' },
    { type: 'Technician', percentage: 28, color: '#3b82f6' },
    { type: 'Executive', percentage: 20, color: '#8b5cf6' },
    { type: 'Analyst', percentage: 17, color: '#f59e0b' }
  ];

  const socialFeatures = [
    {
      feature: 'Community Forums',
      active: true,
      users: 8950,
      engagement: 84.7,
      description: 'Technical discussions and best practices'
    },
    {
      feature: 'Knowledge Sharing',
      active: true,
      users: 6730,
      engagement: 76.3,
      description: 'User-generated content and tutorials'
    },
    {
      feature: 'Expert Network',
      active: true,
      users: 3420,
      engagement: 91.2,
      description: 'Connect with industry professionals'
    },
    {
      feature: 'Live Events',
      active: true,
      users: 2150,
      engagement: 88.9,
      description: 'Webinars and virtual conferences'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-purple-600" />
            Customer Experience Revolution
          </h2>
          <p className="text-muted-foreground">Netflix-level user experience with personalized dashboards, gamification, and social features</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            <Heart className="w-4 h-4 mr-1" />
            {experienceMetrics.userSatisfaction}% Satisfaction
          </Badge>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Experience Config
          </Button>
        </div>
      </div>

      {/* Experience Overview */}
      <div className="grid gap-6 md:grid-cols-6">
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">User Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{experienceMetrics.userSatisfaction}%</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <Heart className="w-3 h-3 mr-1" />
              Industry Leading
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Engagement Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{experienceMetrics.engagementRate}%</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              Monthly Active
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{experienceMetrics.activeUsers.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Users className="w-3 h-3 mr-1" />
              Daily Active
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Session Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{Math.floor(experienceMetrics.averageSessionTime / 60)}m</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <Clock className="w-3 h-3 mr-1" />
              Avg Session
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-teal-800">Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-900">{experienceMetrics.completedAchievements.toLocaleString()}</div>
            <div className="flex items-center text-xs text-teal-600 mt-1">
              <Trophy className="w-3 h-3 mr-1" />
              Unlocked
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-indigo-800">Community</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-indigo-900">{experienceMetrics.communityMembers.toLocaleString()}</div>
            <div className="flex items-center text-xs text-indigo-600 mt-1">
              <MessageCircle className="w-3 h-3 mr-1" />
              Members
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="personalized" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personalized">Personalized Dashboards</TabsTrigger>
          <TabsTrigger value="gamification">Gamification</TabsTrigger>
          <TabsTrigger value="social">Social Community</TabsTrigger>
          <TabsTrigger value="video">Video Support</TabsTrigger>
          <TabsTrigger value="pwa">Progressive Web App</TabsTrigger>
        </TabsList>

        <TabsContent value="personalized" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LayoutDashboard className="w-5 h-5 text-blue-600" />
                  AI-Customized Interfaces
                </CardTitle>
                <CardDescription>Personalized dashboards for each user type and preference</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={userPersona}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="percentage"
                    >
                      {userPersona.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {userPersona.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span>{item.type} ({item.percentage}%)</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  Personalization Settings
                </CardTitle>
                <CardDescription>AI-driven customization options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">AI Dashboard</div>
                    <div className="text-sm text-muted-foreground">Auto-customize layout</div>
                  </div>
                  <Switch
                    checked={personalizedDashboard}
                    onCheckedChange={setPersonalizedDashboard}
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Personalization Score</span>
                    <span className="font-medium">94.7%</span>
                  </div>
                  <Progress value={94.7} className="h-2" />
                </div>
                
                <div className="text-sm space-y-1">
                  <div>• Custom widget arrangement</div>
                  <div>• Adaptive color themes</div>
                  <div>• Role-based content</div>
                  <div>• Learning user preferences</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="gamification" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-gold-600" />
                      Achievement System
                    </CardTitle>
                    <CardDescription>Efficiency improvements through gamification</CardDescription>
                  </div>
                  <Switch
                    checked={gamificationEnabled}
                    onCheckedChange={setGamificationEnabled}
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => {
                    const IconComponent = achievement.icon;
                    return (
                      <div key={index} className="p-4 rounded-lg border bg-gray-50/50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-${achievement.color}-100`}>
                              <IconComponent className={`w-5 h-5 text-${achievement.color}-600`} />
                            </div>
                            <div>
                              <div className="font-medium">{achievement.title}</div>
                              <div className="text-sm text-muted-foreground">{achievement.description}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-green-600">{achievement.points} pts</div>
                            <div className="text-sm text-muted-foreground">{achievement.users} users</div>
                          </div>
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
                  <Award className="w-5 h-5 text-orange-600" />
                  Leaderboard
                </CardTitle>
                <CardDescription>Top performers this month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-gold-50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold-100 flex items-center justify-center">
                      <span className="text-gold-600 font-bold">1</span>
                    </div>
                    <div>
                      <div className="font-medium">Delhi Solar Farm</div>
                      <div className="text-sm text-muted-foreground">15,840 points</div>
                    </div>
                  </div>
                  <Trophy className="w-5 h-5 text-gold-600" />
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-600 font-bold">2</span>
                    </div>
                    <div>
                      <div className="font-medium">Mumbai Industrial</div>
                      <div className="text-sm text-muted-foreground">14,230 points</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-600 font-bold">3</span>
                    </div>
                    <div>
                      <div className="font-medium">Bangalore Tech Park</div>
                      <div className="text-sm text-muted-foreground">13,650 points</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-blue-600" />
                Social Community Platform
              </CardTitle>
              <CardDescription>Connect, share, and learn from the solar community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {socialFeatures.map((feature, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold">{feature.feature}</div>
                          <div className="text-sm text-muted-foreground">{feature.description}</div>
                        </div>
                        <Badge variant={feature.active ? 'default' : 'secondary'}>
                          {feature.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Users:</span>
                          <span className="font-medium">{feature.users.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Engagement:</span>
                          <span className="font-medium">{feature.engagement}%</span>
                        </div>
                        <Progress value={feature.engagement} className="h-1" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="video" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="w-5 h-5 text-red-600" />
                Embedded Video Support
              </CardTitle>
              <CardDescription>Real-time video calls and remote support capabilities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-red-50 to-red-100">
                  <Video className="w-8 h-8 text-red-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-red-900">1,247</div>
                  <div className="text-sm text-red-600">Video Calls This Month</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">4.2</div>
                  <div className="text-sm text-blue-600">Avg Rating (5.0)</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-900">94.2%</div>
                  <div className="text-sm text-green-600">Issue Resolution Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pwa" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-green-600" />
                Progressive Web App
              </CardTitle>
              <CardDescription>Offline-first mobile experience with app-like functionality</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-4 rounded-lg border">
                  <Play className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">99.2%</div>
                  <div className="text-sm text-muted-foreground">Offline Capability</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <Zap className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">1.2s</div>
                  <div className="text-sm text-muted-foreground">Load Time</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <Smartphone className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">78%</div>
                  <div className="text-sm text-muted-foreground">Mobile Users</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <Star className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">4.8/5</div>
                  <div className="text-sm text-muted-foreground">App Store Rating</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}