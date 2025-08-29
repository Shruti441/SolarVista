import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUpDown, 
  Bitcoin, 
  Shield, 
  BarChart3,
  DollarSign,
  TrendingUp,
  TrendingDown,
  CreditCard,
  PiggyBank,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle,
  Globe,
  Brain
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

export default function FinancialIntelligence() {
  const [selectedCrypto, setSelectedCrypto] = useState<string>('SolarCoin');

  const financialMetrics = {
    dynamicPricing: {
      currentRate: 4.25,
      optimizedGain: 18.7,
      peakRate: 6.80,
      offPeakRate: 2.90
    },
    insurance: {
      totalCoverage: 125000000,
      claimsProcessed: 23,
      avgClaimTime: 4.2,
      coverageUtilization: 12.3
    },
    investments: {
      totalValue: 87500000,
      roiPercentage: 23.5,
      portfolioGrowth: 15.8,
      riskScore: 'Medium'
    },
    crypto: {
      solarCoinBalance: 156789,
      currentValue: 2345000,
      stakingRewards: 127500,
      monthlyGrowth: 12.4
    }
  };

  const pricingData = [
    { hour: '00:00', standard: 3.2, dynamic: 2.9, demand: 45 },
    { hour: '06:00', standard: 3.2, dynamic: 4.1, demand: 75 },
    { hour: '12:00', standard: 3.2, dynamic: 6.8, demand: 95 },
    { hour: '18:00', standard: 3.2, dynamic: 5.2, demand: 85 },
    { hour: '24:00', standard: 3.2, dynamic: 3.1, demand: 50 }
  ];

  const investmentData = [
    { month: 'Jan', solar: 8500, wind: 3200, battery: 2100, crypto: 1800 },
    { month: 'Feb', solar: 9200, wind: 3400, battery: 2300, crypto: 2100 },
    { month: 'Mar', solar: 9800, wind: 3600, battery: 2500, crypto: 2400 },
    { month: 'Apr', solar: 10500, wind: 3800, battery: 2700, crypto: 2800 },
    { month: 'May', solar: 11200, wind: 4000, battery: 2900, crypto: 3200 },
    { month: 'Jun', solar: 12000, wind: 4200, battery: 3100, crypto: 3600 }
  ];

  const cryptoAssets = [
    {
      name: 'SolarCoin',
      symbol: 'SLR',
      balance: 156789,
      value: 2345000,
      change: 12.4,
      staked: 75000
    },
    {
      name: 'Energy Web Token',
      symbol: 'EWT',
      balance: 45600,
      value: 890000,
      change: -3.2,
      staked: 25000
    },
    {
      name: 'Power Ledger',
      symbol: 'POWR',
      balance: 234567,
      value: 1200000,
      change: 8.7,
      staked: 150000
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <TrendingUpDown className="w-8 h-8 text-blue-600" />
            Financial Intelligence Hub
          </h2>
          <p className="text-muted-foreground">Advanced financial analytics, dynamic pricing, insurance, and cryptocurrency integration</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <TrendingUp className="w-4 h-4 mr-1" />
            ROI: +{financialMetrics.investments.roiPercentage}%
          </Badge>
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Financial Report
          </Button>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Dynamic Pricing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">₹{financialMetrics.dynamicPricing.currentRate}/kWh</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +{financialMetrics.dynamicPricing.optimizedGain}% Revenue
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Insurance Coverage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">₹{(financialMetrics.insurance.totalCoverage / 10000000).toFixed(0)}Cr</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Shield className="w-3 h-3 mr-1" />
              {financialMetrics.insurance.coverageUtilization}% Utilized
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Investment Portfolio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">₹{(financialMetrics.investments.totalValue / 10000000).toFixed(1)}Cr</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +{financialMetrics.investments.portfolioGrowth}% Growth
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Crypto Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">₹{(financialMetrics.crypto.currentValue / 100000).toFixed(1)}L</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <Bitcoin className="w-3 h-3 mr-1" />
              +{financialMetrics.crypto.monthlyGrowth}% This Month
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pricing" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pricing">Dynamic Pricing</TabsTrigger>
          <TabsTrigger value="insurance">Insurance Hub</TabsTrigger>
          <TabsTrigger value="investments">Investment Analytics</TabsTrigger>
          <TabsTrigger value="crypto">Crypto Integration</TabsTrigger>
        </TabsList>

        <TabsContent value="pricing" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUpDown className="w-5 h-5 text-blue-600" />
                  Real-time Energy Pricing
                </CardTitle>
                <CardDescription>Dynamic pricing algorithm vs standard rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={pricingData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="standard" stackId="1" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.6} name="Standard Rate" />
                    <Area type="monotone" dataKey="dynamic" stackId="2" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.8} name="Dynamic Rate" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Pricing Metrics
                </CardTitle>
                <CardDescription>Performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Revenue Optimization</span>
                    <span className="text-sm font-medium">+{financialMetrics.dynamicPricing.optimizedGain}%</span>
                  </div>
                  <Progress value={financialMetrics.dynamicPricing.optimizedGain} className="h-2" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 rounded-lg bg-green-50">
                    <div className="text-lg font-bold text-green-900">₹{financialMetrics.dynamicPricing.peakRate}</div>
                    <div className="text-xs text-green-600">Peak Rate</div>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-50">
                    <div className="text-lg font-bold text-blue-900">₹{financialMetrics.dynamicPricing.offPeakRate}</div>
                    <div className="text-xs text-blue-600">Off-Peak Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="insurance" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  Insurance Overview
                </CardTitle>
                <CardDescription>Comprehensive coverage and claims management</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-800">Total Coverage</span>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-900">
                      ₹{(financialMetrics.insurance.totalCoverage / 10000000).toFixed(0)} Crores
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-gray-50">
                      <div className="text-lg font-bold">{financialMetrics.insurance.claimsProcessed}</div>
                      <div className="text-sm text-muted-foreground">Claims Processed</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-gray-50">
                      <div className="text-lg font-bold">{financialMetrics.insurance.avgClaimTime}h</div>
                      <div className="text-sm text-muted-foreground">Avg Process Time</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  AI Claims Processing
                </CardTitle>
                <CardDescription>Automated weather damage claims</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-blue-800">Processing Accuracy</span>
                      <Badge className="bg-blue-100 text-blue-800">98.7%</Badge>
                    </div>
                    <Progress value={98.7} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Hail Damage Claims</span>
                      <span className="font-medium">Auto-processed</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Wind Damage Claims</span>
                      <span className="font-medium">AI Verified</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Equipment Failure</span>
                      <span className="font-medium">Predictive Analysis</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="investments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PiggyBank className="w-5 h-5 text-purple-600" />
                Investment Portfolio Performance
              </CardTitle>
              <CardDescription>Diversified renewable energy investments with ROI optimization</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={investmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="solar" stackId="a" fill="#10b981" name="Solar Projects" />
                  <Bar dataKey="wind" stackId="a" fill="#3b82f6" name="Wind Energy" />
                  <Bar dataKey="battery" stackId="a" fill="#8b5cf6" name="Battery Storage" />
                  <Bar dataKey="crypto" stackId="a" fill="#f59e0b" name="Energy Crypto" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">₹87.5Cr</div>
                <div className="text-sm text-muted-foreground">Total Portfolio Value</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">+23.5%</div>
                <div className="text-sm text-muted-foreground">Annual ROI</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">Medium</div>
                <div className="text-sm text-muted-foreground">Risk Score</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">+15.8%</div>
                <div className="text-sm text-muted-foreground">YTD Growth</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="crypto" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bitcoin className="w-5 h-5 text-orange-600" />
                  Solar-backed Energy Tokens
                </CardTitle>
                <CardDescription>Blockchain-verified renewable energy assets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cryptoAssets.map((asset, index) => (
                    <div key={index} className="p-4 rounded-lg border bg-gray-50/50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                            <Bitcoin className="w-5 h-5 text-orange-600" />
                          </div>
                          <div>
                            <div className="font-semibold">{asset.name}</div>
                            <div className="text-sm text-muted-foreground">{asset.symbol}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">₹{(asset.value / 100000).toFixed(1)}L</div>
                          <div className={`text-sm flex items-center gap-1 ${
                            asset.change > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {asset.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {Math.abs(asset.change)}%
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>Balance: {asset.balance.toLocaleString()} {asset.symbol}</span>
                        <span>Staked: {asset.staked.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-600" />
                  Blockchain Integration
                </CardTitle>
                <CardDescription>Decentralized energy verification</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100">
                  <Bitcoin className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-orange-900">₹{(financialMetrics.crypto.stakingRewards / 1000).toFixed(0)}K</div>
                  <div className="text-sm text-orange-600">Monthly Staking Rewards</div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Verified Energy (MWh)</span>
                    <span className="font-medium">15,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Carbon Credits Tokenized</span>
                    <span className="font-medium">3,507</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Smart Contracts</span>
                    <span className="font-medium">89 Active</span>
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