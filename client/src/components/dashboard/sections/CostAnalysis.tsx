import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, TrendingUp, TrendingDown, AlertTriangle, Settings, Wrench, Shield, ArrowUp, ArrowDown, DollarSign, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const costTrends = [
  { month: 'Jan', maintenance: 8000, operations: 5800, insurance: 4800, gridFees: 3700, others: 2900 },
  { month: 'Feb', maintenance: 8200, operations: 6000, insurance: 4800, gridFees: 3800, others: 3000 },
  { month: 'Mar', maintenance: 8500, operations: 6200, insurance: 4800, gridFees: 3900, others: 3100 },
  { month: 'Apr', maintenance: 9200, operations: 6100, insurance: 4800, gridFees: 3950, others: 3200 },
  { month: 'May', maintenance: 8800, operations: 6300, insurance: 4800, gridFees: 3900, others: 3100 },
  { month: 'Jun', maintenance: 8500, operations: 6200, insurance: 4800, gridFees: 3900, others: 3100 },
];

const costBreakdown = [
  { category: 'Maintenance', amount: 8500, percentage: 32, color: '#ef4444', trend: '+2.5%' },
  { category: 'Operations', amount: 6200, percentage: 23, color: '#f59e0b', trend: '+1.8%' },
  { category: 'Insurance', amount: 4800, percentage: 18, color: '#10b981', trend: '0%' },
  { category: 'Grid Fees', amount: 3900, percentage: 15, color: '#3b82f6', trend: '+0.5%' },
  { category: 'Others', amount: 3100, percentage: 12, color: '#8b5cf6', trend: '-1.2%' },
];

const maintenanceCosts = [
  { item: 'Preventive Maintenance', cost: 3200, frequency: 'Monthly', status: 'on-track' },
  { item: 'Inverter Servicing', cost: 2800, frequency: 'Quarterly', status: 'overdue' },
  { item: 'Panel Cleaning', cost: 1500, frequency: 'Bi-weekly', status: 'on-track' },
  { item: 'Electrical Inspection', cost: 1000, frequency: 'Annual', status: 'upcoming' },
];

// Animated counter component
function AnimatedCounter({ value, prefix = '', suffix = '', duration = 2000 }: { value: number, prefix?: string, suffix?: string, duration?: number }) {
  return <span>{prefix}{value.toLocaleString()}{suffix}</span>;
}

export default function CostAnalysis() {
  const [timeframe, setTimeframe] = useState('monthly');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track': return 'bg-green-100 text-green-800 border-green-200';
      case 'overdue': return 'bg-red-100 text-red-800 border-red-200';
      case 'upcoming': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'on-track': return <TrendingUp className="w-3 h-3" />;
      case 'overdue': return <AlertTriangle className="w-3 h-3" />;
      case 'upcoming': return <Activity className="w-3 h-3" />;
      default: return <Activity className="w-3 h-3" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Cost KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card className="group relative overflow-hidden bg-gradient-to-br from-red-50 to-pink-100 border-red-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-red-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <Calculator size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-red-900 truncate opacity-90">Total Costs</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-red-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={26500} prefix="$" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-red-100/90 to-red-50/90 rounded-full backdrop-blur-sm border border-red-200/50 shadow-sm">
                    <ArrowUp size={14} className="text-red-600" />
                    <span className="text-xs font-semibold text-red-700">+3.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-orange-50 to-yellow-100 border-orange-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-1000"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-orange-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <Wrench size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-orange-900 truncate opacity-90">Maintenance</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-orange-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={8500} prefix="$" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-orange-100/90 to-orange-50/90 rounded-full backdrop-blur-sm border border-orange-200/50 shadow-sm">
                    <ArrowUp size={14} className="text-orange-600" />
                    <span className="text-xs font-semibold text-orange-700">+2.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-2000"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-blue-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <Settings size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-blue-900 truncate opacity-90">Operations</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-blue-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={6200} prefix="$" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-100/90 to-blue-50/90 rounded-full backdrop-blur-sm border border-blue-200/50 shadow-sm">
                    <ArrowUp size={14} className="text-blue-600" />
                    <span className="text-xs font-semibold text-blue-700">+1.8%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-500"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-green-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <Shield size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-green-900 truncate opacity-90">Insurance</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-green-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={4800} prefix="$" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-green-100/90 to-green-50/90 rounded-full backdrop-blur-sm border border-green-200/50 shadow-sm">
                    <Activity size={14} className="text-green-600" />
                    <span className="text-xs font-semibold text-green-700">Stable</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cost Trends and Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Cost Trends</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Monthly analysis</p>
                </div>
              </div>
              <select 
                className="px-4 py-2 text-sm border border-gray-200 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-red-500/50"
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
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 via-pink-400 to-red-400 rounded-full opacity-60 animate-pulse"></div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={costTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    formatter={(value, name) => [`$${value.toLocaleString()}`, name]}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)'
                    }}
                  />
                  <Bar dataKey="maintenance" stackId="a" fill="#ef4444" />
                  <Bar dataKey="operations" stackId="a" fill="#f59e0b" />
                  <Bar dataKey="insurance" stackId="a" fill="#10b981" />
                  <Bar dataKey="gridFees" stackId="a" fill="#3b82f6" />
                  <Bar dataKey="others" stackId="a" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Cost Breakdown</CardTitle>
                <p className="text-sm text-gray-600 mt-1">Current month distribution</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              {costBreakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200/50 hover:shadow-md transition-all duration-300 hover:scale-[1.01] group">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="font-medium text-gray-900">{item.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">${item.amount.toLocaleString()}</div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-600">{item.percentage}%</span>
                      <span className={`${item.trend.startsWith('+') ? 'text-red-600' : item.trend.startsWith('-') ? 'text-green-600' : 'text-gray-600'}`}>
                        {item.trend}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Maintenance Cost Details */}
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-md">
              <Wrench className="w-4 h-4 text-white" />
            </div>
            <CardTitle className="bg-gradient-to-r from-orange-700 to-red-700 bg-clip-text text-transparent">Maintenance Cost Details</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {maintenanceCosts.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200/50 hover:shadow-md transition-all duration-300 hover:scale-[1.01] group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <Wrench className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.item}</h4>
                    <p className="text-sm text-gray-600">{item.frequency}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-3">
                  <div className="text-lg font-bold text-gray-900">${item.cost.toLocaleString()}</div>
                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-medium ${getStatusColor(item.status)}`}>
                    {getStatusIcon(item.status)}
                    {item.status.replace('-', ' ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cost Optimization Recommendations */}
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-md">
              <TrendingDown className="w-4 h-4 text-white" />
            </div>
            <CardTitle className="bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">Cost Optimization Opportunities</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-4 h-4 text-white" />
                </div>
                <h4 className="font-semibold text-green-900">Predictive Maintenance</h4>
              </div>
              <p className="text-sm text-green-800">Implement AI-driven predictive maintenance to reduce reactive maintenance costs by up to 25%.</p>
              <div className="mt-2 text-sm font-medium text-green-700">Potential savings: $2,100/month</div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200/50">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Settings className="w-4 h-4 text-white" />
                </div>
                <h4 className="font-semibold text-blue-900">Operations Optimization</h4>
              </div>
              <p className="text-sm text-blue-800">Automate routine operations and optimize energy consumption patterns.</p>
              <div className="mt-2 text-sm font-medium text-blue-700">Potential savings: $1,200/month</div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200/50">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <h4 className="font-semibold text-purple-900">Insurance Review</h4>
              </div>
              <p className="text-sm text-purple-800">Review and negotiate insurance premiums based on improved safety record.</p>
              <div className="mt-2 text-sm font-medium text-purple-700">Potential savings: $800/month</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}