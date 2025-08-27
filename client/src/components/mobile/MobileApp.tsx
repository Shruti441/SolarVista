import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  Smartphone, 
  Camera, 
  MapPin, 
  Wifi, 
  WifiOff, 
  CheckCircle,
  Clock,
  AlertTriangle,
  Wrench,
  Thermometer,
  Zap,
  QrCode,
  Upload,
  Download,
  RefreshCw,
  Battery,
  Signal,
  Sun,
  Navigation,
  ArrowLeft,
  Home
} from 'lucide-react';

interface WorkOrder {
  id: string;
  title: string;
  plant: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  assignedTo: string;
  dueDate: string;
  description: string;
  equipment: string[];
  estimatedDuration: number;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  photos: Photo[];
  notes: string[];
}

interface Photo {
  id: string;
  url: string;
  description: string;
  timestamp: string;
  gpsLocation: {
    lat: number;
    lng: number;
  };
  size: number;
}

interface FieldReading {
  id: string;
  type: 'temperature' | 'voltage' | 'current' | 'irradiance' | 'vibration';
  value: number;
  unit: string;
  timestamp: string;
  location: string;
}

interface OfflineData {
  workOrders: WorkOrder[];
  photos: Photo[];
  readings: FieldReading[];
  lastSync: string;
}

export default function MobileApp() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<WorkOrder | null>(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [photoDescription, setPhotoDescription] = useState('');
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [fieldReadings, setFieldReadings] = useState<FieldReading[]>([]);
  const [offlineData, setOfflineData] = useState<OfflineData | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [batteryLevel, setBatteryLevel] = useState(85);
  const [signalStrength, setSignalStrength] = useState(4);

  // Simulate work orders data
  const mockWorkOrders: WorkOrder[] = [
    {
      id: 'WO-001',
      title: 'Inverter Maintenance - Central Unit #1',
      plant: 'Solar Plant A',
      priority: 'high',
      status: 'pending',
      assignedTo: 'John Smith',
      dueDate: '2025-01-28',
      description: 'Perform scheduled maintenance on central inverter unit. Check DC contactors, clean filters, and verify all connections.',
      equipment: ['Central Inverter #1', 'DC Contactors', 'Air Filters'],
      estimatedDuration: 4,
      location: {
        lat: 19.0760,
        lng: 72.8777,
        address: 'Solar Plant A, Mumbai, Maharashtra'
      },
      photos: [],
      notes: []
    },
    {
      id: 'WO-002',
      title: 'Panel Cleaning - Block A',
      plant: 'Solar Plant B',
      priority: 'medium',
      status: 'in_progress',
      assignedTo: 'John Smith',
      dueDate: '2025-01-27',
      description: 'Clean solar panels in Block A. Remove dust and debris, check for micro-cracks.',
      equipment: ['Solar Panels Block A', 'Cleaning Equipment'],
      estimatedDuration: 6,
      location: {
        lat: 18.5204,
        lng: 73.8567,
        address: 'Solar Plant B, Pune, Maharashtra'
      },
      photos: [
        {
          id: 'photo-1',
          url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&w=400',
          description: 'Panel condition before cleaning',
          timestamp: '2025-01-27T09:30:00Z',
          gpsLocation: { lat: 18.5204, lng: 73.8567 },
          size: 1024000
        }
      ],
      notes: ['Started cleaning at 9:00 AM', 'Weather conditions: Clear sky, 28°C']
    },
    {
      id: 'WO-003',
      title: 'Transformer Oil Analysis',
      plant: 'Solar Plant C',
      priority: 'urgent',
      status: 'pending',
      assignedTo: 'John Smith',
      dueDate: '2025-01-26',
      description: 'Urgent transformer oil analysis required. Collect samples and perform field tests.',
      equipment: ['Main Transformer', 'Oil Testing Kit'],
      estimatedDuration: 3,
      location: {
        lat: 12.9716,
        lng: 77.5946,
        address: 'Solar Plant C, Bangalore, Karnataka'
      },
      photos: [],
      notes: []
    }
  ];

  useEffect(() => {
    // Initialize data
    setWorkOrders(mockWorkOrders);
    
    // Set up online/offline detection
    const handleOnlineStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);

    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.log('Geolocation error:', error)
      );
    }

    // Simulate battery and signal updates
    const interval = setInterval(() => {
      setBatteryLevel(prev => Math.max(20, prev - Math.random() * 0.5));
      setSignalStrength(Math.floor(Math.random() * 5));
    }, 30000);

    return () => {
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
      clearInterval(interval);
    };
  }, []);

  const takePhoto = async () => {
    // Simulate camera capture
    const newPhoto: Photo = {
      id: `photo-${Date.now()}`,
      url: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}?ixlib=rb-4.0.3&w=400`,
      description: photoDescription,
      timestamp: new Date().toISOString(),
      gpsLocation: currentLocation || { lat: 0, lng: 0 },
      size: Math.floor(Math.random() * 2000000) + 500000
    };

    if (selectedWorkOrder) {
      const updatedWorkOrder = {
        ...selectedWorkOrder,
        photos: [...selectedWorkOrder.photos, newPhoto]
      };
      
      setWorkOrders(prev => 
        prev.map(wo => wo.id === updatedWorkOrder.id ? updatedWorkOrder : wo)
      );
      setSelectedWorkOrder(updatedWorkOrder);
    }

    setPhotoDescription('');
    setIsPhotoModalOpen(false);
  };

  const updateWorkOrderStatus = (workOrderId: string, status: WorkOrder['status']) => {
    setWorkOrders(prev => 
      prev.map(wo => 
        wo.id === workOrderId 
          ? { ...wo, status } 
          : wo
      )
    );
  };

  const addFieldReading = (type: FieldReading['type']) => {
    const newReading: FieldReading = {
      id: `reading-${Date.now()}`,
      type,
      value: Math.random() * 100,
      unit: getUnitForType(type),
      timestamp: new Date().toISOString(),
      location: currentLocation ? `${currentLocation.lat}, ${currentLocation.lng}` : 'Unknown'
    };

    setFieldReadings(prev => [newReading, ...prev].slice(0, 20));
  };

  const getUnitForType = (type: FieldReading['type']): string => {
    switch (type) {
      case 'temperature': return '°C';
      case 'voltage': return 'V';
      case 'current': return 'A';
      case 'irradiance': return 'W/m²';
      case 'vibration': return 'Hz';
      default: return '';
    }
  };

  const syncData = async () => {
    setSyncStatus('syncing');
    
    // Simulate sync process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (Math.random() > 0.2) { // 80% success rate
      setSyncStatus('success');
      setTimeout(() => setSyncStatus('idle'), 3000);
    } else {
      setSyncStatus('error');
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Mobile Header */}
      <div className="bg-blue-600 text-white p-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-700 p-1"
              onClick={() => window.location.href = '/dashboard'}
              data-testid="back-to-dashboard"
            >
              <ArrowLeft size={20} />
            </Button>
            <Smartphone size={24} />
            <h1 className="text-lg font-semibold">Field Tech App</h1>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            {/* Signal Strength */}
            <div className="flex items-center gap-1">
              <Signal size={14} />
              <span>{signalStrength}/4</span>
            </div>
            
            {/* Battery */}
            <div className="flex items-center gap-1">
              <Battery size={14} />
              <span>{Math.round(batteryLevel)}%</span>
            </div>
            
            {/* Online Status */}
            {isOnline ? (
              <Wifi size={16} className="text-green-300" />
            ) : (
              <WifiOff size={16} className="text-red-300" />
            )}
          </div>
        </div>
      </div>

      {/* Offline Banner */}
      {!isOnline && (
        <div className="bg-orange-500 text-white p-3 text-center text-sm">
          <WifiOff size={16} className="inline mr-2" />
          Working offline - Data will sync when connection is restored
        </div>
      )}

      <Tabs defaultValue="workorders" className="w-full">
        <TabsList className="w-full bg-white border-b sticky top-16 z-40">
          <TabsTrigger value="workorders" className="flex-1">Work Orders</TabsTrigger>
          <TabsTrigger value="tools" className="flex-1">Field Tools</TabsTrigger>
          <TabsTrigger value="sync" className="flex-1">Sync</TabsTrigger>
        </TabsList>

        {/* Work Orders Tab */}
        <TabsContent value="workorders" className="p-4 space-y-4">
          {workOrders.map((workOrder) => (
            <Card key={workOrder.id} className="shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{workOrder.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{workOrder.plant}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge className={getPriorityColor(workOrder.priority)}>
                      {workOrder.priority.toUpperCase()}
                    </Badge>
                    <Badge className={getStatusColor(workOrder.status)}>
                      {workOrder.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>Due: {workOrder.dueDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Wrench size={14} />
                    <span>{workOrder.estimatedDuration}h est.</span>
                  </div>
                </div>

                <p className="text-sm text-gray-700">{workOrder.description}</p>

                <div className="flex flex-wrap gap-2">
                  {workOrder.equipment.map((item, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>

                {workOrder.photos.length > 0 && (
                  <div className="flex items-center gap-1 text-sm text-blue-600">
                    <Camera size={14} />
                    <span>{workOrder.photos.length} photo(s)</span>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  {workOrder.status === 'pending' && (
                    <Button 
                      size="sm" 
                      onClick={() => updateWorkOrderStatus(workOrder.id, 'in_progress')}
                      className="flex-1"
                    >
                      Start Work
                    </Button>
                  )}
                  
                  {workOrder.status === 'in_progress' && (
                    <>
                      <Dialog open={isPhotoModalOpen} onOpenChange={setIsPhotoModalOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => setSelectedWorkOrder(workOrder)}
                          >
                            <Camera size={14} className="mr-1" />
                            Photo
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Capture Photo</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                              <Camera size={48} className="text-gray-400" />
                              <span className="ml-2 text-gray-600">Camera Preview</span>
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-2">Description</label>
                              <Textarea
                                value={photoDescription}
                                onChange={(e) => setPhotoDescription(e.target.value)}
                                placeholder="Describe what this photo shows..."
                                rows={3}
                              />
                            </div>
                            {currentLocation && (
                              <div className="flex items-center gap-1 text-sm text-gray-600">
                                <MapPin size={14} />
                                <span>GPS: {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}</span>
                              </div>
                            )}
                            <div className="flex gap-2">
                              <Button onClick={takePhoto} className="flex-1">
                                <Camera size={14} className="mr-1" />
                                Capture
                              </Button>
                              <Button 
                                variant="outline" 
                                onClick={() => setIsPhotoModalOpen(false)}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button 
                        size="sm" 
                        onClick={() => updateWorkOrderStatus(workOrder.id, 'completed')}
                        className="flex-1"
                      >
                        <CheckCircle size={14} className="mr-1" />
                        Complete
                      </Button>
                    </>
                  )}

                  {workOrder.status === 'completed' && (
                    <div className="flex items-center text-green-600 text-sm">
                      <CheckCircle size={16} className="mr-1" />
                      Work completed
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Field Tools Tab */}
        <TabsContent value="tools" className="p-4 space-y-4">
          {/* Environmental Readings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer size={20} />
                Environmental Readings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => addFieldReading('temperature')}
                  className="h-16 flex-col"
                >
                  <Thermometer size={20} />
                  <span className="text-xs">Temperature</span>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => addFieldReading('irradiance')}
                  className="h-16 flex-col"
                >
                  <Sun size={20} />
                  <span className="text-xs">Irradiance</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Electrical Readings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap size={20} />
                Electrical Readings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => addFieldReading('voltage')}
                  className="h-16 flex-col"
                >
                  <Zap size={20} />
                  <span className="text-xs">Voltage</span>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => addFieldReading('current')}
                  className="h-16 flex-col"
                >
                  <Zap size={20} />
                  <span className="text-xs">Current</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tools */}
          <Card>
            <CardHeader>
              <CardTitle>Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant="outline" 
                  className="h-16 flex-col"
                  onClick={() => alert('QR Scanner activated')}
                >
                  <QrCode size={20} />
                  <span className="text-xs">QR Scanner</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-16 flex-col"
                  onClick={() => alert('GPS location captured')}
                >
                  <Navigation size={20} />
                  <span className="text-xs">GPS Location</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Readings */}
          {fieldReadings.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Recent Readings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {fieldReadings.slice(0, 5).map((reading) => (
                    <div key={reading.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <div>
                        <span className="font-medium capitalize">{reading.type}</span>
                        <p className="text-xs text-gray-600">{new Date(reading.timestamp).toLocaleTimeString()}</p>
                      </div>
                      <span className="font-bold">{reading.value.toFixed(1)} {reading.unit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Sync Tab */}
        <TabsContent value="sync" className="p-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {isOnline ? <Wifi size={20} /> : <WifiOff size={20} />}
                Data Synchronization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Connection Status</span>
                <Badge className={isOnline ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                  {isOnline ? 'Online' : 'Offline'}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Work Orders</span>
                  <span className="text-sm font-medium">{workOrders.length} items</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Photos</span>
                  <span className="text-sm font-medium">
                    {workOrders.reduce((sum, wo) => sum + wo.photos.length, 0)} items
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Field Readings</span>
                  <span className="text-sm font-medium">{fieldReadings.length} items</span>
                </div>
              </div>

              <Button 
                onClick={syncData} 
                disabled={!isOnline || syncStatus === 'syncing'}
                className="w-full"
              >
                {syncStatus === 'syncing' ? (
                  <>
                    <RefreshCw size={16} className="mr-2 animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <Upload size={16} className="mr-2" />
                    Sync Data
                  </>
                )}
              </Button>

              {syncStatus === 'success' && (
                <div className="flex items-center gap-2 text-green-600 text-sm">
                  <CheckCircle size={16} />
                  Data synced successfully
                </div>
              )}

              {syncStatus === 'error' && (
                <div className="flex items-center gap-2 text-red-600 text-sm">
                  <AlertTriangle size={16} />
                  Sync failed - Will retry automatically
                </div>
              )}

              <div className="text-xs text-gray-500 text-center">
                Last sync: {new Date().toLocaleString()}
              </div>
            </CardContent>
          </Card>

          {/* Offline Storage Status */}
          <Card>
            <CardHeader>
              <CardTitle>Offline Storage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Storage Used</span>
                  <span className="text-sm">12.4 MB / 50 MB</span>
                </div>
                <Progress value={24.8} className="h-2" />
                <p className="text-xs text-gray-600">
                  Data is automatically stored offline and will sync when connection is restored
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}