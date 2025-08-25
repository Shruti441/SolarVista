import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PieChart, TrendingUp, Calculator, DollarSign, Clock, Target, BarChart3, ArrowUp, Activity, Sparkles } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

const roiProjection = [
  { year: 'Year 1', investment: -2800000, revenue: 780000, netCashFlow: -2020000, cumulativeFlow: -2020000 },
  { year: 'Year 2', investment: 0, revenue: 815000, netCashFlow: 815000, cumulativeFlow: -1205000 },
  { year: 'Year 3', investment: 0, revenue: 851000, netCashFlow: 851000, cumulativeFlow: -354000 },
  { year: 'Year 4', investment: 0, revenue: 889000, netCashFlow: 889000, cumulativeFlow: 535000 },
  { year: 'Year 5', investment: 0, revenue: 928000, netCashFlow: 928000, cumulativeFlow: 1463000 },
  { year: 'Year 10', investment: -200000, revenue: 1200000, netCashFlow: 1000000, cumulativeFlow: 6500000 },
  { year: 'Year 15', investment: -300000, revenue: 1350000, netCashFlow: 1050000, cumulativeFlow: 12800000 },
  { year: 'Year 20', investment: -400000, revenue: 1500000, netCashFlow: 1100000, cumulativeFlow: 19200000 },
  { year: 'Year 25', investment: -500000, revenue: 1650000, netCashFlow: 1150000, cumulativeFlow: 25800000 },
];

const investmentBreakdown = [
  { category: 'Solar Panels', amount: 1400000, percentage: 50, color: '#10b981' },
  { category: 'Inverters', amount: 560000, percentage: 20, color: '#3b82f6' },
  { category: 'Installation', amount: 420000, percentage: 15, color: '#f59e0b' },
  { category: 'Electrical & Grid', amount: 280000, percentage: 10, color: '#ef4444' },
  { category: 'Others', amount: 140000, percentage: 5, color: '#8b5cf6' },
];

const performanceMetrics = [
  { metric: 'Simple Payback', value: '7.2', unit: 'years', trend: 'good' },
  { metric: 'NPV (25 years)', value: '4.2', unit: 'M', trend: 'excellent' },
  { metric: 'IRR', value: '14.8', unit: '%', trend: 'excellent' },
  { metric: 'LCOE', value: '0.045', unit: '$/kWh', trend: 'good' },
];

// Animated counter component
function AnimatedCounter({ value, prefix = '', suffix = '', duration = 2000 }: { value: number, prefix?: string, suffix?: string, duration?: number }) {
  return <span>{prefix}{value.toLocaleString()}{suffix}</span>;
}

export default function ROIAnalysis() {
  const [calculatorInputs, setCalculatorInputs] = useState({
    initialInvestment: 2800000,
    annualRevenue: 780000,
    annualCosts: 162000,
    degradationRate: 0.5,
    discountRate: 8,
    projectLifespan: 25
  });

  const [showCalculator, setShowCalculator] = useState(false);

  const calculateROI = () => {
    const netAnnualIncome = calculatorInputs.annualRevenue - calculatorInputs.annualCosts;
    const simplePayback = calculatorInputs.initialInvestment / netAnnualIncome;
    const roi = ((netAnnualIncome * calculatorInputs.projectLifespan - calculatorInputs.initialInvestment) / calculatorInputs.initialInvestment) * 100;
    
    return {
      simplePayback: simplePayback.toFixed(1),
      roi: roi.toFixed(1),
      annualReturn: ((netAnnualIncome / calculatorInputs.initialInvestment) * 100).toFixed(1)
    };
  };

  const calculatedResults = calculateROI();

  return (
    <div className="space-y-6">
      {/* ROI KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {performanceMetrics.map((metric, index) => {
          const colors = {
            excellent: { bg: 'from-green-50 to-emerald-100', border: 'border-green-200', text: 'text-green-900', icon: 'text-green-600' },
            good: { bg: 'from-blue-50 to-cyan-100', border: 'border-blue-200', text: 'text-blue-900', icon: 'text-blue-600' },
            average: { bg: 'from-yellow-50 to-orange-100', border: 'border-yellow-200', text: 'text-yellow-900', icon: 'text-yellow-600' },
            poor: { bg: 'from-red-50 to-pink-100', border: 'border-red-200', text: 'text-red-900', icon: 'text-red-600' }
          };

          const colorClass = colors[metric.trend as keyof typeof colors];

          return (
            <Card key={index} className={`group relative overflow-hidden bg-gradient-to-br ${colorClass.bg} ${colorClass.border} shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]`}>
              <CardContent className="p-4 lg:p-6 relative">
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping" style={{ animationDelay: `${index * 500}ms` }}></div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                      <div className={`w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center ${colorClass.icon} bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40`}>
                        {index === 0 && <Clock size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />}
                        {index === 1 && <DollarSign size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />}
                        {index === 2 && <TrendingUp size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />}
                        {index === 3 && <BarChart3 size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />}
                      </div>
                      <div className="flex-1">
                        <p className={`text-xs lg:text-sm font-semibold ${colorClass.text} truncate opacity-90`}>{metric.metric}</p>
                        <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                      </div>
                    </div>
                    <p className={`text-xl lg:text-3xl font-bold ${colorClass.text} mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300`}>
                      <AnimatedCounter value={parseFloat(metric.value)} />
                      {metric.unit}
                    </p>
                    <div className="flex items-center">
                      <div className={`flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r ${colorClass.bg} rounded-full backdrop-blur-sm ${colorClass.border} shadow-sm`}>
                        <Target size={14} className={colorClass.icon} />
                        <span className={`text-xs font-semibold ${colorClass.text}`}>{metric.trend}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ROI Calculator */}
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-md">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <CardTitle className="bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent">ROI Calculator</CardTitle>
            </div>
            <Button 
              onClick={() => setShowCalculator(!showCalculator)}
              className="btn-modern"
            >
              {showCalculator ? 'Hide Calculator' : 'Show Calculator'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {showCalculator && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="initialInvestment">Initial Investment ($)</Label>
                  <Input
                    id="initialInvestment"
                    type="number"
                    value={calculatorInputs.initialInvestment}
                    onChange={(e) => setCalculatorInputs({...calculatorInputs, initialInvestment: Number(e.target.value)})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="annualRevenue">Annual Revenue ($)</Label>
                  <Input
                    id="annualRevenue"
                    type="number"
                    value={calculatorInputs.annualRevenue}
                    onChange={(e) => setCalculatorInputs({...calculatorInputs, annualRevenue: Number(e.target.value)})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="annualCosts">Annual Operating Costs ($)</Label>
                  <Input
                    id="annualCosts"
                    type="number"
                    value={calculatorInputs.annualCosts}
                    onChange={(e) => setCalculatorInputs({...calculatorInputs, annualCosts: Number(e.target.value)})}
                    className="mt-1"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="degradationRate">Annual Degradation Rate (%)</Label>
                  <Input
                    id="degradationRate"
                    type="number"
                    step="0.1"
                    value={calculatorInputs.degradationRate}
                    onChange={(e) => setCalculatorInputs({...calculatorInputs, degradationRate: Number(e.target.value)})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="discountRate">Discount Rate (%)</Label>
                  <Input
                    id="discountRate"
                    type="number"
                    step="0.1"
                    value={calculatorInputs.discountRate}
                    onChange={(e) => setCalculatorInputs({...calculatorInputs, discountRate: Number(e.target.value)})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="projectLifespan">Project Lifespan (years)</Label>
                  <Input
                    id="projectLifespan"
                    type="number"
                    value={calculatorInputs.projectLifespan}
                    onChange={(e) => setCalculatorInputs({...calculatorInputs, projectLifespan: Number(e.target.value)})}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200/50">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-900">Payback Period</span>
              </div>
              <div className="text-2xl font-bold text-blue-900">{calculatedResults.simplePayback} years</div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-900">Total ROI</span>
              </div>
              <div className="text-2xl font-bold text-green-900">{calculatedResults.roi}%</div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200/50">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-900">Annual Return</span>
              </div>
              <div className="text-2xl font-bold text-purple-900">{calculatedResults.annualReturn}%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ROI Projection and Investment Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Cumulative Cash Flow</CardTitle>
                <p className="text-sm text-gray-600 mt-1">25-year projection</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-emerald-400 to-green-400 rounded-full opacity-60 animate-pulse"></div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={roiProjection}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="year" stroke="#6b7280" angle={-45} textAnchor="end" height={80} />
                  <YAxis stroke="#6b7280" tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`} />
                  <Tooltip 
                    formatter={(value, name) => {
                      const formatted = value >= 1000000 ? `$${(value / 1000000).toFixed(1)}M` : `$${value.toLocaleString()}`;
                      return [formatted, 'Cumulative Flow'];
                    }}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="cumulativeFlow" 
                    stroke="#10b981" 
                    strokeWidth={3} 
                    dot={{ fill: '#10b981', r: 4 }}
                    activeDot={{ r: 8, fill: '#10b981' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <PieChart className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Investment Breakdown</CardTitle>
                <p className="text-sm text-gray-600 mt-1">Initial capital allocation</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-400 rounded-full opacity-60 animate-pulse"></div>
              <ResponsiveContainer width="100%" height={200}>
                <RechartsPieChart>
                  <Pie
                    data={investmentBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="amount"
                  >
                    {investmentBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Investment']}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)'
                    }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {investmentBreakdown.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm font-medium">{item.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold">${(item.amount / 1000).toFixed(0)}K</div>
                      <div className="text-xs text-gray-600">{item.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Performance Summary */}
      <Card className="glass-card animate-float">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-md">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <CardTitle className="bg-gradient-to-r from-emerald-700 to-green-700 bg-clip-text text-transparent">Investment Summary</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-900">Total Investment</span>
              </div>
              <div className="text-xl font-bold text-green-900">$2.8M</div>
              <div className="text-sm text-green-700">Initial capital</div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200/50">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-900">25-Year NPV</span>
              </div>
              <div className="text-xl font-bold text-blue-900">$4.2M</div>
              <div className="text-sm text-blue-700">At 8% discount</div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200/50">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-900">Total Returns</span>
              </div>
              <div className="text-xl font-bold text-purple-900">$7.0M</div>
              <div className="text-sm text-purple-700">Over 25 years</div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl border border-orange-200/50">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-orange-600" />
                <span className="font-semibold text-orange-900">Performance</span>
              </div>
              <div className="text-xl font-bold text-orange-900">Excellent</div>
              <div className="text-sm text-orange-700">Above industry avg</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}