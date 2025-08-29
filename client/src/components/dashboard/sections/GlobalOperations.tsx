import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Globe, 
  Languages, 
  Satellite, 
  Coins,
  Clock,
  MapPin,
  Users,
  TrendingUp,
  Settings,
  Shield,
  CheckCircle,
  AlertTriangle,
  Target,
  Brain,
  Zap
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function GlobalOperations() {
  const [selectedRegion, setSelectedRegion] = useState<string>('asia-pacific');

  const globalMetrics = {
    activeCountries: 23,
    supportedLanguages: 47,
    totalPlants: 1847,
    globalRevenue: 2450000000,
    regionalPartners: 156,
    timezonesCovered: 24
  };

  const regionalData = [
    { region: 'Asia Pacific', plants: 789, revenue: 985, languages: 12, users: 15420 },
    { region: 'Europe', plants: 456, revenue: 678, languages: 18, users: 9870 },
    { region: 'North America', plants: 342, revenue: 543, languages: 3, users: 7650 },
    { region: 'Latin America', plants: 187, revenue: 156, languages: 4, users: 3420 },
    { region: 'Middle East', plants: 73, revenue: 88, languages: 6, users: 1280 }
  ];

  const languageSupport = [
    { name: 'English', users: 15420, completion: 100, flag: '🇺🇸' },
    { name: 'Mandarin', users: 12350, completion: 95, flag: '🇨🇳' },
    { name: 'Hindi', users: 8970, completion: 98, flag: '🇮🇳' },
    { name: 'Spanish', users: 6540, completion: 92, flag: '🇪🇸' },
    { name: 'French', users: 4230, completion: 88, flag: '🇫🇷' },
    { name: 'German', users: 3890, completion: 90, flag: '🇩🇪' },
    { name: 'Japanese', users: 3560, completion: 85, flag: '🇯🇵' },
    { name: 'Portuguese', users: 2890, completion: 89, flag: '🇧🇷' }
  ];

  const currencySupport = [
    { currency: 'USD', symbol: '$', users: 15420, volume: 1250000000 },
    { currency: 'EUR', symbol: '€', users: 9870, volume: 850000000 },
    { currency: 'INR', symbol: '₹', users: 8970, volume: 650000000 },
    { currency: 'CNY', symbol: '¥', users: 12350, volume: 980000000 },
    { currency: 'JPY', symbol: '¥', users: 3560, volume: 420000000 }
  ];

  const satelliteData = [
    { name: 'Sentinel-2', coverage: '95%', resolution: '10m', lastUpdate: '2h ago' },
    { name: 'Landsat-8', coverage: '87%', resolution: '30m', lastUpdate: '4h ago' },
    { name: 'MODIS', coverage: '100%', resolution: '250m', lastUpdate: '1h ago' },
    { name: 'Planet Labs', coverage: '78%', resolution: '3m', lastUpdate: '6h ago' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Globe className="w-8 h-8 text-blue-600" />
            Global Operations Center
          </h2>
          <p className="text-muted-foreground">Multi-language AI, regional APIs, currency support, and satellite monitoring for worldwide operations</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="w-4 h-4 mr-1" />
            {globalMetrics.activeCountries} Countries Active
          </Badge>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Global Config
          </Button>
        </div>
      </div>

      {/* Global Overview */}
      <div className="grid gap-6 md:grid-cols-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Countries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{globalMetrics.activeCountries}</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <Globe className="w-3 h-3 mr-1" />
              Active Markets
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Languages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{globalMetrics.supportedLanguages}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Languages className="w-3 h-3 mr-1" />
              AI Supported
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Global Plants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{globalMetrics.totalPlants.toLocaleString()}</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <Satellite className="w-3 h-3 mr-1" />
              Monitored
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Global Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">${(globalMetrics.globalRevenue / 1000000000).toFixed(1)}B</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              Multi-Currency
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-teal-800">Partners</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-900">{globalMetrics.regionalPartners}</div>
            <div className="flex items-center text-xs text-teal-600 mt-1">
              <Users className="w-3 h-3 mr-1" />
              Regional
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-indigo-800">Timezones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-indigo-900">{globalMetrics.timezonesCovered}/24</div>
            <div className="flex items-center text-xs text-indigo-600 mt-1">
              <Clock className="w-3 h-3 mr-1" />
              Coverage
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="languages" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="languages">Multi-language AI</TabsTrigger>
          <TabsTrigger value="regional">Regional APIs</TabsTrigger>
          <TabsTrigger value="currency">Currency Support</TabsTrigger>
          <TabsTrigger value="satellite">Satellite Monitoring</TabsTrigger>
          <TabsTrigger value="timezone">Timezone Intelligence</TabsTrigger>
        </TabsList>

        <TabsContent value="languages" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="w-5 h-5 text-green-600" />
                  Multi-language AI Support
                </CardTitle>
                <CardDescription>ChatGPT-level AI support in 47+ languages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {languageSupport.slice(0, 6).map((lang, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border bg-gray-50/50">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{lang.flag}</span>
                        <div>
                          <div className="font-medium">{lang.name}</div>
                          <div className="text-sm text-muted-foreground">{lang.users.toLocaleString()} users</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{lang.completion}%</div>
                        <Progress value={lang.completion} className="w-16 h-1 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  AI Language Performance
                </CardTitle>
                <CardDescription>Natural language processing metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <div className="text-2xl font-bold text-blue-900">97.8%</div>
                  <div className="text-sm text-blue-600">Translation Accuracy</div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Voice Recognition</span>
                    <span className="font-medium">96.4%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Context Understanding</span>
                    <span className="font-medium">94.7%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Response Speed</span>
                    <span className="font-medium">0.8s avg</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="regional" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-purple-600" />
                Regional Performance Dashboard
              </CardTitle>
              <CardDescription>Market performance across global regions</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={regionalData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="region" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="plants" fill="#8884d8" name="Plants" />
                  <Bar dataKey="revenue" fill="#82ca9d" name="Revenue (M$)" />
                  <Bar dataKey="users" fill="#ffc658" name="Users" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="currency" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-orange-600" />
                Global Currency Support
              </CardTitle>
              <CardDescription>Multi-currency operations with real-time exchange rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {currencySupport.map((currency, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                            <span className="font-bold text-orange-600">{currency.symbol}</span>
                          </div>
                          <div>
                            <div className="font-semibold">{currency.currency}</div>
                            <div className="text-sm text-muted-foreground">{currency.users.toLocaleString()} users</div>
                          </div>
                        </div>
                      </div>
                      <div className="text-sm">
                        <div className="flex justify-between">
                          <span>Trading Volume:</span>
                          <span className="font-medium">{currency.symbol}{(currency.volume / 1000000).toFixed(0)}M</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="satellite" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Satellite className="w-5 h-5 text-teal-600" />
                Global Satellite Monitoring
              </CardTitle>
              <CardDescription>Real-time satellite data integration for worldwide plant monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {satelliteData.map((satellite, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold">{satellite.name}</div>
                          <div className="text-sm text-muted-foreground">Resolution: {satellite.resolution}</div>
                        </div>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          {satellite.coverage}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Last Update:</span>
                        <span className="font-medium">{satellite.lastUpdate}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timezone" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-600" />
                Timezone Intelligence
              </CardTitle>
              <CardDescription>Automated global operations management across all timezones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-indigo-50 to-indigo-100">
                  <Clock className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-indigo-900">24/7</div>
                  <div className="text-sm text-indigo-600">Global Operations</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <Target className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">99.8%</div>
                  <div className="text-sm text-blue-600">Uptime Across Regions</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
                  <Zap className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-900">&lt; 50ms</div>
                  <div className="text-sm text-green-600">Global Response Time</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}