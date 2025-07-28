import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Zap, 
  Activity, 
  AlertTriangle, 
  CheckCircle,
  Settings,
  TrendingUp,
  TrendingDown,
  Thermometer,
  Gauge,
  Power,
  WifiOff
} from 'lucide-react';

export default function InverterStatus() {
  const { data: inverters, isLoading } = useQuery({
    queryKey: ['/api/inverters'],
    queryFn: async () => {
      // Simulate inverter data
      return [
        {
          id: 'inv-001',
          name: 'Inverter 1 - String A',
          plant: 'Solar Farm A',
          status: 'online',
          power: 45.2,
          maxPower: 50,
          efficiency: 94.5,
          temperature: 42.1,
          voltage: 380,
          current: 118.9,
          frequency: 50.02,
          dailyEnergy: 234.5,
          totalEnergy: 12450,
          alerts: [],
          lastUpdate: new Date().toISOString()
        },
        {
          id: 'inv-002',
          name: 'Inverter 2 - String B',
          plant: 'Solar Farm A',
          status: 'warning',
          power: 38.7,
          maxPower: 50,
          efficiency: 89.2,
          temperature: 55.3,
          voltage: 375,
          current: 103.2,
          frequency: 49.98,
          dailyEnergy: 198.3,
          totalEnergy: 11230,
          alerts: ['High Temperature'],
          lastUpdate: new Date().toISOString()
        },
        {
          id: 'inv-003',
          name: 'Inverter 3 - String C',
          plant: 'Solar Farm B',
          status: 'offline',
          power: 0,
          maxPower: 50,
          efficiency: 0,
          temperature: 25.1,
          voltage: 0,
          current: 0,
          frequency: 0,
          dailyEnergy: 0,
          totalEnergy: 9876,
          alerts: ['Communication Lost'],
          lastUpdate: new Date(Date.now() - 30 * 60000).toISOString()
        },
        {
          id: 'inv-004',
          name: 'Inverter 4 - Central',
          plant: 'Industrial Plant',
          status: 'online',
          power: 89.3,
          maxPower: 100,
          efficiency: 96.1,
          temperature: 38.9,
          voltage: 690,
          current: 129.4,
          frequency: 50.01,
          dailyEnergy: 567.8,
          totalEnergy: 45632,
          alerts: [],
          lastUpdate: new Date().toISOString()
        }
      ];
    },
    refetchInterval: 10000,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Inverter Status</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="h-8 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'offline':
        return <WifiOff className="h-4 w-4 text-red-600" />;
      default:
        return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const totalInverters = inverters?.length || 0;
  const onlineInverters = inverters?.filter((inv: any) => inv.status === 'online').length || 0;
  const warningInverters = inverters?.filter((inv: any) => inv.status === 'warning').length || 0;
  const offlineInverters = inverters?.filter((inv: any) => inv.status === 'offline').length || 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Inverter Status</h2>
          <p className="text-muted-foreground">Monitor all inverter units across your solar installations</p>
        </div>
        <Button>
          <Settings className="h-4 w-4 mr-2" />
          Configure Alerts
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Inverters</CardTitle>
            <Zap className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInverters}</div>
            <p className="text-xs text-muted-foreground">
              Across all plants
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{onlineInverters}</div>
            <p className="text-xs text-muted-foreground">
              {totalInverters > 0 ? Math.round((onlineInverters / totalInverters) * 100) : 0}% operational
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{warningInverters}</div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Offline</CardTitle>
            <WifiOff className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{offlineInverters}</div>
            <p className="text-xs text-muted-foreground">
              Require service
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Inverter Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {(inverters as any[])?.map((inverter: any) => (
          <Card key={inverter.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{inverter.name}</CardTitle>
                  <CardDescription>{inverter.plant}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(inverter.status)}`}></div>
                  <Badge variant={inverter.status === 'online' ? 'default' : 
                                 inverter.status === 'warning' ? 'secondary' : 'destructive'}>
                    {getStatusIcon(inverter.status)}
                    <span className="ml-1 capitalize">{inverter.status}</span>
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Power Output */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Power Output</span>
                  <span className="text-lg font-bold">{inverter.power} kW</span>
                </div>
                <Progress value={(inverter.power / inverter.maxPower) * 100} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0 kW</span>
                  <span>{inverter.maxPower} kW max</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Gauge className="h-3 w-3 text-blue-500" />
                    <span className="text-xs text-muted-foreground">Efficiency</span>
                  </div>
                  <div className="text-sm font-semibold">{inverter.efficiency}%</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Thermometer className="h-3 w-3 text-red-500" />
                    <span className="text-xs text-muted-foreground">Temperature</span>
                  </div>
                  <div className="text-sm font-semibold">{inverter.temperature}°C</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Power className="h-3 w-3 text-green-500" />
                    <span className="text-xs text-muted-foreground">Voltage</span>
                  </div>
                  <div className="text-sm font-semibold">{inverter.voltage} V</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Activity className="h-3 w-3 text-purple-500" />
                    <span className="text-xs text-muted-foreground">Current</span>
                  </div>
                  <div className="text-sm font-semibold">{inverter.current} A</div>
                </div>
              </div>

              {/* Energy Production */}
              <div className="space-y-2 pt-2 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Today's Energy:</span>
                  <span className="font-medium">{inverter.dailyEnergy} kWh</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Energy:</span>
                  <span className="font-medium">{inverter.totalEnergy.toLocaleString()} kWh</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Frequency:</span>
                  <span className="font-medium">{inverter.frequency} Hz</span>
                </div>
              </div>

              {/* Alerts */}
              {inverter.alerts && inverter.alerts.length > 0 && (
                <div className="space-y-2 pt-2 border-t">
                  <div className="flex items-center gap-1">
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium">Active Alerts</span>
                  </div>
                  {inverter.alerts.map((alert: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {alert}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Activity className="h-4 w-4 mr-1" />
                  View Details
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Settings className="h-4 w-4 mr-1" />
                  Configure
                </Button>
              </div>

              {/* Last Update */}
              <div className="text-xs text-muted-foreground text-center pt-2 border-t">
                Last updated: {new Date(inverter.lastUpdate).toLocaleString()}
              </div>
            </CardContent>

            {/* Status Indicator */}
            {inverter.status !== 'online' && (
              <div className="absolute top-2 right-2">
                <div className={`w-3 h-3 rounded-full animate-pulse ${getStatusColor(inverter.status)}`}></div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {(!inverters || (inverters as any[]).length === 0) && (
        <Card className="p-8 text-center">
          <div className="space-y-4">
            <Zap className="h-12 w-12 text-muted-foreground mx-auto" />
            <div>
              <h3 className="text-lg font-semibold">No Inverters Found</h3>
              <p className="text-muted-foreground">Configure your inverter connections to monitor their status</p>
            </div>
            <Button>Configure Inverters</Button>
          </div>
        </Card>
      )}
    </div>
  );
}