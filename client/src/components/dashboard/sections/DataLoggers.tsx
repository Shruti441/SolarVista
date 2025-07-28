import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Database, Settings, Activity, HardDrive, Wifi, AlertTriangle, CheckCircle } from 'lucide-react';

const dataLoggers = [
  { id: 1, name: 'SMA Data Logger Pro', plant: 'Solar Plant A', protocol: 'Modbus TCP', status: 'online', ip: '192.168.1.100', lastSeen: '2 min ago' },
  { id: 2, name: 'Fronius DataManager', plant: 'Solar Plant B', protocol: 'SunSpec', status: 'online', ip: '192.168.1.101', lastSeen: '1 min ago' },
  { id: 3, name: 'Huawei SmartLogger', plant: 'Solar Plant C', protocol: 'Modbus RTU', status: 'offline', ip: '192.168.1.102', lastSeen: '15 min ago' },
  { id: 4, name: 'SolarEdge Gateway', plant: 'Solar Plant D', protocol: 'SolarEdge API', status: 'online', ip: '192.168.1.103', lastSeen: '30 sec ago' },
];

const communicationProtocols = [
  { name: 'Modbus TCP/IP', port: 502, devices: 12, status: 'active' },
  { name: 'Modbus RTU (RS485)', baud: 9600, devices: 8, status: 'active' },
  { name: 'SunSpec Protocol', port: 502, devices: 6, status: 'active' },
  { name: 'IEC 61850', port: 102, devices: 3, status: 'active' },
];

export default function DataLoggers() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-100';
      case 'offline': return 'text-red-600 bg-red-100';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Data Logger Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Data Loggers</p>
                <p className="text-2xl font-bold text-gray-900">29</p>
                <p className="text-sm text-green-600 mt-1">24 Online</p>
              </div>
              <Database className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Connections</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
                <p className="text-sm text-green-600 mt-1">83% uptime</p>
              </div>
              <Wifi className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Data Points/Min</p>
                <p className="text-2xl font-bold text-gray-900">1,247</p>
                <p className="text-sm text-blue-600 mt-1">Real-time streaming</p>
              </div>
              <Activity className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Storage Used</p>
                <p className="text-2xl font-bold text-gray-900">2.8 TB</p>
                <p className="text-sm text-yellow-600 mt-1">68% capacity</p>
              </div>
              <HardDrive className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Logger Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Data Logger Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dataLoggers.map((logger) => (
                <div key={logger.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{logger.name}</h4>
                      <Badge className={getStatusColor(logger.status)}>{logger.status}</Badge>
                    </div>
                    <p className="text-sm text-gray-600">{logger.plant}</p>
                    <p className="text-sm text-gray-500">{logger.protocol} • {logger.ip}</p>
                    <p className="text-xs text-gray-400">Last seen: {logger.lastSeen}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Settings className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Activity className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Communication Protocols</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {communicationProtocols.map((protocol, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{protocol.name}</h4>
                    <p className="text-sm text-gray-600">
                      {protocol.port ? `Port: ${protocol.port}` : `Baud: ${protocol.baud}`} • {protocol.devices} devices
                    </p>
                  </div>
                  <Badge variant="outline" className="text-green-600">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {protocol.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modbus Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Modbus Configuration & Testing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-medium">TCP Configuration</h3>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">IP Address:</span>
                    <p>192.168.1.100</p>
                  </div>
                  <div>
                    <span className="font-medium">Port:</span>
                    <p>502</p>
                  </div>
                  <div>
                    <span className="font-medium">Device Address:</span>
                    <p>1</p>
                  </div>
                  <div>
                    <span className="font-medium">Timeout:</span>
                    <p>3000ms</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-medium">RTU Configuration</h3>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Serial Port:</span>
                    <p>/dev/ttyUSB0</p>
                  </div>
                  <div>
                    <span className="font-medium">Baud Rate:</span>
                    <p>9600</p>
                  </div>
                  <div>
                    <span className="font-medium">Data Bits:</span>
                    <p>8</p>
                  </div>
                  <div>
                    <span className="font-medium">Parity:</span>
                    <p>None</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Register Mapping */}
      <Card>
        <CardHeader>
          <CardTitle>SunSpec Register Mapping</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Register</th>
                  <th className="text-left p-2">Parameter</th>
                  <th className="text-left p-2">Unit</th>
                  <th className="text-left p-2">Current Value</th>
                  <th className="text-left p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-2">40001</td>
                  <td className="p-2">AC Power</td>
                  <td className="p-2">W</td>
                  <td className="p-2">2,450</td>
                  <td className="p-2"><Badge variant="outline" className="text-green-600">Active</Badge></td>
                </tr>
                <tr className="border-b">
                  <td className="p-2">40002</td>
                  <td className="p-2">AC Voltage L1</td>
                  <td className="p-2">V</td>
                  <td className="p-2">240.5</td>
                  <td className="p-2"><Badge variant="outline" className="text-green-600">Active</Badge></td>
                </tr>
                <tr className="border-b">
                  <td className="p-2">40003</td>
                  <td className="p-2">AC Current L1</td>
                  <td className="p-2">A</td>
                  <td className="p-2">10.2</td>
                  <td className="p-2"><Badge variant="outline" className="text-green-600">Active</Badge></td>
                </tr>
                <tr className="border-b">
                  <td className="p-2">40004</td>
                  <td className="p-2">DC Voltage String 1</td>
                  <td className="p-2">V</td>
                  <td className="p-2">485.3</td>
                  <td className="p-2"><Badge variant="outline" className="text-green-600">Active</Badge></td>
                </tr>
                <tr className="border-b">
                  <td className="p-2">40005</td>
                  <td className="p-2">DC Current String 1</td>
                  <td className="p-2">A</td>
                  <td className="p-2">5.1</td>
                  <td className="p-2"><Badge variant="outline" className="text-green-600">Active</Badge></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Testing Tools */}
      <Card>
        <CardHeader>
          <CardTitle>Data Logger Testing Tools</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Connectivity Test</h4>
              <p className="text-sm text-gray-600 mb-3">Test Modbus communication with all connected devices</p>
              <Button className="w-full">
                <Wifi className="w-4 h-4 mr-2" />
                Run Connection Test
              </Button>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Register Scanner</h4>
              <p className="text-sm text-gray-600 mb-3">Scan and map available registers from devices</p>
              <Button className="w-full" variant="outline">
                <HardDrive className="w-4 h-4 mr-2" />
                Scan Registers
              </Button>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Performance Monitor</h4>
              <p className="text-sm text-gray-600 mb-3">Monitor data collection rates and error statistics</p>
              <Button className="w-full" variant="outline">
                <Activity className="w-4 h-4 mr-2" />
                Monitor Performance
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Data Logger Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button>
              <Database className="w-4 h-4 mr-2" />
              Add New Logger
            </Button>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Configure Protocols
            </Button>
            <Button variant="outline">
              <Activity className="w-4 h-4 mr-2" />
              Export Configuration
            </Button>
            <Button variant="outline">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Diagnostic Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}