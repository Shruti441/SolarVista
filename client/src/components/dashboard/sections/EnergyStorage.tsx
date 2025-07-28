import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Battery, Zap, TrendingUp, Shield, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockBatteryData = [
  { time: '00:00', charge: 85, discharge: 0 },
  { time: '06:00', charge: 82, discharge: 15 },
  { time: '12:00', charge: 95, discharge: 0 },
  { time: '18:00', charge: 78, discharge: 25 },
  { time: '24:00', charge: 85, discharge: 5 }
];

export default function EnergyStorage() {
  return (
    <div className="p-6 space-y-6">
      {/* Battery Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Capacity</p>
                <p className="text-2xl font-bold text-gray-900">50.4 kWh</p>
                <p className="text-sm text-green-600 mt-1">Optimal</p>
              </div>
              <Battery className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Current SOC</p>
                <p className="text-2xl font-bold text-gray-900">78%</p>
                <p className="text-sm text-blue-600 mt-1">Charging</p>
              </div>
              <Zap className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Power Output</p>
                <p className="text-2xl font-bold text-gray-900">12.5 kW</p>
                <p className="text-sm text-green-600 mt-1">+5% from avg</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Health Status</p>
                <p className="text-2xl font-bold text-gray-900">98%</p>
                <p className="text-sm text-green-600 mt-1">Excellent</p>
              </div>
              <Shield className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Battery Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Battery Charge/Discharge Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockBatteryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="charge" stroke="#10b981" strokeWidth={2} name="Charge %" />
                <Line type="monotone" dataKey="discharge" stroke="#f59e0b" strokeWidth={2} name="Discharge kW" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Battery Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Battery Bank 1</span>
                <Badge variant="outline" className="text-green-600">Online</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Battery Bank 2</span>
                <Badge variant="outline" className="text-green-600">Online</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Battery Bank 3</span>
                <Badge variant="outline" className="text-yellow-600">Maintenance</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Inverter Status</span>
                <Badge variant="outline" className="text-green-600">Active</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Temperature</span>
                <span className="text-sm">25°C</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Cycle Count</span>
                <span className="text-sm">1,847</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Battery Management Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Battery Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Battery className="w-4 h-4 mr-2" />
              Optimize Charging
            </Button>
            <Button variant="outline">
              <Shield className="w-4 h-4 mr-2" />
              Run Health Check
            </Button>
            <Button variant="outline">
              <TrendingUp className="w-4 h-4 mr-2" />
              Performance Report
            </Button>
            <Button variant="outline">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Maintenance Mode
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}