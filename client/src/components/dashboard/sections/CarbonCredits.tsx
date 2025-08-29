import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Leaf, 
  Coins, 
  TrendingUp, 
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  FileText,
  Shield,
  Globe,
  BarChart3,
  DollarSign,
  Recycle,
  CheckCircle,
  Clock,
  Target
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

export default function CarbonCredits() {
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('month');

  const carbonStats = {
    totalCreditsGenerated: 15847,
    creditsAvailable: 12340,
    creditsSold: 3507,
    totalRevenue: 875250,
    averagePrice: 24.95,
    co2Offset: 15847000
  };

  const creditHistory = [
    { month: 'Jan', generated: 1250, sold: 980, price: 23.50 },
    { month: 'Feb', generated: 1380, sold: 1100, price: 24.20 },
    { month: 'Mar', generated: 1420, sold: 1250, price: 24.80 },
    { month: 'Apr', generated: 1580, sold: 1320, price: 25.30 },
    { month: 'May', generated: 1650, sold: 1450, price: 25.10 },
    { month: 'Jun', generated: 1720, sold: 1580, price: 24.90 }
  ];

  const marketData = [
    { name: 'Voluntary Carbon Market', value: 45, color: '#0088FE' },
    { name: 'Compliance Market', value: 30, color: '#00C49F' },
    { name: 'Regional Exchange', value: 25, color: '#FFBB28' }
  ];

  const recentTransactions = [
    {
      id: '1',
      type: 'sale',
      credits: 500,
      price: 25.20,
      buyer: 'Green Tech Corp',
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: '2',
      type: 'generation',
      credits: 750,
      price: 0,
      source: 'Delhi Solar Farm',
      date: '2024-01-14',
      status: 'verified'
    },
    {
      id: '3',
      type: 'sale',
      credits: 300,
      price: 24.80,
      buyer: 'Eco Solutions Ltd',
      date: '2024-01-13',
      status: 'pending'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Leaf className="w-8 h-8 text-green-600" />
            Carbon Credits Automation
          </h2>
          <p className="text-muted-foreground">Automatic carbon credit generation, verification, and trading platform</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="w-4 h-4 mr-1" />
            Auto-Trading Active
          </Badge>
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Carbon Credits Overview */}
      <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Total Credits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{carbonStats.totalCreditsGenerated.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Leaf className="w-3 h-3 mr-1" />
              Generated
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{carbonStats.creditsAvailable.toLocaleString()}</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <Coins className="w-3 h-3 mr-1" />
              For Trading
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Credits Sold</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{carbonStats.creditsSold.toLocaleString()}</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              This Year
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">₹{(carbonStats.totalRevenue / 1000).toFixed(0)}K</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <DollarSign className="w-3 h-3 mr-1" />
              Carbon Sales
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-teal-800">Avg Price</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-900">₹{carbonStats.averagePrice}</div>
            <div className="flex items-center text-xs text-teal-600 mt-1">
              <Target className="w-3 h-3 mr-1" />
              Per Credit
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-emerald-800">CO₂ Offset</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-900">{(carbonStats.co2Offset / 1000000).toFixed(1)}M</div>
            <div className="flex items-center text-xs text-emerald-600 mt-1">
              <Globe className="w-3 h-3 mr-1" />
              kg CO₂
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dashboard">Trading Dashboard</TabsTrigger>
          <TabsTrigger value="generation">Credit Generation</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Carbon Credit Performance
                </CardTitle>
                <CardDescription>Generation vs Sales trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={creditHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="generated" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} name="Generated" />
                    <Area type="monotone" dataKey="sold" stackId="2" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Sold" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-green-600" />
                  Market Distribution
                </CardTitle>
                <CardDescription>Credit sales by market type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={marketData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {marketData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {marketData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="generation" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Recycle className="w-5 h-5 text-green-600" />
                  Automatic Credit Generation
                </CardTitle>
                <CardDescription>Real-time CO₂ offset calculation and credit creation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-800">Today's Generation</span>
                      <Badge className="bg-green-100 text-green-800">+47 Credits</Badge>
                    </div>
                    <div className="text-sm text-green-600">Based on 47,000 kg CO₂ offset</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Generation Rate</span>
                      <span className="text-sm font-medium">98.7%</span>
                    </div>
                    <Progress value={98.7} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-center p-3 rounded-lg bg-gray-50">
                      <div className="font-semibold">1,847</div>
                      <div className="text-muted-foreground">This Month</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-gray-50">
                      <div className="font-semibold">15,847</div>
                      <div className="text-muted-foreground">This Year</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Verification Status
                </CardTitle>
                <CardDescription>Credit verification and certification progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50">
                    <div>
                      <div className="font-medium text-blue-800">Pending Verification</div>
                      <div className="text-sm text-blue-600">234 credits awaiting review</div>
                    </div>
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                    <div>
                      <div className="font-medium text-green-800">Verified & Certified</div>
                      <div className="text-sm text-green-600">12,106 credits ready for trading</div>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div>
                      <div className="font-medium text-gray-800">Under Review</div>
                      <div className="text-sm text-gray-600">0 credits in review process</div>
                    </div>
                    <FileText className="w-5 h-5 text-gray-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="marketplace" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-orange-600" />
                Recent Transactions
              </CardTitle>
              <CardDescription>Latest carbon credit trading activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg border bg-gray-50/50">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-full ${
                        transaction.type === 'sale' ? 'bg-orange-100' : 'bg-green-100'
                      }`}>
                        {transaction.type === 'sale' ? 
                          <ArrowUpRight className={`w-4 h-4 ${transaction.type === 'sale' ? 'text-orange-600' : 'text-green-600'}`} /> :
                          <Leaf className="w-4 h-4 text-green-600" />
                        }
                      </div>
                      <div>
                        <div className="font-medium">
                          {transaction.type === 'sale' ? 'Credit Sale' : 'Credit Generation'}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {transaction.credits} credits • {transaction.date}
                        </div>
                        {transaction.buyer && (
                          <div className="text-sm text-muted-foreground">
                            Buyer: {transaction.buyer}
                          </div>
                        )}
                        {transaction.source && (
                          <div className="text-sm text-muted-foreground">
                            Source: {transaction.source}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      {transaction.price > 0 && (
                        <div className="font-semibold text-green-600">
                          +₹{(transaction.credits * transaction.price).toLocaleString()}
                        </div>
                      )}
                      <Badge variant={
                        transaction.status === 'completed' ? 'default' :
                        transaction.status === 'verified' ? 'secondary' : 'outline'
                      }>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-600" />
                Verification & Compliance
              </CardTitle>
              <CardDescription>Automated verification process and regulatory compliance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-900">99.8%</div>
                  <div className="text-sm text-green-600">Verification Rate</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">2.3 hrs</div>
                  <div className="text-sm text-blue-600">Avg Processing Time</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
                  <Globe className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-purple-900">5</div>
                  <div className="text-sm text-purple-600">Compliance Standards</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}