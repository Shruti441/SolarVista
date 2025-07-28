import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DollarSign, TrendingUp, TrendingDown, Calculator, FileText, PieChart } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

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

export default function Financial() {
  return (
    <div className="p-6 space-y-6">
      {/* Financial KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                <p className="text-2xl font-bold text-gray-900">$65,000</p>
                <p className="text-sm text-green-600 mt-1 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +12% vs last month
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Operating Costs</p>
                <p className="text-2xl font-bold text-gray-900">$13,500</p>
                <p className="text-sm text-red-600 mt-1 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +3% vs last month
                </p>
              </div>
              <Calculator className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Net Profit</p>
                <p className="text-2xl font-bold text-gray-900">$51,500</p>
                <p className="text-sm text-green-600 mt-1 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +15% vs last month
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">ROI (Annual)</p>
                <p className="text-2xl font-bold text-gray-900">18.5%</p>
                <p className="text-sm text-green-600 mt-1">Above target</p>
              </div>
              <PieChart className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue and Profit Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue & Profit Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Revenue" />
                <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={2} name="Profit" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {costBreakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center flex-1">
                    <div className="w-3 h-3 rounded-full bg-blue-500 mr-3"></div>
                    <span className="text-sm font-medium">{item.category}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">{item.percentage}%</span>
                    <span className="text-sm font-medium">${item.amount.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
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
                <span className="text-sm">Average Price ($/MWh)</span>
                <span className="font-medium">$26.53</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Grid Export Revenue</span>
                <span className="font-medium">$58,200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Renewable Credits</span>
                <span className="font-medium">$6,800</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cost Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">O&M Costs</span>
                <span className="font-medium">$8,500</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Insurance Premium</span>
                <span className="font-medium">$4,800</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Property Taxes</span>
                <span className="font-medium">$2,100</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Financing Costs</span>
                <span className="font-medium">$1,900</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Investment Returns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Initial Investment</span>
                <span className="font-medium">$2.8M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Payback Period</span>
                <span className="font-medium">7.2 years</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">NPV (25 years)</span>
                <span className="font-medium text-green-600">$4.2M</span>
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
      <Card>
        <CardHeader>
          <CardTitle>Financial Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button>
              <FileText className="w-4 h-4 mr-2" />
              Generate Financial Report
            </Button>
            <Button variant="outline">
              <Calculator className="w-4 h-4 mr-2" />
              ROI Calculator
            </Button>
            <Button variant="outline">
              <TrendingUp className="w-4 h-4 mr-2" />
              Performance Analysis
            </Button>
            <Button variant="outline">
              <DollarSign className="w-4 h-4 mr-2" />
              Budget Planning
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}