import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  TrendingUp, 
  Percent, 
  Leaf,
  ArrowUp,
  ArrowDown,
  Activity,
  AlertTriangle,
  TriangleAlert,
  Thermometer,
  Sparkles,
  BarChart3,
  Sun,
  Cpu,
  MapPin,
  Settings,
  Users,
  FileText,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import newLogoPath from '@assets/Volttera_Logo_Transparent_1756466851250.png';

// Demo data - non-confidential sample data
const DEMO_DATA = {
  totalCurrentPower: 2450.8,
  totalCapacity: 5000,
  efficiency: 85.2,
  carbonOffset: 12.5,
  alerts: [
    { id: 1, type: 'warning', message: 'Inverter #3 efficiency slightly below optimal', severity: 'medium' },
    { id: 2, type: 'info', message: 'Weather forecast shows ideal conditions tomorrow', severity: 'low' },
    { id: 3, type: 'success', message: 'Monthly production target achieved', severity: 'low' }
  ],
  plants: [
    { id: 1, name: 'Demo Solar Plant A', capacity: 2500, currentPower: 1250.4, efficiency: 87.1, location: 'Demo Location A' },
    { id: 2, name: 'Demo Solar Plant B', capacity: 2500, currentPower: 1200.4, efficiency: 83.3, location: 'Demo Location B' }
  ],
  weather: {
    temperature: 28,
    irradiance: 850,
    windSpeed: 12,
    humidity: 45
  },
  financials: {
    monthlyRevenue: 45000,
    carbonCredits: 8750,
    tradingIncome: 4200
  }
};

// Animated counter component
function AnimatedCounter({ value, suffix = '', duration = 2000 }: { value: number | string, suffix?: string, duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = typeof value === 'string' ? parseFloat(value) || 0 : value;

  useEffect(() => {
    if (numericValue === 0) {
      setDisplayValue(0);
      return;
    }

    const increment = numericValue / (duration / 16); // 60 FPS
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [numericValue, duration]);

  return (
    <span>
      {typeof value === 'string' && value.includes('.') 
        ? displayValue.toFixed(1) 
        : Math.round(displayValue)
      }{suffix}
    </span>
  );
}

export default function DemoPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  const handleLogout = () => {
    window.location.href = '/';
  };

  const kpiCards = [
    {
      title: 'Total Current Power',
      value: `${DEMO_DATA.totalCurrentPower.toFixed(1)} kW`,
      change: '+12.3%',
      trend: 'up',
      icon: Zap,
      color: 'blue',
      bgGradient: 'bg-gradient-to-br from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600',
      textColor: 'text-blue-900',
      trendColor: 'text-green-700'
    },
    {
      title: 'System Efficiency',
      value: `${DEMO_DATA.efficiency}%`,
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'green',
      bgGradient: 'bg-gradient-to-br from-green-50 to-green-100',
      borderColor: 'border-green-200',
      iconColor: 'text-green-600',
      textColor: 'text-green-900',
      trendColor: 'text-green-700'
    },
    {
      title: 'Carbon Offset',
      value: `${DEMO_DATA.carbonOffset} tons`,
      change: '+8.7%',
      trend: 'up',
      icon: Leaf,
      color: 'emerald',
      bgGradient: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
      borderColor: 'border-emerald-200',
      iconColor: 'text-emerald-600',
      textColor: 'text-emerald-900',
      trendColor: 'text-green-700'
    },
    {
      title: 'Monthly Revenue',
      value: `₹${(DEMO_DATA.financials.monthlyRevenue / 1000).toFixed(0)}K`,
      change: '+15.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'purple',
      bgGradient: 'bg-gradient-to-br from-purple-50 to-purple-100',
      borderColor: 'border-purple-200',
      iconColor: 'text-purple-600',
      textColor: 'text-purple-900',
      trendColor: 'text-green-700'
    }
  ];

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'plants', label: 'Solar Plants', icon: Sun },
    { id: 'ai', label: 'AI & Automation', icon: Cpu },
    { id: 'carbon', label: 'Carbon Intelligence', icon: Leaf },
    { id: 'trading', label: 'Energy Trading', icon: TrendingUp },
    { id: 'reports', label: 'Reports', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Demo Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center p-2">
              <img src={newLogoPath} alt="Volttera Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Volttera Demo Dashboard</h1>
              <p className="text-blue-200 text-sm">Interactive Platform Preview</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-yellow-500 text-yellow-900 font-semibold">DEMO MODE</Badge>
            <Button 
              onClick={handleLogout}
              variant="outline" 
              size="sm" 
              className="text-white border-white/30 hover:bg-white/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Exit Demo
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white/60 backdrop-blur-xl border-r border-white/20 min-h-screen">
          <div className="p-6">
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-white/50 hover:text-blue-600'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Demo Notice */}
            <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl">
              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-yellow-600" />
                <div>
                  <p className="text-sm font-semibold text-yellow-800">Demo Environment</p>
                  <p className="text-xs text-yellow-600">This is a demonstration version showcasing Volttera RMS capabilities with sample data.</p>
                </div>
              </div>
            </div>

            {/* Overview Section */}
            {activeSection === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">System Overview</h2>
                  <p className="text-gray-600">Real-time monitoring and analytics dashboard</p>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {kpiCards.map((card, index) => (
                    <Card key={index} className={`${card.bgGradient} border-2 ${card.borderColor} shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`w-12 h-12 rounded-xl bg-white/70 flex items-center justify-center shadow-lg`}>
                            <card.icon className={`w-6 h-6 ${card.iconColor}`} />
                          </div>
                          <div className={`flex items-center space-x-1 text-xs font-semibold ${card.trendColor}`}>
                            {card.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                            <span>{card.change}</span>
                          </div>
                        </div>
                        <div>
                          <p className={`text-sm font-semibold ${card.textColor} mb-1`}>{card.title}</p>
                          <p className={`text-2xl font-bold ${card.textColor}`}>
                            <AnimatedCounter value={card.value.split(' ')[0]} suffix={` ${card.value.split(' ').slice(1).join(' ')}`} />
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white/60 backdrop-blur-xl border border-white/20 shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <BarChart3 className="w-5 h-5 text-blue-600" />
                        <span>Power Generation</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
                        <p className="text-gray-500">Interactive Chart (Demo)</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/60 backdrop-blur-xl border border-white/20 shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Sun className="w-5 h-5 text-yellow-600" />
                        <span>Weather Conditions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-lg">
                            <p className="text-sm text-yellow-700 font-medium">Temperature</p>
                            <p className="text-2xl font-bold text-yellow-800">{DEMO_DATA.weather.temperature}°C</p>
                          </div>
                          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                            <p className="text-sm text-blue-700 font-medium">Irradiance</p>
                            <p className="text-2xl font-bold text-blue-800">{DEMO_DATA.weather.irradiance} W/m²</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Plants Section */}
            {activeSection === 'plants' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Solar Plants</h2>
                  <p className="text-gray-600">Manage and monitor your solar installations</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {DEMO_DATA.plants.map((plant) => (
                    <Card key={plant.id} className="bg-white/60 backdrop-blur-xl border border-white/20 shadow-xl">
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Sun className="w-5 h-5 text-yellow-600" />
                            <span>{plant.name}</span>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Online</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-gray-600">Current Power</p>
                              <p className="text-xl font-bold text-blue-600">{plant.currentPower} kW</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Efficiency</p>
                              <p className="text-xl font-bold text-green-600">{plant.efficiency}%</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{plant.location}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* AI & Automation Section */}
            {activeSection === 'ai' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">AI & Automation</h2>
                  <p className="text-gray-600">Intelligent monitoring and predictive maintenance</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white/60 backdrop-blur-xl border border-white/20 shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Cpu className="w-5 h-5 text-purple-600" />
                        <span>AI Insights</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                          <p className="text-sm font-medium text-green-800">Performance Optimization</p>
                          <p className="text-xs text-green-600">System efficiency improved by 3.2% this week</p>
                        </div>
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                          <p className="text-sm font-medium text-blue-800">Predictive Maintenance</p>
                          <p className="text-xs text-blue-600">Next maintenance recommended in 45 days</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/60 backdrop-blur-xl border border-white/20 shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <AlertTriangle className="w-5 h-5 text-orange-600" />
                        <span>System Alerts</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {DEMO_DATA.alerts.map((alert) => (
                          <div key={alert.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              alert.type === 'warning' ? 'bg-yellow-500' : 
                              alert.type === 'info' ? 'bg-blue-500' : 'bg-green-500'
                            }`} />
                            <p className="text-sm text-gray-700">{alert.message}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Carbon Intelligence Section */}
            {activeSection === 'carbon' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Carbon Intelligence</h2>
                  <p className="text-gray-600">Track and trade carbon credits</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-200 shadow-xl">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Leaf className="w-8 h-8 text-green-600" />
                        <Badge className="bg-green-500 text-white">Active</Badge>
                      </div>
                      <h3 className="text-lg font-bold text-green-900 mb-2">Carbon Credits</h3>
                      <p className="text-2xl font-bold text-green-800">₹{(DEMO_DATA.financials.carbonCredits / 1000).toFixed(1)}K</p>
                      <p className="text-sm text-green-600">Monthly earnings</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-200 shadow-xl">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <TrendingUp className="w-8 h-8 text-blue-600" />
                        <Badge className="bg-blue-500 text-white">Trading</Badge>
                      </div>
                      <h3 className="text-lg font-bold text-blue-900 mb-2">Energy Trading</h3>
                      <p className="text-2xl font-bold text-blue-800">₹{(DEMO_DATA.financials.tradingIncome / 1000).toFixed(1)}K</p>
                      <p className="text-sm text-blue-600">This month</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-purple-50 to-pink-100 border-2 border-purple-200 shadow-xl">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Sparkles className="w-8 h-8 text-purple-600" />
                        <Badge className="bg-purple-500 text-white">AI Powered</Badge>
                      </div>
                      <h3 className="text-lg font-bold text-purple-900 mb-2">Smart Analytics</h3>
                      <p className="text-2xl font-bold text-purple-800">+23.5%</p>
                      <p className="text-sm text-purple-600">ROI improvement</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Other sections would be similar with demo data */}
            {activeSection === 'trading' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Energy Trading</h2>
                  <p className="text-gray-600">Marketplace for energy trading and optimization</p>
                </div>
                <Card className="bg-white/60 backdrop-blur-xl border border-white/20 shadow-xl">
                  <CardContent className="p-8 text-center">
                    <TrendingUp className="w-16 h-16 mx-auto text-blue-600 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Energy Trading Platform</h3>
                    <p className="text-gray-600">Advanced trading algorithms and market analysis tools</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeSection === 'reports' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Reports & Analytics</h2>
                  <p className="text-gray-600">Comprehensive reporting and data analytics</p>
                </div>
                <Card className="bg-white/60 backdrop-blur-xl border border-white/20 shadow-xl">
                  <CardContent className="p-8 text-center">
                    <FileText className="w-16 h-16 mx-auto text-green-600 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced Reporting</h3>
                    <p className="text-gray-600">PDF/Excel reports with comprehensive analytics</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}