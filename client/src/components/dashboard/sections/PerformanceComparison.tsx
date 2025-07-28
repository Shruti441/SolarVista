import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Sun, 
  Calendar,
  BarChart3,
  LineChart as LineChartIcon,
  Filter
} from 'lucide-react';

export default function PerformanceComparison() {
  const [timeRange, setTimeRange] = useState('7d');
  const [chartType, setChartType] = useState('bar');
  const [metric, setMetric] = useState('energy');

  const { data: plants, isLoading: plantsLoading } = useQuery({
    queryKey: ['/api/plants'],
    refetchInterval: 30000,
  });

  const { data: performanceData, isLoading: dataLoading } = useQuery({
    queryKey: ['/api/performance-comparison', timeRange, metric],
    queryFn: async () => {
      // Simulate performance comparison data
      return [
        { name: 'Solar Farm A', energy: 1245, power: 234, efficiency: 89, expected: 1300 },
        { name: 'Solar Farm B', energy: 987, power: 198, efficiency: 92, expected: 1100 },
        { name: 'Solar Farm C', energy: 1567, power: 287, efficiency: 85, expected: 1600 },
        { name: 'Industrial Plant', energy: 2234, power: 445, efficiency: 91, expected: 2400 },
        { name: 'Residential Complex', energy: 567, power: 123, efficiency: 88, expected: 650 },
      ];
    },
  });

  const isLoading = plantsLoading || dataLoading;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Performance Comparison</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>
      </div>
    );
  }

  const getBestPerformer = () => {
    if (!performanceData) return null;
    return performanceData.reduce((best, current) => 
      current.efficiency > best.efficiency ? current : best
    );
  };

  const getWorstPerformer = () => {
    if (!performanceData) return null;
    return performanceData.reduce((worst, current) => 
      current.efficiency < worst.efficiency ? current : worst
    );
  };

  const bestPerformer = getBestPerformer();
  const worstPerformer = getWorstPerformer();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Performance Comparison</h2>
          <p className="text-muted-foreground">Compare performance across all solar installations</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
            </SelectContent>
          </Select>
          <Select value={metric} onValueChange={setMetric}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="energy">Energy Production</SelectItem>
              <SelectItem value="power">Power Output</SelectItem>
              <SelectItem value="efficiency">Efficiency</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      {/* Performance Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Performer</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {bestPerformer?.name || 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground">
              {bestPerformer?.efficiency}% efficiency
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Needs Attention</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {worstPerformer?.name || 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground">
              {worstPerformer?.efficiency}% efficiency
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Efficiency</CardTitle>
            <Sun className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {performanceData ? 
                Math.round(performanceData.reduce((sum, p) => sum + p.efficiency, 0) / performanceData.length) : 0
              }%
            </div>
            <p className="text-xs text-muted-foreground">
              Across all plants
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Production</CardTitle>
            <Zap className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {performanceData ? 
                performanceData.reduce((sum, p) => sum + p.energy, 0).toLocaleString() : 0
              } kWh
            </div>
            <p className="text-xs text-muted-foreground">
              {timeRange === '24h' ? 'Today' : `Last ${timeRange}`}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Performance Comparison Chart</CardTitle>
              <CardDescription>
                Compare {metric} across all solar installations
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button 
                variant={chartType === 'bar' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setChartType('bar')}
              >
                <BarChart3 className="h-4 w-4" />
              </Button>
              <Button 
                variant={chartType === 'line' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setChartType('line')}
              >
                <LineChartIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar 
                    dataKey={metric} 
                    fill="#3b82f6" 
                    name={metric === 'energy' ? 'Energy (kWh)' : metric === 'power' ? 'Power (kW)' : 'Efficiency (%)'}
                  />
                  {metric === 'energy' && (
                    <Bar 
                      dataKey="expected" 
                      fill="#e5e7eb" 
                      name="Expected (kWh)"
                    />
                  )}
                </BarChart>
              ) : (
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey={metric} 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name={metric === 'energy' ? 'Energy (kWh)' : metric === 'power' ? 'Power (kW)' : 'Efficiency (%)'}
                  />
                  {metric === 'energy' && (
                    <Line 
                      type="monotone" 
                      dataKey="expected" 
                      stroke="#e5e7eb" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Expected (kWh)"
                    />
                  )}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Performance Metrics</CardTitle>
          <CardDescription>
            Comprehensive performance data for all installations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Plant Name</th>
                  <th className="text-right p-2">Energy (kWh)</th>
                  <th className="text-right p-2">Power (kW)</th>
                  <th className="text-right p-2">Efficiency (%)</th>
                  <th className="text-right p-2">Expected (kWh)</th>
                  <th className="text-right p-2">Performance</th>
                  <th className="text-center p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {performanceData?.map((plant) => {
                  const performanceRatio = (plant.energy / plant.expected) * 100;
                  return (
                    <tr key={plant.name} className="border-b hover:bg-gray-50">
                      <td className="p-2 font-medium">{plant.name}</td>
                      <td className="p-2 text-right">{plant.energy.toLocaleString()}</td>
                      <td className="p-2 text-right">{plant.power}</td>
                      <td className="p-2 text-right">{plant.efficiency}%</td>
                      <td className="p-2 text-right">{plant.expected.toLocaleString()}</td>
                      <td className="p-2 text-right">
                        <span className={`font-medium ${
                          performanceRatio >= 95 ? 'text-green-600' : 
                          performanceRatio >= 85 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {performanceRatio.toFixed(1)}%
                        </span>
                      </td>
                      <td className="p-2 text-center">
                        <Badge variant={
                          performanceRatio >= 95 ? 'default' : 
                          performanceRatio >= 85 ? 'secondary' : 'destructive'
                        }>
                          {performanceRatio >= 95 ? 'Excellent' : 
                           performanceRatio >= 85 ? 'Good' : 'Needs Attention'}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}