import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gauge, Zap, TrendingUp, Activity, AlertTriangle, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockPowerData = [
  { time: '06:00', power: 0 },
  { time: '08:00', power: 450 },
  { time: '10:00', power: 1200 },
  { time: '12:00', power: 2100 },
  { time: '14:00', power: 1950 },
  { time: '16:00', power: 1400 },
  { time: '18:00', power: 680 },
  { time: '20:00', power: 0 }
];

// Live Dashboard Component
export function LiveDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Live Power</p>
                <p className="text-2xl font-bold text-gray-900">1.85 MW</p>
                <p className="text-sm text-green-600 mt-1">↑ 12% from avg</p>
              </div>
              <Gauge className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Grid Export</p>
                <p className="text-2xl font-bold text-gray-900">1.72 MW</p>
                <p className="text-sm text-blue-600 mt-1">Active</p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Irradiance</p>
                <p className="text-2xl font-bold text-gray-900">850 W/m²</p>
                <p className="text-sm text-yellow-600 mt-1">Peak conditions</p>
              </div>
              <TrendingUp className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">System Health</p>
                <p className="text-2xl font-bold text-gray-900">98%</p>
                <p className="text-sm text-green-600 mt-1">All systems OK</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Real-time Power Generation</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockPowerData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="power" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

// Inverter Status Component
export function InverterStatus() {
  const inverters = [
    { id: 1, name: 'SMA STP 60-10', plant: 'Solar Plant A', power: 58.2, status: 'online', efficiency: 97.5 },
    { id: 2, name: 'Fronius Symo 20.0', plant: 'Solar Plant B', power: 19.8, status: 'online', efficiency: 96.8 },
    { id: 3, name: 'Huawei SUN2000-40KTL', plant: 'Solar Plant C', power: 0, status: 'maintenance', efficiency: 0 },
    { id: 4, name: 'SolarEdge SE25K', plant: 'Solar Plant D', power: 24.5, status: 'online', efficiency: 98.1 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {inverters.map((inverter) => (
          <Card key={inverter.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Zap className="w-8 h-8 text-orange-600" />
                  <div>
                    <h3 className="font-semibold text-lg">{inverter.name}</h3>
                    <p className="text-gray-600">{inverter.plant}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Power Output</p>
                    <p className="font-semibold">{inverter.power} kW</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Efficiency</p>
                    <p className="font-semibold">{inverter.efficiency}%</p>
                  </div>
                  <Badge variant={inverter.status === 'online' ? 'default' : 'secondary'}>
                    {inverter.status}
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

// Performance Analytics Component
export function PerformanceAnalytics() {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Capacity Factor</span>
                <span className="font-semibold">24.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Performance Ratio</span>
                <span className="font-semibold">87.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Availability</span>
                <span className="font-semibold">99.1%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Energy Yield</span>
                <span className="font-semibold">1,456 kWh/kWp</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <div>
                  <p className="font-medium text-yellow-800">Inverter #3 Offline</p>
                  <p className="text-sm text-yellow-700">Maintenance required</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">All Other Systems Operational</p>
                  <p className="text-sm text-green-700">Performance within normal range</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Grid Connection Component
export function GridConnection() {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Grid Frequency</p>
                <p className="text-2xl font-bold text-gray-900">59.98 Hz</p>
                <p className="text-sm text-green-600 mt-1">Normal</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Grid Voltage</p>
                <p className="text-2xl font-bold text-gray-900">240.5 V</p>
                <p className="text-sm text-green-600 mt-1">Stable</p>
              </div>
              <Zap className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Power Factor</p>
                <p className="text-2xl font-bold text-gray-900">0.98</p>
                <p className="text-sm text-green-600 mt-1">Excellent</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Grid Connection Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">Main Grid Connection</h4>
                <p className="text-sm text-gray-600">Utility interconnection point</p>
              </div>
              <Badge variant="default" className="text-green-600">Connected</Badge>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">Protection System</h4>
                <p className="text-sm text-gray-600">Grid protection relays</p>
              </div>
              <Badge variant="default" className="text-green-600">Active</Badge>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">Revenue Meter</h4>
                <p className="text-sm text-gray-600">Bi-directional energy measurement</p>
              </div>
              <Badge variant="default" className="text-green-600">Online</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}