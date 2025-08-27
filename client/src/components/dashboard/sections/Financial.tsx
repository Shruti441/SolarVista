import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { DollarSign, TrendingUp, TrendingDown, Calculator, FileText, PieChart, Download, BarChart3, Target, Calendar, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useToast } from '@/hooks/use-toast';

const revenueData = [
  { month: 'Jan', revenue: 45000, costs: 12000, profit: 33000 },
  { month: 'Feb', revenue: 48000, costs: 11500, profit: 36500 },
  { month: 'Mar', revenue: 52000, costs: 13000, profit: 39000 },
  { month: 'Apr', revenue: 58000, costs: 14000, profit: 44000 },
  { month: 'May', revenue: 62000, costs: 12500, profit: 49500 },
  { month: 'Jun', revenue: 65000, costs: 13500, profit: 51500 },
];

const costBreakdown = [
  { category: 'Maintenance', amount: 8500, percentage: 32 },
  { category: 'Operations', amount: 6200, percentage: 23 },
  { category: 'Insurance', amount: 4800, percentage: 18 },
  { category: 'Grid Fees', amount: 3900, percentage: 15 },
  { category: 'Others', amount: 3100, percentage: 12 },
];

// Animated counter component
function AnimatedCounter({ value, prefix = '', suffix = '', duration = 2000 }: { value: number, prefix?: string, suffix?: string, duration?: number }) {
  return <span>{prefix}{value.toLocaleString()}{suffix}</span>;
}

export default function Financial() {
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [showCalculatorDialog, setShowCalculatorDialog] = useState(false);
  const [showAnalysisDialog, setShowAnalysisDialog] = useState(false);
  const [showBudgetDialog, setShowBudgetDialog] = useState(false);
  const { toast } = useToast();

  const [reportInputs, setReportInputs] = useState({
    reportType: 'monthly',
    dateRange: '2024-01',
    format: 'pdf',
    includeCharts: true
  });

  const [calculatorInputs, setCalculatorInputs] = useState({
    initialInvestment: 2800000,
    annualRevenue: 780000,
    annualCosts: 162000,
    projectLifespan: 25
  });

  const [budgetInputs, setBudgetInputs] = useState({
    year: '2024',
    maintenanceBudget: 102000,
    operationsBudget: 74400,
    contingencyPercentage: 10
  });

  const generateReport = () => {
    toast({
      title: "Report Generated",
      description: `Financial ${reportInputs.reportType} report for ${reportInputs.dateRange} has been generated successfully.`,
    });
    setShowReportDialog(false);
  };

  const calculateROI = () => {
    const netAnnualIncome = calculatorInputs.annualRevenue - calculatorInputs.annualCosts;
    const simplePayback = calculatorInputs.initialInvestment / netAnnualIncome;
    const roi = ((netAnnualIncome * calculatorInputs.projectLifespan - calculatorInputs.initialInvestment) / calculatorInputs.initialInvestment) * 100;
    
    toast({
      title: "ROI Calculated",
      description: `Payback: ${simplePayback.toFixed(1)} years, Total ROI: ${roi.toFixed(1)}%`,
    });
    setShowCalculatorDialog(false);
  };

  const runPerformanceAnalysis = () => {
    toast({
      title: "Performance Analysis Complete",
      description: "Comprehensive performance analysis has been generated with recommendations.",
    });
    setShowAnalysisDialog(false);
  };

  const saveBudgetPlan = () => {
    toast({
      title: "Budget Plan Saved",
      description: `Budget plan for ${budgetInputs.year} has been saved successfully.`,
    });
    setShowBudgetDialog(false);
  };

  return (
    <div className="space-y-6">
      {/* Financial KPI Cards */}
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
                    <TrendingUp size={14} className="text-green-600" />
                    <span className="text-xs font-semibold text-green-700">+12%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-red-50 to-pink-100 border-red-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-1000"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-red-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <Calculator size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-red-900 truncate opacity-90">Operating Costs</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-red-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={13500} prefix="₹" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-red-100/90 to-red-50/90 rounded-full backdrop-blur-sm border border-red-200/50 shadow-sm">
                    <TrendingUp size={14} className="text-red-600" />
                    <span className="text-xs font-semibold text-red-700">+3%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-100 border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-2000"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-blue-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <TrendingUp size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-blue-900 truncate opacity-90">Net Profit</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-blue-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={51500} prefix="₹" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-100/90 to-blue-50/90 rounded-full backdrop-blur-sm border border-blue-200/50 shadow-sm">
                    <TrendingUp size={14} className="text-blue-600" />
                    <span className="text-xs font-semibold text-blue-700">+15%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-purple-50 to-pink-100 border-purple-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02]">
          <CardContent className="p-4 lg:p-6 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-white/30 rounded-full animate-ping delay-500"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-purple-600 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-white/40">
                    <PieChart size={16} className="lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs lg:text-sm font-semibold text-purple-900 truncate opacity-90">ROI (Annual)</p>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-white/40 to-transparent rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-xl lg:text-3xl font-bold text-purple-900 mb-2 lg:mb-3 truncate group-hover:scale-105 transition-transform duration-300">
                  <AnimatedCounter value={18.5} suffix="%" />
                </p>
                <div className="flex items-center">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-purple-100/90 to-purple-50/90 rounded-full backdrop-blur-sm border border-purple-200/50 shadow-sm">
                    <Target size={14} className="text-purple-600" />
                    <span className="text-xs font-semibold text-purple-700">Above target</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue and Profit Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Revenue & Profit Trends</CardTitle>
                <p className="text-sm text-gray-600 mt-1">Monthly performance</p>
              </div>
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
                    formatter={(value) => [`₹${value.toLocaleString()}`, '']}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)'
                    }}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} name="Revenue" dot={{ fill: '#10b981', r: 6 }} />
                  <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={3} name="Profit" dot={{ fill: '#3b82f6', r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="chart-modern group">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-lg">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Cost Breakdown</CardTitle>
                <p className="text-sm text-gray-600 mt-1">Current month distribution</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 via-pink-400 to-red-400 rounded-full opacity-60 animate-pulse"></div>
              <div className="space-y-4 mt-4">
                {costBreakdown.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200/50 hover:shadow-md transition-all duration-300 hover:scale-[1.01] group">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                      <span className="font-medium text-gray-900">{item.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">₹{item.amount.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">{item.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Energy Production Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Energy Sold (MWh)</span>
                <span className="font-medium">2,450</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Average Price (₹/MWh)</span>
                <span className="font-medium">₹26.53</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Grid Export Revenue</span>
                <span className="font-medium">₹58,200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Renewable Credits</span>
                <span className="font-medium">₹6,800</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Cost Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">O&M Costs</span>
                <span className="font-medium">₹8,500</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Insurance Premium</span>
                <span className="font-medium">₹4,800</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Property Taxes</span>
                <span className="font-medium">₹2,100</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Financing Costs</span>
                <span className="font-medium">₹1,900</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Investment Returns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Initial Investment</span>
                <span className="font-medium">₹2.8M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Payback Period</span>
                <span className="font-medium">7.2 years</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">NPV (25 years)</span>
                <span className="font-medium text-green-600">₹4.2M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">IRR</span>
                <span className="font-medium text-green-600">14.8%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Actions */}
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <CardTitle className="bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent">Financial Management</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Generate Financial Report */}
            <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
              <DialogTrigger asChild>
                <Button className="btn-modern h-auto p-4 flex-col gap-2 group hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold">Generate Report</span>
                  <span className="text-xs opacity-80">Export financial data</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Generate Financial Report</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="reportType">Report Type</Label>
                    <Select value={reportInputs.reportType} onValueChange={(value) => setReportInputs({...reportInputs, reportType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly Report</SelectItem>
                        <SelectItem value="quarterly">Quarterly Report</SelectItem>
                        <SelectItem value="annual">Annual Report</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Input 
                      id="dateRange" 
                      value={reportInputs.dateRange} 
                      onChange={(e) => setReportInputs({...reportInputs, dateRange: e.target.value})}
                      placeholder="2024-01" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="format">Export Format</Label>
                    <Select value={reportInputs.format} onValueChange={(value) => setReportInputs({...reportInputs, format: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="excel">Excel</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={generateReport} className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* ROI Calculator */}
            <Dialog open={showCalculatorDialog} onOpenChange={setShowCalculatorDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" className="btn-modern h-auto p-4 flex-col gap-2 group hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold">ROI Calculator</span>
                  <span className="text-xs opacity-80">Calculate returns</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>ROI Calculator</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="initialInvestment">Initial Investment ($)</Label>
                    <Input 
                      id="initialInvestment" 
                      type="number" 
                      value={calculatorInputs.initialInvestment} 
                      onChange={(e) => setCalculatorInputs({...calculatorInputs, initialInvestment: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="annualRevenue">Annual Revenue ($)</Label>
                    <Input 
                      id="annualRevenue" 
                      type="number" 
                      value={calculatorInputs.annualRevenue} 
                      onChange={(e) => setCalculatorInputs({...calculatorInputs, annualRevenue: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="annualCosts">Annual Costs ($)</Label>
                    <Input 
                      id="annualCosts" 
                      type="number" 
                      value={calculatorInputs.annualCosts} 
                      onChange={(e) => setCalculatorInputs({...calculatorInputs, annualCosts: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="projectLifespan">Project Lifespan (years)</Label>
                    <Input 
                      id="projectLifespan" 
                      type="number" 
                      value={calculatorInputs.projectLifespan} 
                      onChange={(e) => setCalculatorInputs({...calculatorInputs, projectLifespan: Number(e.target.value)})}
                    />
                  </div>
                  <Button onClick={calculateROI} className="w-full">
                    <Calculator className="w-4 h-4 mr-2" />
                    Calculate ROI
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Performance Analysis */}
            <Dialog open={showAnalysisDialog} onOpenChange={setShowAnalysisDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" className="btn-modern h-auto p-4 flex-col gap-2 group hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold">Performance Analysis</span>
                  <span className="text-xs opacity-80">Analyze performance</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Performance Analysis</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-green-900">Revenue Performance</span>
                    </div>
                    <p className="text-sm text-green-800">Revenue is trending upward with 12% growth this month.</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200/50">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      <span className="font-semibold text-yellow-900">Cost Management</span>
                    </div>
                    <p className="text-sm text-yellow-800">Operating costs increased by 3%. Review maintenance scheduling for optimization.</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold text-blue-900">ROI Target</span>
                    </div>
                    <p className="text-sm text-blue-800">Current ROI of 18.5% exceeds target by 3.5%. Performance is excellent.</p>
                  </div>
                  <Button onClick={runPerformanceAnalysis} className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Generate Full Analysis
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Budget Planning */}
            <Dialog open={showBudgetDialog} onOpenChange={setShowBudgetDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" className="btn-modern h-auto p-4 flex-col gap-2 group hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold">Budget Planning</span>
                  <span className="text-xs opacity-80">Plan future budgets</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Budget Planning</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="year">Planning Year</Label>
                    <Select value={budgetInputs.year} onValueChange={(value) => setBudgetInputs({...budgetInputs, year: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                        <SelectItem value="2026">2026</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="maintenanceBudget">Maintenance Budget ($)</Label>
                    <Input 
                      id="maintenanceBudget" 
                      type="number" 
                      value={budgetInputs.maintenanceBudget} 
                      onChange={(e) => setBudgetInputs({...budgetInputs, maintenanceBudget: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="operationsBudget">Operations Budget ($)</Label>
                    <Input 
                      id="operationsBudget" 
                      type="number" 
                      value={budgetInputs.operationsBudget} 
                      onChange={(e) => setBudgetInputs({...budgetInputs, operationsBudget: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="contingencyPercentage">Contingency (%)</Label>
                    <Input 
                      id="contingencyPercentage" 
                      type="number" 
                      value={budgetInputs.contingencyPercentage} 
                      onChange={(e) => setBudgetInputs({...budgetInputs, contingencyPercentage: Number(e.target.value)})}
                    />
                  </div>
                  <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                    <div className="text-sm font-semibold text-gray-900 mb-2">Budget Summary</div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Maintenance:</span>
                        <span>${budgetInputs.maintenanceBudget.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Operations:</span>
                        <span>${budgetInputs.operationsBudget.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Contingency:</span>
                        <span>${((budgetInputs.maintenanceBudget + budgetInputs.operationsBudget) * budgetInputs.contingencyPercentage / 100).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-semibold border-t pt-1 mt-2">
                        <span>Total Budget:</span>
                        <span>${(budgetInputs.maintenanceBudget + budgetInputs.operationsBudget + ((budgetInputs.maintenanceBudget + budgetInputs.operationsBudget) * budgetInputs.contingencyPercentage / 100)).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <Button onClick={saveBudgetPlan} className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Save Budget Plan
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}