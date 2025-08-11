import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Database, Settings, Activity, HardDrive, Wifi, AlertTriangle, CheckCircle, Play, Pause, RotateCw } from 'lucide-react';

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
  const [location] = useLocation();
  const pathParts = location.split('/');
  const subsection = pathParts[3] || null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-100';
      case 'offline': return 'text-red-600 bg-red-100';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // Render subsection-specific content
  if (subsection === 'modbus') {
    return <ModbusConfiguration />;
  }

  if (subsection === 'connectivity') {
    return <ConnectivityStatus />;
  }

  if (subsection === 'testing') {
    return <TestingTools />;
  }

  return (
    <div className="space-y-6">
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

// Modbus Configuration Subsection
function ModbusConfiguration() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Modbus Configuration</h2>
        <p className="text-gray-600">Configure Modbus TCP/IP and RTU connections for data loggers</p>
      </div>

      {/* Configuration Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Modbus TCP/IP Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">IP Address</label>
                <Input defaultValue="192.168.1.100" />
              </div>
              <div>
                <label className="text-sm font-medium">Port</label>
                <Input defaultValue="502" />
              </div>
              <div>
                <label className="text-sm font-medium">Device ID</label>
                <Input defaultValue="1" />
              </div>
              <div>
                <label className="text-sm font-medium">Timeout (ms)</label>
                <Input defaultValue="3000" />
              </div>
            </div>
            <div className="flex space-x-2">
              <Button className="flex-1">
                <CheckCircle className="w-4 h-4 mr-2" />
                Test Connection
              </Button>
              <Button variant="outline" className="flex-1">
                Save Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Modbus RTU Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Serial Port</label>
                <Input defaultValue="/dev/ttyUSB0" />
              </div>
              <div>
                <label className="text-sm font-medium">Baud Rate</label>
                <Input defaultValue="9600" />
              </div>
              <div>
                <label className="text-sm font-medium">Data Bits</label>
                <Input defaultValue="8" />
              </div>
              <div>
                <label className="text-sm font-medium">Parity</label>
                <Input defaultValue="None" />
              </div>
            </div>
            <div className="flex space-x-2">
              <Button className="flex-1">
                <CheckCircle className="w-4 h-4 mr-2" />
                Test Connection
              </Button>
              <Button variant="outline" className="flex-1">
                Save Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Register Mapping Table */}
      <Card>
        <CardHeader>
          <CardTitle>Register Mapping Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Register</th>
                  <th className="text-left p-3">Parameter</th>
                  <th className="text-left p-3">Data Type</th>
                  <th className="text-left p-3">Scale Factor</th>
                  <th className="text-left p-3">Unit</th>
                  <th className="text-left p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">40001</td>
                  <td className="p-3">AC Power</td>
                  <td className="p-3">Uint16</td>
                  <td className="p-3">0.1</td>
                  <td className="p-3">W</td>
                  <td className="p-3">
                    <Button size="sm" variant="outline">Edit</Button>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">40002</td>
                  <td className="p-3">AC Voltage L1</td>
                  <td className="p-3">Uint16</td>
                  <td className="p-3">0.1</td>
                  <td className="p-3">V</td>
                  <td className="p-3">
                    <Button size="sm" variant="outline">Edit</Button>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">40003</td>
                  <td className="p-3">AC Current L1</td>
                  <td className="p-3">Uint16</td>
                  <td className="p-3">0.01</td>
                  <td className="p-3">A</td>
                  <td className="p-3">
                    <Button size="sm" variant="outline">Edit</Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4">
            <Button>
              <Database className="w-4 h-4 mr-2" />
              Add New Register
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Connectivity Status Subsection
function ConnectivityStatus() {
  const connectionStatus = [
    { device: 'SMA Data Logger Pro', status: 'connected', latency: '12ms', lastUpdate: '2 sec ago', packets: '1,247' },
    { device: 'Fronius DataManager', status: 'connected', latency: '18ms', lastUpdate: '1 sec ago', packets: '2,109' },
    { device: 'Huawei SmartLogger', status: 'disconnected', latency: 'N/A', lastUpdate: '15 min ago', packets: '0' },
    { device: 'SolarEdge Gateway', status: 'connected', latency: '8ms', lastUpdate: '1 sec ago', packets: '987' },
  ];

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Connectivity Status</h2>
        <p className="text-gray-600">Real-time connection monitoring for all data loggers</p>
      </div>

      {/* Connection Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Online Devices</p>
                <p className="text-2xl font-bold text-green-600">24/29</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Latency</p>
                <p className="text-2xl font-bold text-blue-600">14ms</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Data Rate</p>
                <p className="text-2xl font-bold text-purple-600">4.2k/min</p>
              </div>
              <Database className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Uptime</p>
                <p className="text-2xl font-bold text-emerald-600">99.2%</p>
              </div>
              <Wifi className="w-8 h-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Connection Status */}
      <Card>
        <CardHeader>
          <CardTitle>Device Connection Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {connectionStatus.map((connection, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${connection.status === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <div>
                    <h4 className="font-medium">{connection.device}</h4>
                    <p className="text-sm text-gray-600">
                      Latency: {connection.latency} • Last Update: {connection.lastUpdate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium">{connection.packets} packets</p>
                    <p className="text-xs text-gray-500">last hour</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Network Diagnostics */}
      <Card>
        <CardHeader>
          <CardTitle>Network Diagnostics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="flex-1 justify-start">
              <Activity className="w-4 h-4 mr-2" />
              Run Network Scan
            </Button>
            <Button variant="outline" className="flex-1 justify-start">
              <Wifi className="w-4 h-4 mr-2" />
              Test All Connections
            </Button>
            <Button variant="outline" className="flex-1 justify-start">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Testing Tools Subsection
function TestingTools() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Data Logger Testing Tools</h2>
        <p className="text-gray-600">Comprehensive testing and diagnostic tools for data loggers</p>
      </div>

      {/* Quick Test Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Testing Tools</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2 flex items-center">
                <Play className="w-4 h-4 mr-2 text-green-600" />
                Connectivity Test
              </h4>
              <p className="text-sm text-gray-600 mb-3">Test Modbus communication with all connected devices</p>
              <Button className="w-full">Run Connection Test</Button>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2 flex items-center">
                <HardDrive className="w-4 h-4 mr-2 text-blue-600" />
                Register Scanner
              </h4>
              <p className="text-sm text-gray-600 mb-3">Scan and map available registers from devices</p>
              <Button className="w-full" variant="outline">Scan Registers</Button>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2 flex items-center">
                <RotateCw className="w-4 h-4 mr-2 text-purple-600" />
                Performance Monitor
              </h4>
              <p className="text-sm text-gray-600 mb-3">Monitor data collection rates and error statistics</p>
              <Button className="w-full" variant="outline">Start Monitoring</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Testing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Manual Register Testing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Device Address</label>
                <Input placeholder="1" />
              </div>
              <div>
                <label className="text-sm font-medium">Register Address</label>
                <Input placeholder="40001" />
              </div>
              <div>
                <label className="text-sm font-medium">Function Code</label>
                <Input placeholder="3" />
              </div>
              <div>
                <label className="text-sm font-medium">Count</label>
                <Input placeholder="1" />
              </div>
            </div>
            <Button className="w-full">
              <Play className="w-4 h-4 mr-2" />
              Read Register
            </Button>
            <div className="mt-4 p-3 bg-gray-50 rounded">
              <p className="text-sm font-medium text-gray-700">Result:</p>
              <p className="text-sm text-gray-600 mt-1">Value: 2450 (0x0992)</p>
              <p className="text-sm text-gray-600">Status: Success</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm font-medium">Success Rate</span>
                <span className="text-sm text-green-600 font-bold">98.7%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm font-medium">Average Response Time</span>
                <span className="text-sm text-blue-600 font-bold">12ms</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm font-medium">Errors (Last 24h)</span>
                <span className="text-sm text-red-600 font-bold">3</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm font-medium">Data Points Collected</span>
                <span className="text-sm text-purple-600 font-bold">1,247,892</span>
              </div>
            </div>
            <Button className="w-full mt-4" variant="outline">
              <Activity className="w-4 h-4 mr-2" />
              View Detailed Analytics
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Diagnostic Results */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Test Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Timestamp</th>
                  <th className="text-left p-3">Test Type</th>
                  <th className="text-left p-3">Device</th>
                  <th className="text-left p-3">Result</th>
                  <th className="text-left p-3">Response Time</th>
                  <th className="text-left p-3">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">09:23:15</td>
                  <td className="p-3">Connection</td>
                  <td className="p-3">SMA Data Logger</td>
                  <td className="p-3"><Badge className="bg-green-100 text-green-800">Success</Badge></td>
                  <td className="p-3">12ms</td>
                  <td className="p-3">All registers accessible</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">09:22:45</td>
                  <td className="p-3">Register Scan</td>
                  <td className="p-3">Fronius DataManager</td>
                  <td className="p-3"><Badge className="bg-green-100 text-green-800">Success</Badge></td>
                  <td className="p-3">187ms</td>
                  <td className="p-3">Found 23 registers</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">09:21:30</td>
                  <td className="p-3">Connection</td>
                  <td className="p-3">Huawei SmartLogger</td>
                  <td className="p-3"><Badge className="bg-red-100 text-red-800">Failed</Badge></td>
                  <td className="p-3">Timeout</td>
                  <td className="p-3">Connection timeout after 5s</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}