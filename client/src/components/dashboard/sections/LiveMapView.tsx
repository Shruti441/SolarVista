import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
  Crosshair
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
}

export default function LiveMapView() {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapType, setMapType] = useState<'satellite' | 'roadmap'>('satellite');
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [zoom, setZoom] = useState(10);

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

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Location access denied, using default location');
          setUserLocation({ lat: 28.6139, lng: 77.2090 }); // Delhi as default
        }
      );
    }
  }, []);

  // Enhanced Interactive Map Component
  const EnhancedInteractiveMap = () => {
    const plantsWithCoords = plants?.map((plant: any, index: number) => ({
      ...plant,
      // Generate realistic coordinates around different regions for demo
      latitude: userLocation ? userLocation.lat + (Math.random() - 0.5) * 0.5 : 28.6139 + (Math.random() - 0.5) * 2,
      longitude: userLocation ? userLocation.lng + (Math.random() - 0.5) * 0.5 : 77.2090 + (Math.random() - 0.5) * 2,
    })) || [];

    const onlineCount = plantsWithCoords.filter((p: Plant) => p.status === 'active').length;
    const totalPower = plantsWithCoords.reduce((sum: number, p: Plant) => sum + (parseFloat(p.latestData?.currentPower || '0')), 0);

    return (
      <div className="relative w-full h-full bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 rounded-lg overflow-hidden">
        {/* Enhanced Map Background with Terrain */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full">
              <defs>
                <pattern id="terrain-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3B82F6" strokeWidth="0.5"/>
                  <circle cx="20" cy="20" r="1" fill="#10B981" opacity="0.3"/>
                </pattern>
                <radialGradient id="locationGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0"/>
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#terrain-grid)" />
            </svg>
          </div>
        </div>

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

                {/* Enhanced Plant Info Card */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white/98 backdrop-blur-sm px-3 py-2 rounded-lg shadow-xl border whitespace-nowrap min-w-48">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold text-gray-800">{plant.name}</div>
                      <Badge 
                        className={plant.status === 'active' ? 'badge-success' : 'bg-red-100 text-red-700'}
                      >
                        {plant.status === 'active' ? 'LIVE' : 'OFFLINE'}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-600">{plant.location}</div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-gray-500">Power:</span>
                        <span className="font-semibold text-green-700 ml-1">
                          {parseFloat(plant.latestData?.currentPower || '0').toFixed(1)} kW
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Capacity:</span>
                        <span className="font-semibold text-blue-700 ml-1">
                          {parseFloat(plant.capacity).toFixed(0)} kW
                        </span>
                      </div>
                    </div>
                    <div className="text-xs">
                      <span className="text-gray-500">Efficiency:</span>
                      <span className="font-semibold text-orange-700 ml-1">
                        {plant.latestData?.performanceRatio ? 
                          `${parseFloat(plant.latestData.performanceRatio).toFixed(1)}%` : 
                          `${parseFloat(plant.efficiency).toFixed(1)}%`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Enhanced Map Legend */}
        <div className="absolute bottom-4 left-4 bg-white/98 backdrop-blur-sm rounded-lg p-4 shadow-xl border">
          <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Layers size={16} />
            Live Map Legend
          </h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full shadow-sm"></div>
              <span className="text-xs text-gray-700">Online Plants ({onlineCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full shadow-sm"></div>
              <span className="text-xs text-gray-700">Offline Plants ({plantsWithCoords.length - onlineCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded-full shadow-sm animate-pulse"></div>
              <span className="text-xs text-gray-700">Your Location</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-400 rounded-full shadow-sm"></div>
              <span className="text-xs text-gray-700">Power Output (kW)</span>
            </div>
          </div>
        </div>

        {/* Map Information Display */}
        <div className="absolute bottom-4 right-4 bg-white/98 backdrop-blur-sm rounded-lg p-3 shadow-xl border">
          <div className="text-xs text-gray-600 space-y-1">
            <div className="flex items-center gap-2">
              <Navigation size={12} />
              <span>Zoom: {zoom}x</span>
            </div>
            <div>View: {mapType === 'satellite' ? 'Satellite' : 'Roadmap'}</div>
            <div>
              {userLocation ? 
                `${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}` : 
                'Getting location...'}
            </div>
            <div className="text-green-600 font-medium">● Live Updates</div>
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
            <EnhancedInteractiveMap />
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
                      <div className="flex justify-between">
                        <span className="text-sm text-green-700">Coordinates:</span>
                        <span className="text-xs font-mono text-green-800">
                          {selectedPlant.latitude?.toFixed(4) || '28.6139'}, {selectedPlant.longitude?.toFixed(4) || '77.2090'}
                        </span>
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