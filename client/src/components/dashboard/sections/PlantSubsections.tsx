import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, Map, BarChart3, Activity, TrendingUp } from 'lucide-react';

// Plant List Component
export function PlantList() {
  const plants = [
    { id: 1, name: 'Solar Plant A', location: 'Arizona', capacity: '2.5 MW', status: 'online', efficiency: '94%' },
    { id: 2, name: 'Solar Plant B', location: 'California', capacity: '1.8 MW', status: 'online', efficiency: '92%' },
    { id: 3, name: 'Solar Plant C', location: 'Nevada', capacity: '3.2 MW', status: 'maintenance', efficiency: '0%' },
    { id: 4, name: 'Solar Plant D', location: 'Texas', capacity: '4.1 MW', status: 'online', efficiency: '96%' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {plants.map((plant) => (
          <Card key={plant.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Building2 className="w-8 h-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-lg">{plant.name}</h3>
                    <p className="text-gray-600">{plant.location} • {plant.capacity}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Efficiency</p>
                    <p className="font-semibold">{plant.efficiency}</p>
                  </div>
                  <Badge variant={plant.status === 'online' ? 'default' : 'secondary'}>
                    {plant.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Plant Map Component
export function PlantMap() {
  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Solar Plant Locations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Map className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">Interactive map will be loaded here</p>
              <p className="text-sm text-gray-500">Showing 4 active solar installations</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Plant Comparison Component
export function PlantComparison() {
  const comparisonData = [
    { plant: 'Solar Plant A', power: 2.1, efficiency: 94, revenue: 45000 },
    { plant: 'Solar Plant B', power: 1.6, efficiency: 92, revenue: 32000 },
    { plant: 'Solar Plant C', power: 0, efficiency: 0, revenue: 0 },
    { plant: 'Solar Plant D', power: 3.8, efficiency: 96, revenue: 68000 },
  ];

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Performance Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4">Plant</th>
                  <th className="text-left p-4">Current Power (MW)</th>
                  <th className="text-left p-4">Efficiency (%)</th>
                  <th className="text-left p-4">Monthly Revenue</th>
                  <th className="text-left p-4">Performance</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((plant, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-4 font-medium">{plant.plant}</td>
                    <td className="p-4">{plant.power.toFixed(1)}</td>
                    <td className="p-4">{plant.efficiency}%</td>
                    <td className="p-4">${plant.revenue.toLocaleString()}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-green-600">Good</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}