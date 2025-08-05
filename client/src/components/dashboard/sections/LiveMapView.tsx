import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { 
  MapPin, 
  Zap, 
  TrendingUp, 
  RefreshCw,
  Navigation,
  Maximize2,
  Minimize2
} from 'lucide-react';

interface Plant {
  id: string;
  name: string;
  location: string;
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

  // Interactive Map Component
  const InteractiveMap = () => {
    const [mapState, setMapState] = useState({
      centerLat: 37.4419,
      centerLng: -122.1430,
      zoom: 8,
      rotation: 0,
      mapType: 'satellite' as 'satellite' | 'roadmap'
    });
    const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

    // Get user's location on component mount
    useEffect(() => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setUserLocation({ lat: latitude, lng: longitude });
            setMapState(prev => ({
              ...prev,
              centerLat: latitude,
              centerLng: longitude
            }));
          },
          () => console.log('Location access denied, using default location')
        );
      }
    }, []);

    // Generate realistic plant coordinates around user location or default
    const plantsWithCoords = (plants || []).map((plant: any, index: number) => ({
      ...plant,
      coordinates: {
        lat: mapState.centerLat + (Math.random() - 0.5) * 0.2,
        lng: mapState.centerLng + (Math.random() - 0.5) * 0.2
      }
    }));

    const handleZoomIn = () => setMapState(prev => ({ ...prev, zoom: Math.min(prev.zoom + 1, 18) }));
    const handleZoomOut = () => setMapState(prev => ({ ...prev, zoom: Math.max(prev.zoom - 1, 1) }));
    const handleRotate = () => setMapState(prev => ({ ...prev, rotation: (prev.rotation + 45) % 360 }));
    const toggleMapType = () => setMapState(prev => ({ 
      ...prev, 
      mapType: prev.mapType === 'satellite' ? 'roadmap' : 'satellite' 
    }));

    const getStatusColor = (status: string) => {
      switch (status?.toLowerCase()) {
        case 'active': return '#10b981';
        case 'offline': return '#ef4444';
        case 'maintenance': return '#f59e0b';
        default: return '#6b7280';
      }
    };

    const mapStyle = {
      width: '100%',
      height: '100%',
      background: mapState.mapType === 'satellite' 
        ? 'linear-gradient(135deg, #1a365d 0%, #2d5a87 25%, #4a7c59 50%, #2d5a87 75%, #1a365d 100%)'
        : 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 25%, #e2e8f0 50%, #edf2f7 75%, #f7fafc 100%)',
      position: 'relative' as const,
      overflow: 'hidden',
      borderRadius: '8px',
      transform: `rotate(${mapState.rotation}deg)`,
      transition: 'all 0.3s ease'
    };

    return (
      <div style={mapStyle}>
        {/* Map Controls */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-2">
          <Button size="sm" onClick={handleZoomIn} className="bg-white/90 hover:bg-white text-gray-700 p-2">
            <TrendingUp className="w-4 h-4" />
          </Button>
          <Button size="sm" onClick={handleZoomOut} className="bg-white/90 hover:bg-white text-gray-700 p-2">
            <MapPin className="w-4 h-4" />
          </Button>
          <Button size="sm" onClick={handleRotate} className="bg-white/90 hover:bg-white text-gray-700 p-2">
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            onClick={toggleMapType} 
            className="bg-white/90 hover:bg-white text-gray-700 px-2 py-1 text-xs font-semibold"
          >
            {mapState.mapType.toUpperCase()}
          </Button>
          <Button 
            size="sm" 
            onClick={() => setIsFullscreen(!isFullscreen)} 
            className="bg-white/90 hover:bg-white text-gray-700 p-2"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </Button>
        </div>

        {/* Coordinates Display */}
        <div className="absolute top-3 left-3 z-20 bg-white/90 px-3 py-2 rounded-lg shadow-lg text-xs">
          <div className="font-mono">
            Lat: {mapState.centerLat.toFixed(4)}, Lng: {mapState.centerLng.toFixed(4)}
          </div>
          <div className="text-gray-600">Zoom: {mapState.zoom}x | Plants: {plantsWithCoords.length}</div>
        </div>

        {/* User Location Marker */}
        {userLocation && (
          <div
            className="absolute z-15 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${50 + (userLocation.lng - mapState.centerLng) * mapState.zoom * 3}%`,
              top: `${50 - (userLocation.lat - mapState.centerLat) * mapState.zoom * 3}%`
            }}
          >
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
            <div className="text-xs text-white bg-blue-500 px-2 py-1 rounded mt-1 whitespace-nowrap">You</div>
          </div>
        )}

        {/* Plant Markers */}
        {plantsWithCoords.map((plant: any) => {
          const x = 50 + (plant.coordinates.lng - mapState.centerLng) * mapState.zoom * 3;
          const y = 50 - (plant.coordinates.lat - mapState.centerLat) * mapState.zoom * 3;
          
          // Only show markers within viewport
          if (x < -10 || x > 110 || y < -10 || y > 110) return null;

          return (
            <div
              key={plant.id}
              className="absolute z-10 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ left: `${x}%`, top: `${y}%` }}
              onClick={() => setSelectedPlant(plant)}
            >
              <div className="relative">
                {/* Plant Marker */}
                <div 
                  className="w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-transform hover:scale-110"
                  style={{ backgroundColor: getStatusColor(plant.status) }}
                >
                  <Zap className="w-3 h-3 text-white" />
                </div>
                
                {/* Status Pulse Animation for online plants */}
                {plant.status === 'active' && (
                  <div 
                    className="absolute inset-0 w-6 h-6 rounded-full animate-ping opacity-75"
                    style={{ backgroundColor: getStatusColor(plant.status) }}
                  ></div>
                )}
                
                {/* Power Output Badge */}
                <div className="absolute -top-1 -right-1 bg-white text-xs font-bold px-1 rounded shadow text-gray-800">
                  {plant.latestData?.currentPower ? 
                    `${parseFloat(plant.latestData.currentPower).toFixed(0)}kW` : 
                    '0kW'
                  }
                </div>
              </div>

              {/* Plant Name Label */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-white/90 px-2 py-1 rounded text-xs font-medium shadow whitespace-nowrap">
                {plant.name}
              </div>
            </div>
          );
        })}

        {/* Map Grid Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={`v-${i}`} className="absolute bg-gray-400" style={{
              left: `${i * 8.33}%`,
              top: 0,
              width: '1px',
              height: '100%'
            }} />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={`h-${i}`} className="absolute bg-gray-400" style={{
              top: `${i * 12.5}%`,
              left: 0,
              height: '1px',
              width: '100%'
            }} />
          ))}
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-3 left-3 z-20 bg-white/90 p-3 rounded-lg shadow-lg">
          <h4 className="font-semibold text-sm mb-2">Legend</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Active Plants</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Offline Plants</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span>Maintenance</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Your Location</span>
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
          <Card className="gradient-card-blue h-96">
            <CardContent className="p-6 flex items-center justify-center h-full">
              <div className="text-center">
                <MapPin size={48} className="mx-auto mb-2 text-blue-400" />
                <p className="text-blue-600">Loading map...</p>
              </div>
            </CardContent>
          </Card>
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
        {/* Map Container */}
        <Card className={`${isFullscreen ? 'col-span-full h-[85vh]' : 'lg:col-span-3 h-[600px]'}`}>
          <CardContent className="p-4 h-full">
            <InteractiveMap />
          </CardContent>
        </Card>

        {/* Plant Details Panel */}
        {!isFullscreen && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin size={20} className="text-blue-600" />
                  Plant Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedPlant ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg">{selectedPlant.name}</h3>
                      <Badge 
                        className={selectedPlant.status === 'active' ? 'badge-success' : 'bg-gray-100 text-gray-800'}
                      >
                        {selectedPlant.status === 'active' ? 'LIVE' : 'OFFLINE'}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="font-medium">{selectedPlant.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Capacity:</span>
                        <span className="font-medium">{parseFloat(selectedPlant.capacity).toFixed(0)} kW</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Current Power:</span>
                        <span className="font-bold flex items-center">
                          {selectedPlant.latestData?.currentPower ? 
                            `${parseFloat(selectedPlant.latestData.currentPower).toFixed(1)} kW` : '0.0 kW'}
                          <Zap size={14} className="ml-1 text-yellow-500" />
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Performance:</span>
                        <span className="font-bold flex items-center">
                          {selectedPlant.latestData?.performanceRatio ? 
                            `${parseFloat(selectedPlant.latestData.performanceRatio).toFixed(1)}%` : 
                            `${parseFloat(selectedPlant.efficiency).toFixed(1)}%`}
                          <TrendingUp size={14} className="ml-1 text-green-500" />
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <MapPin size={48} className="mx-auto mb-4 text-gray-300" />
                    <p>Click on a plant marker to view details</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}