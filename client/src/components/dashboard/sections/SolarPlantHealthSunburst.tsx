import { useState, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { apiRequest } from '@/lib/queryClient';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { 
  Activity, 
  Zap, 
  Thermometer, 
  Gauge, 
  AlertTriangle, 
  CheckCircle, 
  Sun, 
  Battery,
  Settings,
  TrendingUp,
  Wind,
  Cloud,
  Wrench,
  Shield
} from 'lucide-react';

interface HealthMetric {
  id: string;
  name: string;
  value: number;
  status: 'excellent' | 'good' | 'warning' | 'critical';
  category: string;
  icon: any;
  description: string;
}

interface HealthCategory {
  id: string;
  name: string;
  overallHealth: number;
  metrics: HealthMetric[];
  color: string;
  icon: any;
}

interface SunburstData {
  name: string;
  value: number;
  fill: string;
  category?: string;
  status?: string;
  description?: string;
  icon?: any;
}

export default function SolarPlantHealthSunburst() {
  const [selectedPlant, setSelectedPlant] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);

  const { data: plants } = useQuery({
    queryKey: ['/api/plants'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/plants', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
  });

  const { data: healthData, isLoading } = useQuery({
    queryKey: ['/api/plant-health', selectedPlant],
    queryFn: async () => {
      // Generate comprehensive plant health data
      const categories: HealthCategory[] = [
        {
          id: 'power-generation',
          name: 'Power Generation',
          overallHealth: 92,
          color: '#10b981',
          icon: Zap,
          metrics: [
            { id: 'current-output', name: 'Current Output', value: 94, status: 'excellent', category: 'power-generation', icon: Zap, description: 'Real-time power generation efficiency' },
            { id: 'daily-yield', name: 'Daily Yield', value: 88, status: 'good', category: 'power-generation', icon: Sun, description: 'Daily energy production vs expected' },
            { id: 'performance-ratio', name: 'Performance Ratio', value: 95, status: 'excellent', category: 'power-generation', icon: TrendingUp, description: 'Overall system performance efficiency' },
            { id: 'grid-connection', name: 'Grid Connection', value: 98, status: 'excellent', category: 'power-generation', icon: Activity, description: 'Grid synchronization and stability' }
          ]
        },
        {
          id: 'equipment-health',
          name: 'Equipment Health',
          overallHealth: 85,
          color: '#3b82f6',
          icon: Settings,
          metrics: [
            { id: 'inverter-status', name: 'Inverter Status', value: 89, status: 'good', category: 'equipment-health', icon: Settings, description: 'Inverter operational efficiency' },
            { id: 'panel-condition', name: 'Panel Condition', value: 92, status: 'excellent', category: 'equipment-health', icon: Shield, description: 'Solar panel physical and electrical health' },
            { id: 'cable-integrity', name: 'Cable Integrity', value: 78, status: 'warning', category: 'equipment-health', icon: Activity, description: 'DC and AC cable condition assessment' },
            { id: 'mounting-stability', name: 'Mounting System', value: 83, status: 'good', category: 'equipment-health', icon: Wrench, description: 'Structural mounting system integrity' }
          ]
        },
        {
          id: 'environmental',
          name: 'Environmental',
          overallHealth: 88,
          color: '#f59e0b',
          icon: Thermometer,
          metrics: [
            { id: 'temperature', name: 'Temperature', value: 85, status: 'good', category: 'environmental', icon: Thermometer, description: 'Operating temperature within optimal range' },
            { id: 'irradiance', name: 'Solar Irradiance', value: 91, status: 'excellent', category: 'environmental', icon: Sun, description: 'Solar radiation levels and consistency' },
            { id: 'weather-impact', name: 'Weather Impact', value: 87, status: 'good', category: 'environmental', icon: Cloud, description: 'Weather conditions effect on performance' },
            { id: 'air-quality', name: 'Air Quality', value: 89, status: 'good', category: 'environmental', icon: Wind, description: 'Dust and pollution impact on panels' }
          ]
        },
        {
          id: 'maintenance',
          name: 'Maintenance',
          overallHealth: 79,
          color: '#8b5cf6',
          icon: Wrench,
          metrics: [
            { id: 'cleaning-status', name: 'Cleaning Status', value: 75, status: 'warning', category: 'maintenance', icon: Wrench, description: 'Panel cleaning and dust removal status' },
            { id: 'inspection-schedule', name: 'Inspection Schedule', value: 90, status: 'excellent', category: 'maintenance', icon: CheckCircle, description: 'Preventive maintenance schedule adherence' },
            { id: 'component-age', name: 'Component Age', value: 72, status: 'warning', category: 'maintenance', icon: Battery, description: 'Equipment aging and replacement timeline' },
            { id: 'service-history', name: 'Service History', value: 80, status: 'good', category: 'maintenance', icon: Activity, description: 'Historical maintenance and repair record' }
          ]
        }
      ];

      return categories;
    },
    refetchInterval: 30000,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return '#10b981';
      case 'good': return '#3b82f6';
      case 'warning': return '#f59e0b';
      case 'critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent': return CheckCircle;
      case 'good': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'critical': return AlertTriangle;
      default: return Activity;
    }
  };

  // Prepare data for outer ring (categories)
  const outerRingData: SunburstData[] = healthData?.map(category => ({
    name: category.name,
    value: category.overallHealth,
    fill: category.color,
    category: category.id,
    description: `Overall ${category.name.toLowerCase()} score: ${category.overallHealth}%`
  })) || [];

  // Prepare data for inner ring (metrics of selected category)
  const innerRingData: SunburstData[] = selectedCategory 
    ? healthData?.find(cat => cat.id === selectedCategory)?.metrics.map(metric => ({
        name: metric.name,
        value: metric.value,
        fill: getStatusColor(metric.status),
        status: metric.status,
        description: metric.description
      })) || []
    : [];

  const handleCategoryClick = useCallback((data: any) => {
    if (data && data.category) {
      setSelectedCategory(selectedCategory === data.category ? null : data.category);
    }
  }, [selectedCategory]);

  const renderCustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-medium">{data.name}</p>
          <p className="text-sm text-muted-foreground">{data.description}</p>
          <p className="text-sm">
            <span className="font-medium">Health Score: </span>
            <span className={`font-bold ${
              data.value >= 90 ? 'text-green-600' : 
              data.value >= 75 ? 'text-blue-600' : 
              data.value >= 60 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {data.value}%
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const selectedCategoryData = selectedCategory ? healthData?.find(cat => cat.id === selectedCategory) : null;

  if (isLoading) {
    return (
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Solar Plant Health Sunburst</CardTitle>
          <CardDescription>Loading comprehensive health analytics...</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-600" />
            Solar Plant Health Sunburst
          </h2>
          <p className="text-muted-foreground">Interactive health analytics across all plant systems</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPlant} onValueChange={setSelectedPlant}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select Plant" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Plants</SelectItem>
              {plants?.map((plant: any) => (
                <SelectItem key={plant.id} value={plant.id}>
                  {plant.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => setSelectedCategory(null)}>
            Reset View
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Sunburst Visualization */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="w-5 h-5 text-blue-600" />
              Interactive Health Map
            </CardTitle>
            <CardDescription>
              {selectedCategory ? 
                `Detailed view: ${selectedCategoryData?.name} metrics` : 
                'Click on outer segments to drill down into specific health categories'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  {/* Outer Ring - Categories */}
                  <Pie
                    data={outerRingData}
                    cx="50%"
                    cy="50%"
                    innerRadius={120}
                    outerRadius={160}
                    paddingAngle={2}
                    dataKey="value"
                    onClick={handleCategoryClick}
                    className="cursor-pointer"
                  >
                    {outerRingData.map((entry, index) => (
                      <Cell 
                        key={`outer-cell-${index}`} 
                        fill={entry.fill}
                        stroke={selectedCategory === entry.category ? "#1f2937" : "transparent"}
                        strokeWidth={selectedCategory === entry.category ? 3 : 0}
                      />
                    ))}
                  </Pie>
                  
                  {/* Inner Ring - Metrics (if category selected) */}
                  {selectedCategory && innerRingData.length > 0 && (
                    <Pie
                      data={innerRingData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={110}
                      paddingAngle={1}
                      dataKey="value"
                    >
                      {innerRingData.map((entry, index) => (
                        <Cell key={`inner-cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                  )}
                  
                  <Tooltip content={renderCustomTooltip} />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Center Content */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  {selectedCategory ? (
                    <>
                      <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-blue-100 flex items-center justify-center">
                        {selectedCategoryData?.icon && <selectedCategoryData.icon className="w-8 h-8 text-blue-600" />}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">{selectedCategoryData?.name}</h3>
                      <p className="text-2xl font-bold text-blue-600">{selectedCategoryData?.overallHealth}%</p>
                      <p className="text-sm text-muted-foreground">Overall Health</p>
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center">
                        <Activity className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">System Health</h3>
                      <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                        {healthData ? Math.round(healthData.reduce((sum, cat) => sum + cat.overallHealth, 0) / healthData.length) : 0}%
                      </p>
                      <p className="text-sm text-muted-foreground">Click to explore</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Summary */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Health Categories</CardTitle>
              <CardDescription>Overall system health breakdown</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {healthData?.map((category) => {
                const Icon = category.icon;
                const isSelected = selectedCategory === category.id;
                return (
                  <div 
                    key={category.id}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleCategoryClick({ category: category.id })}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center`} style={{ backgroundColor: `${category.color}20` }}>
                          <Icon className="w-4 h-4" style={{ color: category.color }} />
                        </div>
                        <span className="font-medium text-sm">{category.name}</span>
                      </div>
                      <span className={`text-sm font-bold ${
                        category.overallHealth >= 90 ? 'text-green-600' : 
                        category.overallHealth >= 75 ? 'text-blue-600' : 
                        category.overallHealth >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {category.overallHealth}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-300" 
                        style={{ 
                          width: `${category.overallHealth}%`,
                          backgroundColor: category.color
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Detailed Metrics (when category selected) */}
          {selectedCategory && selectedCategoryData && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <selectedCategoryData.icon className="w-5 h-5" style={{ color: selectedCategoryData.color }} />
                  {selectedCategoryData.name} Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {selectedCategoryData.metrics.map((metric) => {
                  const StatusIcon = getStatusIcon(metric.status);
                  return (
                    <div key={metric.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                      <div className="flex items-center gap-2">
                        <StatusIcon className="w-4 h-4" style={{ color: getStatusColor(metric.status) }} />
                        <span className="text-sm font-medium">{metric.name}</span>
                      </div>
                      <Badge 
                        variant="outline" 
                        style={{ 
                          borderColor: getStatusColor(metric.status),
                          color: getStatusColor(metric.status)
                        }}
                      >
                        {metric.value}%
                      </Badge>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}