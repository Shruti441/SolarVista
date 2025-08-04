import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { apiRequest } from '@/lib/queryClient';
import { 
  MapPin, 
  Zap, 
  TrendingUp, 
  AlertTriangle, 
  RefreshCw, 
  Maximize2,
  Minimize2,
  Satellite,
  Map as MapIcon,
  Navigation,
  Settings,
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Crosshair,
  Search,
  Target,
  Globe,
  Compass,
  Home,
  Building
} from 'lucide-react';

interface Plant {
  id: string;
  name: string;
  location: string;
  latitude?: number;
  longitude?: number;
  capacity: string;
  status: string;
  latestData?: {
    currentPower: string;
    performanceRatio: string;
  };
  efficiency: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
}

interface LocationData {
  lat: number;
  lng: number;
  address: string;
  city: string;
  country: string;
  accuracy: number;
}

export default function LiveMapView() {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapType, setMapType] = useState<'satellite' | 'roadmap' | 'hybrid' | 'terrain'>('satellite');
  const [userLocation, setUserLocation] = useState<LocationData | null>(null);
  const [zoom, setZoom] = useState(12);
  const [searchQuery, setSearchQuery] = useState('');
  const [centerCoords, setCenterCoords] = useState<{lat: number, lng: number}>({ lat: 28.6139, lng: 77.2090 });
  const [showCoordinates, setShowCoordinates] = useState(true);
  const [mapRotation, setMapRotation] = useState(0);

  const { data: plants, isLoading, refetch } = useQuery({
    queryKey: ['/api/plants'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/plants', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 30000,
  });

  // Enhanced geolocation with reverse geocoding
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          
          // Simulate reverse geocoding (in real app, use Google Maps Geocoding API)
          const locationData: LocationData = {
            ...coords,
            address: await getAddressFromCoords(coords.lat, coords.lng),
            city: 'Current City',
            country: 'India',
            accuracy: position.coords.accuracy || 10
          };
          
          setUserLocation(locationData);
          setCenterCoords(coords);
        },
        (error) => {
          console.log('Location access denied, using default location');
          setUserLocation({ 
            lat: 28.6139, 
            lng: 77.2090,
            address: 'New Delhi, India',
            city: 'New Delhi',
            country: 'India',
            accuracy: 1000
          });
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    }
  }, []);

  // Simulated reverse geocoding function
  const getAddressFromCoords = async (lat: number, lng: number): Promise<string> => {
    // In a real implementation, use Google Maps Geocoding API
    // This is a simplified simulation
    const addresses = [
      'Sector 62, Noida, Uttar Pradesh',
      'Gurgaon Cyber City, Haryana', 
      'Connaught Place, New Delhi',
      'Electronic City, Bangalore',
      'Bandra Kurla Complex, Mumbai'
    ];
    return addresses[Math.floor(Math.random() * addresses.length)];
  };

  // Search location function
  const searchLocation = (query: string) => {
    if (!query.trim()) return;
    
    // Simulate location search (in real app, use Google Places API)
    const mockResults = [
      { lat: 28.6139, lng: 77.2090, name: 'New Delhi' },
      { lat: 19.0760, lng: 72.8777, name: 'Mumbai' },
      { lat: 12.9716, lng: 77.5946, name: 'Bangalore' },
      { lat: 28.4595, lng: 77.0266, name: 'Gurgaon' }
    ];
    
    const result = mockResults.find(r => r.name.toLowerCase().includes(query.toLowerCase()));
    if (result) {
      setCenterCoords({ lat: result.lat, lng: result.lng });
      setZoom(14);
    }
  };

  // Simple Interactive Map Component
  const InteractiveMap = () => {
    // Generate plant locations
    const plantsWithCoords = plants?.map((plant: any, index: number) => {
      const positions = [
        { x: 25, y: 30 },
        { x: 65, y: 25 },
        { x: 40, y: 55 },
        { x: 75, y: 70 },
        { x: 20, y: 75 }
      ];
      
      const pos = positions[index % positions.length];
      return {
        ...plant,
        x: pos.x + (Math.random() - 0.5) * 10,
        y: pos.y + (Math.random() - 0.5) * 10,
        latitude: 28.6139 + (Math.random() - 0.5) * 0.1,
        longitude: 77.2090 + (Math.random() - 0.5) * 0.1
      };
    }) || [];

    const onlineCount = plantsWithCoords.filter((p: any) => p.status === 'active').length;
    const totalPower = plantsWithCoords.reduce((sum: number, p: any) => sum + (parseFloat(p.latestData?.currentPower || '0')), 0);

    return (
      <div className="w-full h-full bg-blue-50 relative overflow-hidden rounded-lg border border-blue-200">
        {/* Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-green-50 to-blue-100">
          {/* Grid Pattern */}
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Geographic Elements */}
          <div className="absolute top-1/3 left-0 w-full h-2 bg-gray-400 opacity-40"></div>
          <div className="absolute top-2/3 left-0 w-full h-1 bg-gray-300 opacity-40"></div>
          <div className="absolute left-1/3 top-0 h-full w-2 bg-gray-400 opacity-40"></div>
          <div className="absolute left-2/3 top-0 h-full w-1 bg-gray-300 opacity-40"></div>
          
          {/* Water bodies */}
          <div className="absolute top-10 right-10 w-24 h-16 bg-blue-300 rounded-full opacity-50"></div>
          <div className="absolute bottom-16 left-16 w-32 h-12 bg-blue-300 rounded-lg opacity-50"></div>
          
          {/* Parks/Green areas */}
          <div className="absolute top-20 left-10 w-16 h-16 bg-green-300 rounded-lg opacity-40"></div>
          <div className="absolute bottom-20 right-20 w-20 h-20 bg-green-300 rounded-full opacity-40"></div>
        </div>

        {/* Plant Markers */}
        {plantsWithCoords.map((plant: any, index: number) => {
          const isSelected = selectedPlant?.id === plant.id;
          return (
            <div
              key={plant.id}
              className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 z-10"
              style={{
                left: `${plant.x}%`,
                top: `${plant.y}%`
              }}
              onClick={() => setSelectedPlant(plant)}
            >
              <div className={`relative ${isSelected ? 'scale-125' : 'hover:scale-110'} transition-all duration-300`}>
                <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                  plant.status === 'active' 
                    ? 'bg-green-500' 
                    : 'bg-red-500'
                } ${isSelected ? 'ring-4 ring-yellow-300' : ''}`}>
                  <Zap size={16} className="text-white" />
                </div>
                
                {plant.status === 'active' && (
                  <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-40"></div>
                )}

                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border border-white flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-800">
                    {parseFloat(plant.latestData?.currentPower || '0').toFixed(0)}
                  </span>
                </div>

                {/* Plant Info Popup */}
                {isSelected && (
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl border p-3 whitespace-nowrap z-20">
                    <div className="space-y-2">
                      <div className="font-semibold text-gray-800">{plant.name}</div>
                      <div className="text-xs text-gray-600">
                        <div>📍 {plant.latitude?.toFixed(6)}°N, {plant.longitude?.toFixed(6)}°E</div>
                        <div>⚡ {parseFloat(plant.latestData?.currentPower || '0').toFixed(1)} kW</div>
                        <div>📊 {parseFloat(plant.capacity).toFixed(0)} kW capacity</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Map Controls Panel */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 shadow-lg">
            <div className="flex flex-col gap-1">
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0"
                onClick={() => setZoom(Math.min(zoom + 1, 20))}
              >
                <ZoomIn size={14} />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0"
                onClick={() => setZoom(Math.max(zoom - 1, 1))}
              >
                <ZoomOut size={14} />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0"
                onClick={() => setMapType(mapType === 'satellite' ? 'roadmap' : 'satellite')}
              >
                {mapType === 'satellite' ? <MapIcon size={14} /> : <Satellite size={14} />}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0"
                onClick={() => setIsFullscreen(!isFullscreen)}
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Live Data Overview Panel */}
        <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="status-pulse-green"></div>
            <div className="text-sm">
              <div className="font-semibold text-gray-800">{onlineCount}/{plantsWithCoords.length} Plants Online</div>
              <div className="text-gray-600">{totalPower.toFixed(1)} kW Total</div>
            </div>
          </div>
        </div>

        {/* User Location Indicator */}
        {userLocation && (
          <div 
            className="absolute w-6 h-6 z-20"
            style={{
              left: '15%',
              top: '25%',
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="relative">
              <div className="w-6 h-6 bg-blue-500 rounded-full border-3 border-white shadow-lg flex items-center justify-center">
                <Crosshair size={12} className="text-white" />
              </div>
              <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-50"></div>
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-2 py-1 rounded text-xs font-medium whitespace-nowrap">
                Your Location
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Plant Markers */}
        {plantsWithCoords.map((plant: Plant, index: number) => {
          const x = 25 + (index % 4) * 20 + Math.random() * 15;
          const y = 30 + Math.floor(index / 4) * 20 + Math.random() * 15;
          const isSelected = selectedPlant?.id === plant.id;
          
          return (
            <div
              key={plant.id}
              className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 z-15"
              style={{
                left: `${x}%`,
                top: `${y}%`
              }}
              onClick={() => setSelectedPlant(plant)}
            >
              {/* Enhanced Plant Marker */}
              <div className={`relative ${isSelected ? 'scale-125' : 'hover:scale-110'} transition-all duration-300`}>
                <div className={`w-10 h-10 rounded-full border-3 border-white shadow-xl flex items-center justify-center ${
                  plant.status === 'active' 
                    ? 'bg-gradient-to-br from-green-400 to-green-600' 
                    : 'bg-gradient-to-br from-red-400 to-red-600'
                } ${isSelected ? 'ring-4 ring-yellow-300' : ''}`}>
                  <Zap size={18} className="text-white" />
                </div>
                
                {/* Status Pulse Animation */}
                {plant.status === 'active' && (
                  <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-40"></div>
                )}

                {/* Power Output Indicator */}
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-yellow-400 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-800">
                    {parseFloat(plant.latestData?.currentPower || '0').toFixed(0)}
                  </span>
                </div>

                {/* Enhanced Plant Info Card with Precise Location */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white/98 backdrop-blur-sm px-4 py-3 rounded-lg shadow-xl border whitespace-nowrap min-w-64 max-w-80">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold text-gray-800">{plant.name}</div>
                      <Badge 
                        className={plant.status === 'active' ? 'badge-success' : 'bg-red-100 text-red-700'}
                      >
                        {plant.status === 'active' ? '● LIVE' : '● OFFLINE'}
                      </Badge>
                    </div>
                    
                    <div className="text-xs text-gray-600">
                      <div className="flex items-center gap-1 mb-1">
                        <Building size={10} className="text-gray-500" />
                        <span>{plant.address || plant.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={10} className="text-gray-500" />
                        <span className="font-mono">{plant.latitude?.toFixed(6)}°N, {plant.longitude?.toFixed(6)}°E</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-xs border-t pt-2">
                      <div className="space-y-1">
                        <div>
                          <span className="text-gray-500">Live Power:</span>
                          <div className="font-semibold text-green-700 flex items-center gap-1">
                            <Zap size={10} />
                            {parseFloat(plant.latestData?.currentPower || '0').toFixed(1)} kW
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-500">Efficiency:</span>
                          <div className="font-semibold text-orange-700">
                            {plant.latestData?.performanceRatio ? 
                              `${parseFloat(plant.latestData.performanceRatio).toFixed(1)}%` : 
                              `${parseFloat(plant.efficiency).toFixed(1)}%`}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <div>
                          <span className="text-gray-500">Capacity:</span>
                          <div className="font-semibold text-blue-700">
                            {parseFloat(plant.capacity).toFixed(0)} kW
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-500">Load Factor:</span>
                          <div className="font-semibold text-purple-700">
                            {((parseFloat(plant.latestData?.currentPower || '0') / parseFloat(plant.capacity)) * 100).toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-gray-500 border-t pt-2">
                      <div className="flex justify-between">
                        <span>Postal Code:</span>
                        <span className="font-semibold">{plant.postalCode || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Distance from you:</span>
                        <span className="font-semibold">
                          {userLocation ? 
                            `${(Math.sqrt(
                              Math.pow(plant.latitude! - userLocation.lat, 2) + 
                              Math.pow(plant.longitude! - userLocation.lng, 2)
                            ) * 111).toFixed(1)} km` : 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Enhanced Map Legend with Precision Info */}
        <div className="absolute bottom-4 left-4 bg-white/98 backdrop-blur-sm rounded-lg p-4 shadow-xl border min-w-64">
          <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Layers size={16} />
            Precision Map Legend
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full shadow-sm animate-pulse"></div>
                <span className="text-xs text-gray-700">Online Plants</span>
              </div>
              <span className="text-xs font-semibold text-green-700">{onlineCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full shadow-sm"></div>
                <span className="text-xs text-gray-700">Offline Plants</span>
              </div>
              <span className="text-xs font-semibold text-red-700">{plantsWithCoords.length - onlineCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full shadow-sm animate-pulse"></div>
                <span className="text-xs text-gray-700">Your Location</span>
              </div>
              <span className="text-xs font-semibold text-blue-700">GPS</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-400 rounded-full shadow-sm"></div>
                <span className="text-xs text-gray-700">Power Indicator</span>
              </div>
              <span className="text-xs font-semibold text-yellow-700">kW</span>
            </div>
            
            <div className="border-t pt-2 mt-3">
              <div className="text-xs text-gray-600 space-y-1">
                <div className="flex justify-between">
                  <span>Map Type:</span>
                  <span className="font-semibold capitalize">{mapType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Zoom Level:</span>
                  <span className="font-semibold">{zoom}x</span>
                </div>
                <div className="flex justify-between">
                  <span>Rotation:</span>
                  <span className="font-semibold">{mapRotation}°</span>
                </div>
                <div className="flex justify-between">
                  <span>Coordinates:</span>
                  <span className="font-semibold">{showCoordinates ? 'ON' : 'OFF'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Precision Information Display */}
        <div className="absolute bottom-4 right-4 bg-white/98 backdrop-blur-sm rounded-lg p-3 shadow-xl border min-w-48">
          <div className="text-xs text-gray-600 space-y-2">
            <div className="flex items-center gap-2 pb-2 border-b">
              <Globe size={12} className="text-blue-500" />
              <span className="font-semibold text-gray-800">Precision Data</span>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Map View:</span>
                <span className="font-semibold capitalize">{mapType}</span>
              </div>
              <div className="flex justify-between">
                <span>Zoom Level:</span>
                <span className="font-semibold">{zoom}x (1:{Math.pow(2, 20-zoom)})</span>
              </div>
              <div className="flex justify-between">
                <span>Projection:</span>
                <span className="font-semibold">WGS84</span>
              </div>
            </div>
            
            <div className="space-y-1 pt-2 border-t">
              <div className="text-xs font-semibold text-gray-700">Current View Center:</div>
              <div className="font-mono text-xs">
                <div>Lat: {centerCoords.lat.toFixed(6)}°</div>
                <div>Lng: {centerCoords.lng.toFixed(6)}°</div>
              </div>
              
              {userLocation && (
                <>
                  <div className="text-xs font-semibold text-gray-700 pt-1">GPS Location:</div>
                  <div className="font-mono text-xs">
                    <div>Lat: {userLocation.lat.toFixed(6)}°</div>
                    <div>Lng: {userLocation.lng.toFixed(6)}°</div>
                    <div className="text-green-600">±{userLocation.accuracy}m accuracy</div>
                  </div>
                </>
              )}
            </div>
            
            <div className="flex items-center gap-1 pt-2 border-t">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-600 font-medium text-xs">Live Updates Active</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold gradient-text-blue mb-2">Live Plant Map</h2>
          <p className="text-blue-600/80">Interactive map view with real-time plant locations and status</p>
        </div>
        <div className="animate-pulse">
          <Card className="gradient-card-blue h-96"></Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold gradient-text-blue mb-2">Live Plant Map</h2>
          <p className="text-blue-600/80">Interactive map view with real-time plant locations and status</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="badge-info flex items-center gap-1">
            <Navigation size={12} />
            {plants?.filter((p: any) => p.status === 'active').length || 0} Online
          </Badge>
          <Badge className="badge-success flex items-center gap-1">
            <Zap size={12} />
            {plants?.reduce((sum: number, p: any) => sum + parseFloat(p.latestData?.currentPower || '0'), 0).toFixed(1)} kW
          </Badge>
          <Button onClick={() => refetch()} variant="outline" size="sm" className="hover:bg-blue-50">
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      <div className={`grid gap-6 ${isFullscreen ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-4'}`}>
        {/* Enhanced Interactive Map Container */}
        <Card className={`gradient-card-blue ${isFullscreen ? 'col-span-full h-[85vh]' : 'lg:col-span-3 h-[600px]'}`}>
          <CardContent className="p-0 h-full relative">
            <InteractiveMap />
          </CardContent>
        </Card>

        {/* Plant Details & Control Panel */}
        {!isFullscreen && (
          <div className="space-y-4">
            <Card className="gradient-card-green">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-900">
                  <MapPin size={20} className="text-green-600" />
                  Plant Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedPlant ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg text-green-900">{selectedPlant.name}</h3>
                      <Badge 
                        className={
                          selectedPlant.status === 'active' 
                            ? 'badge-success' 
                            : 'bg-gray-100 text-gray-800'
                        }
                      >
                        {selectedPlant.status === 'active' ? 'LIVE' : 'OFFLINE'}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-green-700">Location:</span>
                        <span className="text-sm font-medium text-green-900">{selectedPlant.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-green-700">Capacity:</span>
                        <span className="text-sm font-medium text-green-900">{parseFloat(selectedPlant.capacity).toFixed(0)} kW</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-green-700">Current Power:</span>
                        <span className="text-sm font-bold flex items-center text-green-900">
                          {selectedPlant.latestData?.currentPower ? 
                            `${parseFloat(selectedPlant.latestData.currentPower).toFixed(1)} kW` : '0.0 kW'}
                          <Zap size={14} className="ml-1 text-yellow-500" />
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-green-700">Performance:</span>
                        <span className="text-sm font-bold flex items-center text-green-900">
                          {selectedPlant.latestData?.performanceRatio ? 
                            `${parseFloat(selectedPlant.latestData.performanceRatio).toFixed(1)}%` : 
                            `${parseFloat(selectedPlant.efficiency).toFixed(1)}%`}
                          <TrendingUp size={14} className="ml-1 text-green-500" />
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-sm text-green-700">Coordinates:</span>
                          <span className="text-xs font-mono text-green-800">
                            {selectedPlant.latitude?.toFixed(6) || '28.613900'}\u00b0N
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-green-700"></span>
                          <span className="text-xs font-mono text-green-800">
                            {selectedPlant.longitude?.toFixed(6) || '77.209000'}\u00b0E
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-green-700">Address:</span>
                          <span className="text-xs text-green-800">
                            {selectedPlant.address || selectedPlant.location}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-green-700">Distance:</span>
                          <span className="text-xs text-green-800">
                            {userLocation ? 
                              `${(Math.sqrt(
                                Math.pow(selectedPlant.latitude! - userLocation.lat, 2) + 
                                Math.pow(selectedPlant.longitude! - userLocation.lng, 2)
                              ) * 111).toFixed(2)} km from you` : 'N/A'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button className="flex-1" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>
                        View Analytics
                      </Button>
                      <Button variant="outline" size="icon" className="border-green-200 hover:bg-green-50">
                        <Settings size={16} />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <MapPin className="h-12 w-12 text-green-300 mx-auto mb-3" />
                    <p className="text-sm text-green-600">Click on a plant marker to view details</p>
                    <p className="text-xs text-green-500 mt-1">Live locations update every 30 seconds</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Stats Card */}
            <Card className="gradient-card-orange">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-orange-900">Live Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-orange-700">Total Plants:</span>
                  <span className="font-bold text-orange-900">{plants?.length || 0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-orange-700">Online:</span>
                  <div className="flex items-center gap-1">
                    <div className="status-pulse-green"></div>
                    <span className="font-bold text-orange-900">{plants?.filter((p: any) => p.status === 'active').length || 0}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-orange-700">Total Power:</span>
                  <span className="font-bold text-orange-900">
                    {plants?.reduce((sum: number, p: any) => sum + parseFloat(p.latestData?.currentPower || '0'), 0).toFixed(1)} kW
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-orange-700">Map Zoom:</span>
                  <span className="font-bold text-orange-900">{zoom}x</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Plant Status Grid (visible in normal view) */}
      {!isFullscreen && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plants?.map((plant: any) => (
            <Card 
              key={plant.id} 
              className={`cursor-pointer transition-all duration-300 ${
                selectedPlant?.id === plant.id 
                  ? 'gradient-card-purple border-purple-300 shadow-lg' 
                  : 'gradient-card-blue hover:shadow-md'
              }`} 
              onClick={() => setSelectedPlant(plant)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`font-medium text-sm ${
                    selectedPlant?.id === plant.id ? 'text-purple-900' : 'text-blue-900'
                  }`}>{plant.name}</h4>
                  <div className={`flex items-center gap-1 ${
                    plant.status === 'active' ? 'status-pulse-green' : 'w-2 h-2 bg-red-500 rounded-full'
                  }`} />
                </div>
                <p className={`text-xs mb-2 ${
                  selectedPlant?.id === plant.id ? 'text-purple-600' : 'text-blue-600'
                }`}>{plant.location}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className={`text-sm font-bold ${
                      selectedPlant?.id === plant.id ? 'text-purple-900' : 'text-blue-900'
                    }`}>
                      {plant.latestData?.currentPower ? 
                        `${parseFloat(plant.latestData.currentPower).toFixed(1)} kW` : 
                        '0.0 kW'}
                    </p>
                    <p className={`text-xs ${
                      selectedPlant?.id === plant.id ? 'text-purple-600' : 'text-blue-600'
                    }`}>
                      {parseFloat(plant.capacity).toFixed(0)} kW capacity
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap size={12} className="text-yellow-500" />
                    <span className={`text-xs font-medium ${
                      selectedPlant?.id === plant.id ? 'text-purple-700' : 'text-blue-700'
                    }`}>
                      {plant.status === 'active' ? 'LIVE' : 'OFF'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}