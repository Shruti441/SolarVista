import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  Store, 
  ShoppingCart, 
  Users2, 
  ArrowRightLeft,
  Search,
  Star,
  Download,
  Upload,
  Zap,
  Shield,
  TrendingUp,
  Globe,
  Award,
  Package,
  Truck,
  DollarSign
} from 'lucide-react';

export default function SolarMarketplace() {
  const [searchQuery, setSearchQuery] = useState('');

  const marketplaceStats = {
    totalApps: 247,
    activeVendors: 89,
    monthlyTransactions: 1567,
    totalVolume: 45.7,
    userRating: 4.8,
    servicesAvailable: 156
  };

  const featuredApps = [
    {
      id: '1',
      name: 'SolarOptimizer Pro',
      category: 'Analytics',
      developer: 'GreenTech Solutions',
      rating: 4.9,
      downloads: 15420,
      price: '₹2,999/month',
      description: 'Advanced performance optimization algorithms',
      icon: TrendingUp
    },
    {
      id: '2',
      name: 'WeatherSync AI',
      category: 'Weather',
      developer: 'Climate Analytics Inc',
      rating: 4.7,
      downloads: 8965,
      price: '₹1,499/month',
      description: 'AI-powered weather prediction for solar plants',
      icon: Globe
    },
    {
      id: '3',
      name: 'DroneInspect',
      category: 'Maintenance',
      developer: 'SkyVision Technologies',
      rating: 4.8,
      downloads: 6743,
      price: '₹4,999/month',
      description: 'Automated drone inspection and reporting',
      icon: Shield
    },
    {
      id: '4',
      name: 'EnergyTrader',
      category: 'Trading',
      developer: 'PowerMarket Solutions',
      rating: 4.6,
      downloads: 12890,
      price: '₹3,499/month',
      description: 'Real-time energy trading platform',
      icon: ArrowRightLeft
    }
  ];

  const equipmentDeals = [
    {
      id: '1',
      name: 'Tier 1 Solar Panels - 545W Monocrystalline',
      vendor: 'SunPower Technologies',
      originalPrice: 185000,
      salePrice: 165000,
      discount: 11,
      rating: 4.9,
      warranty: '25 years',
      availability: 'In Stock'
    },
    {
      id: '2',
      name: 'String Inverter 50kW - Grid Tie',
      vendor: 'Inverter Solutions Ltd',
      originalPrice: 425000,
      salePrice: 380000,
      discount: 11,
      rating: 4.7,
      warranty: '10 years',
      availability: 'Limited Stock'
    },
    {
      id: '3',
      name: 'Battery Storage System 100kWh',
      vendor: 'Energy Storage Co',
      originalPrice: 1250000,
      salePrice: 1150000,
      discount: 8,
      rating: 4.8,
      warranty: '15 years',
      availability: 'Pre-order'
    }
  ];

  const serviceProviders = [
    {
      id: '1',
      name: 'Elite Solar Services',
      category: 'Installation & Maintenance',
      rating: 4.9,
      projectsCompleted: 450,
      location: 'Pan India',
      certifications: ['ISO 9001', 'NABCB Certified'],
      specialties: ['Rooftop Solar', 'Grid-tie Systems', 'Off-grid Solutions']
    },
    {
      id: '2',
      name: 'TechMaintain Pro',
      category: 'Technical Maintenance',
      rating: 4.7,
      projectsCompleted: 280,
      location: 'North India',
      certifications: ['MNRE Approved', 'Safety Certified'],
      specialties: ['Inverter Repair', 'Panel Cleaning', 'Performance Optimization']
    },
    {
      id: '3',
      name: 'GreenFinance Partners',
      category: 'Financial Services',
      rating: 4.8,
      projectsCompleted: 125,
      location: 'Mumbai, Delhi',
      certifications: ['RBI Approved', 'NBFC License'],
      specialties: ['Solar Loans', 'Leasing', 'Insurance']
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Store className="w-8 h-8 text-blue-600" />
            Solar Marketplace
          </h2>
          <p className="text-muted-foreground">The "App Store for Solar" - Third-party apps, equipment procurement, and energy trading</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            <Star className="w-4 h-4 mr-1" />
            {marketplaceStats.userRating}/5.0 Rating
          </Badge>
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            List Your Product
          </Button>
        </div>
      </div>

      {/* Marketplace Stats */}
      <div className="grid gap-6 md:grid-cols-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Total Apps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{marketplaceStats.totalApps}</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <Package className="w-3 h-3 mr-1" />
              Available
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Active Vendors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{marketplaceStats.activeVendors}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Users2 className="w-3 h-3 mr-1" />
              Verified
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Monthly Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{marketplaceStats.monthlyTransactions.toLocaleString()}</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <ShoppingCart className="w-3 h-3 mr-1" />
              This Month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Trading Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">₹{marketplaceStats.totalVolume}Cr</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <DollarSign className="w-3 h-3 mr-1" />
              Monthly
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-teal-800">User Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-900">{marketplaceStats.userRating}/5</div>
            <div className="flex items-center text-xs text-teal-600 mt-1">
              <Star className="w-3 h-3 mr-1" />
              Platform Score
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-indigo-800">Services</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-indigo-900">{marketplaceStats.servicesAvailable}</div>
            <div className="flex items-center text-xs text-indigo-600 mt-1">
              <Truck className="w-3 h-3 mr-1" />
              Available
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="apps" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="apps">App Marketplace</TabsTrigger>
          <TabsTrigger value="equipment">Equipment Procurement</TabsTrigger>
          <TabsTrigger value="services">Service Network</TabsTrigger>
          <TabsTrigger value="trading">Energy Trading</TabsTrigger>
        </TabsList>

        <TabsContent value="apps" className="space-y-6">
          {/* Search Bar */}
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search apps, developers, or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Featured Apps */}
          <div className="grid gap-6 md:grid-cols-2">
            {featuredApps.map((app) => {
              const IconComponent = app.icon;
              return (
                <Card key={app.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-100">
                          <IconComponent className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{app.name}</CardTitle>
                          <CardDescription>by {app.developer}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline">{app.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{app.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{app.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Download className="w-4 h-4 text-muted-foreground" />
                          <span>{app.downloads.toLocaleString()}</span>
                        </div>
                      </div>
                      <span className="font-semibold text-green-600">{app.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1">Install App</Button>
                      <Button variant="outline" size="sm">
                        Try Demo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="equipment" className="space-y-6">
          <div className="grid gap-6">
            {equipmentDeals.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{item.name}</h3>
                        <Badge variant="outline" className="bg-red-50 text-red-700">
                          {item.discount}% OFF
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">by {item.vendor}</p>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{item.rating}</span>
                        </div>
                        <div>Warranty: {item.warranty}</div>
                        <div>
                          <Badge variant={item.availability === 'In Stock' ? 'default' : 'secondary'}>
                            {item.availability}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        ₹{item.salePrice.toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground line-through">
                        ₹{item.originalPrice.toLocaleString()}
                      </div>
                      <Button className="mt-2">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceProviders.map((provider) => (
              <Card key={provider.id} className="hover:shadow-lg transition-all duration-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{provider.name}</CardTitle>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{provider.rating}</span>
                    </div>
                  </div>
                  <CardDescription>{provider.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Projects: </span>
                      <span className="font-medium">{provider.projectsCompleted}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Location: </span>
                      <span className="font-medium">{provider.location}</span>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Certifications:</div>
                      <div className="flex flex-wrap gap-1">
                        {provider.certifications.map((cert, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Specialties:</div>
                      <div className="flex flex-wrap gap-1">
                        {provider.specialties.map((specialty, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full mt-4">Contact Provider</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trading" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-green-600" />
                Peer-to-Peer Energy Trading
              </CardTitle>
              <CardDescription>Real-time energy trading platform for prosumers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
                  <Zap className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-900">₹4.2/kWh</div>
                  <div className="text-sm text-green-600">Current Market Price</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">45,670</div>
                  <div className="text-sm text-blue-600">kWh Traded Today</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
                  <Users2 className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-purple-900">234</div>
                  <div className="text-sm text-purple-600">Active Traders</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}