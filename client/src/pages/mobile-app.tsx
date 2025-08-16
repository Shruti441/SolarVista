import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WorkOrderCard } from '@/components/mobile/WorkOrderCard';
import { PhotoCapture } from '@/components/mobile/PhotoCapture';
import { OfflineSync } from '@/components/mobile/OfflineSync';
import { 
  Smartphone, 
  MapPin, 
  Camera, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  Settings, 
  Download,
  Wifi,
  WifiOff,
  Battery,
  Sun,
  Thermometer,
  Zap,
  QrCode,
  Navigation,
  Wrench
} from 'lucide-react';

export default function MobileApp() {
  const [isOnline, setIsOnline] = useState(true);
  const [showPhotoCapture, setShowPhotoCapture] = useState(false);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<string | null>(null);
  
  const workOrders = [
    { 
      id: 'WO-001', 
      plant: 'Solar Plant A', 
      type: 'Maintenance', 
      priority: 'high' as const, 
      status: 'assigned',
      assignedTime: '08:30 AM',
      estimatedDuration: '2 hours'
    },
    { 
      id: 'WO-002', 
      plant: 'Solar Plant B', 
      type: 'Inspection', 
      priority: 'medium' as const, 
      status: 'in-progress',
      assignedTime: '09:00 AM',
      estimatedDuration: '1.5 hours'
    },
    { 
      id: 'WO-003', 
      plant: 'Solar Plant C', 
      type: 'Repair', 
      priority: 'urgent' as const, 
      status: 'pending',
      assignedTime: '10:00 AM',
      estimatedDuration: '3 hours'
    },
  ];

  const handleNavigate = (workOrder: any) => {
    // In a real app, this would open native navigation
    alert(`Navigating to ${workOrder.plant}...`);
  };

  const handleStartWorkOrder = (workOrder: any) => {
    setSelectedWorkOrder(workOrder.id);
    alert(`Starting work order ${workOrder.id}`);
  };

  const handlePhotoCaptured = (photo: any) => {
    alert(`Photo saved: ${photo.description}`);
  };

  const inspectionItems = [
    { id: 'INS-001', item: 'Panel Cleaning Status', status: 'completed', photo: true },
    { id: 'INS-002', item: 'Inverter Temperature Check', status: 'pending', photo: false },
    { id: 'INS-003', item: 'Cable Connection Inspection', status: 'completed', photo: true },
    { id: 'INS-004', item: 'Ground Fault Testing', status: 'in-progress', photo: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Smartphone className="w-6 h-6" />
            <h1 className="text-lg font-semibold">Volttera Field Tech App</h1>
          </div>
          <div className="flex items-center space-x-2">
            {isOnline ? (
              <Wifi className="w-5 h-5 text-green-300" />
            ) : (
              <WifiOff className="w-5 h-5 text-red-300" />
            )}
            <Battery className="w-5 h-5" />
            <span className="text-sm">85%</span>
          </div>
        </div>
      </div>

      {/* Quick Status Cards */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Active Orders</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
                <FileText className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Completed</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <CheckCircle className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="work-orders" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="work-orders" className="text-xs">Orders</TabsTrigger>
            <TabsTrigger value="inspection" className="text-xs">Inspect</TabsTrigger>
            <TabsTrigger value="reports" className="text-xs">Reports</TabsTrigger>
            <TabsTrigger value="tools" className="text-xs">Tools</TabsTrigger>
          </TabsList>

          {/* Work Orders Tab */}
          <TabsContent value="work-orders" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Work Orders</h2>
              <Badge variant="outline" className="text-xs">
                {workOrders.length} Active
              </Badge>
            </div>
            {workOrders.map((order) => (
              <WorkOrderCard
                key={order.id}
                workOrder={order}
                onNavigate={handleNavigate}
                onStart={handleStartWorkOrder}
              />
            ))}
          </TabsContent>

          {/* Inspection Tab */}
          <TabsContent value="inspection" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Inspection Checklist</h2>
              <Button size="sm" variant="outline">
                <Camera className="w-4 h-4 mr-1" />
                Photo
              </Button>
            </div>
            
            {inspectionItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-sm">{item.item}</h3>
                    <div className="flex items-center space-x-2">
                      {item.photo && <Camera className="w-4 h-4 text-blue-500" />}
                      {item.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-500" />}
                      {item.status === 'pending' && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
                      {item.status === 'in-progress' && <Settings className="w-4 h-4 text-blue-500 animate-spin" />}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1 text-xs h-8">
                      {item.status === 'completed' ? 'View' : 'Start'}
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 px-2">
                      <Camera className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Field Reports</h2>
            
            {/* Quick Report Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Issue Report</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Issue description" />
                <div className="grid grid-cols-2 gap-2">
                  <Button size="sm" variant="outline" className="text-xs">
                    <Camera className="w-3 h-3 mr-1" />
                    Photo
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs">
                    <MapPin className="w-3 h-3 mr-1" />
                    Location
                  </Button>
                </div>
                <Button className="w-full" size="sm">Submit Report</Button>
              </CardContent>
            </Card>

            {/* Recent Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="text-sm font-medium">Panel damage - A-Block</p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                    <Badge variant="outline" className="text-xs">Submitted</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="text-sm font-medium">Inverter maintenance complete</p>
                      <p className="text-xs text-gray-500">5 hours ago</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 text-xs">Completed</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tools Tab */}
          <TabsContent value="tools" className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Field Tools</h2>
            
            {/* Environmental Readings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center">
                  <Sun className="w-4 h-4 mr-2" />
                  Environmental Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Thermometer className="w-4 h-4 text-orange-500" />
                    <div>
                      <p className="text-xs text-gray-600">Temperature</p>
                      <p className="font-semibold">28°C</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Sun className="w-4 h-4 text-yellow-500" />
                    <div>
                      <p className="text-xs text-gray-600">Irradiance</p>
                      <p className="font-semibold">850 W/m²</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-blue-500" />
                    <div>
                      <p className="text-xs text-gray-600">Power Output</p>
                      <p className="font-semibold">2.4 MW</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Tools Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <QrCode className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                  <p className="text-sm font-medium">Asset Scanner</p>
                  <Button size="sm" variant="outline" className="w-full mt-2 text-xs">
                    Scan QR Code
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <Navigation className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm font-medium">GPS Location</p>
                  <Button size="sm" variant="outline" className="w-full mt-2 text-xs">
                    Mark Location
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Camera className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                  <p className="text-sm font-medium">Photo Tool</p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full mt-2 text-xs"
                    onClick={() => setShowPhotoCapture(true)}
                  >
                    Take Photo
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Wrench className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                  <p className="text-sm font-medium">Diagnostics</p>
                  <Button size="sm" variant="outline" className="w-full mt-2 text-xs">
                    Run Test
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Offline Sync Component */}
            <OfflineSync 
              isOnline={isOnline}
              onToggleOnline={() => setIsOnline(!isOnline)}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Photo Capture Modal */}
      {showPhotoCapture && (
        <PhotoCapture
          workOrderId={selectedWorkOrder || undefined}
          onPhotoCaptured={handlePhotoCaptured}
          onClose={() => setShowPhotoCapture(false)}
        />
      )}
    </div>
  );
}