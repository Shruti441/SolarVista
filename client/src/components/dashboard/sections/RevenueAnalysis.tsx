import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DollarSign, TrendingUp, TrendingDown, Zap, Calendar, BarChart3, ArrowUp, ArrowDown, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 45000, energySold: 1800, avgPrice: 25.00 },
  { month: 'Feb', revenue: 48000, energySold: 1920, avgPrice: 25.00 },
  { month: 'Mar', revenue: 52000, energySold: 2000, avgPrice: 26.00 },
  { month: 'Apr', revenue: 58000, energySold: 2200, avgPrice: 26.36 },
  { month: 'May', revenue: 62000, energySold: 2340, avgPrice: 26.50 },
  { month: 'Jun', revenue: 65000, energySold: 2450, avgPrice: 26.53 },
];

const revenueStreams = [
  { name: 'Energy Sales', value: 58200, color: '#10b981', percentage: 89.5 },
  { name: 'Renewable Credits', value: 6800, color: '#3b82f6', percentage: 10.5 },
];

const plantRevenue = [
  { plant: 'Solar Farm Alpha', revenue: 28500, capacity: '5MW', performance: '+8.5%' },
  { plant: 'Solar Farm Beta', revenue: 22200, capacity: '3.5MW', performance: '+12.2%' },
  { plant: 'Solar Farm Gamma', revenue: 14300, capacity: '2MW', performance: '+5.1%' },
];

// Animated counter component
function AnimatedCounter({ value, prefix = '', suffix = '', duration = 2000 }: { value: number, prefix?: string, suffix?: string, duration?: number }) {
  return <span>{prefix}{value.toLocaleString()}{suffix}</span>;
}

export default function RevenueAnalysis() {
  const [timeframe, setTimeframe] = useState('monthly');

  return (
    <div className="space-y-6">
      {/* Revenue KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card className="group relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-green-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <DollarSign size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-green-900 truncate opacity-90">Monthly Revenue</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-green-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={65000} prefix="₹" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-green-100/90 to-green-50/90 rounded-full backdrop-blur-sm border border-green-200/50 shadow-sm">
                    <ArrowUp size={14} className="text-green-600 animate-bounce" />
                    <span className="text-xs font-semibold text-green-700">+12%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-100 border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-1000"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-blue-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <Zap size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-blue-900 truncate opacity-90">Energy Sold</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-blue-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={2450} suffix=" MWh" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-100/90 to-blue-50/90 rounded-full backdrop-blur-sm border border-blue-200/50 shadow-sm">
                    <TrendingUp size={14} className="text-blue-600" />
                    <span className="text-xs font-semibold text-blue-700">+8.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-purple-50 to-pink-100 border-purple-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-2000"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-purple-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <BarChart3 size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-purple-900 truncate opacity-90">Avg Price/MWh</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-purple-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={26.53} prefix="₹" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-purple-100/90 to-purple-50/90 rounded-full backdrop-blur-sm border border-purple-200/50 shadow-sm">
                    <ArrowUp size={14} className="text-purple-600" />
                    <span className="text-xs font-semibold text-purple-700">+2%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-500"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-orange-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <TrendingUp size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-orange-900 truncate opacity-90">Growth Rate</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-orange-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={12.3} suffix="%" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-orange-100/90 to-orange-50/90 rounded-full backdrop-blur-sm border border-orange-200/50 shadow-sm">
                    <Activity size={14} className="text-orange-600" />
                    <span className="text-xs font-semibold text-orange-700">vs last month</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Trends and Revenue Streams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Revenue Trends</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Monthly performance</p>
                </div>
              </div>
              <select 
                className="px-4 py-2 text-sm border border-gray-200 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-green-500/50"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-emerald-400 to-green-400 rounded-full opacity-60 animate-pulse"></div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'revenue' ? `₹${value.toLocaleString()}` : `${value} MWh`,
                      name === 'revenue' ? 'Revenue' : 'Energy Sold'
                    ]}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)'
                    }}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} name="revenue" dot={{ fill: '#10b981', r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Revenue Streams</CardTitle>
                <p className="text-sm text-gray-600 mt-1">Income breakdown</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 rounded-full opacity-60 animate-pulse"></div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={revenueStreams}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {revenueStreams.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {revenueStreams.map((stream, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stream.color }}></div>
                      <span className="text-sm font-medium">{stream.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold">₹{stream.value.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">{stream.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Plant Revenue Breakdown */}
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <CardTitle className="bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent">Plant Revenue Performance</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {plantRevenue.map((plant, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200/50 hover:shadow-md transition-all duration-300 hover:scale-[1.01] group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{plant.plant}</h4>
                    <p className="text-sm text-gray-600">{plant.capacity} capacity</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">₹{plant.revenue.toLocaleString()}</div>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="w-3 h-3" />
                    {plant.performance}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}