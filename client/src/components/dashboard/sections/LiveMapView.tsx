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

  // Simple, Reliable Map Component
  const SimpleMap = () => {
    const [zoom, setZoom] = useState(10);
    const [mapType, setMapType] = useState<'satellite' | 'roadmap'>('satellite');
    
    // Fixed plant coordinates for demonstration
    const samplePlants = [
      { id: '1', name: 'Solar Plant A', lat: 40.7128, lng: -74.0060, power: 45.2, status: 'active' },
      { id: '2', name: 'Solar Plant B', lat: 40.7589, lng: -73.9851, power: 38.7, status: 'active' },
      { id: '3', name: 'Solar Plant C', lat: 40.6892, lng: -74.0445, power: 0, status: 'offline' },
      { id: '4', name: 'Solar Plant D', lat: 40.7282, lng: -73.7949, power: 22.1, status: 'maintenance' }
    ];

    const centerLat = 40.7128;
    const centerLng = -74.0060;

    const getStatusColor = (status: string) => {
      switch (status) {
        case 'active': return '#10b981';
        case 'offline': return '#ef4444';
        case 'maintenance': return '#f59e0b';
        default: return '#6b7280';
      }
    };

    return (
      <div className="w-full h-full relative overflow-hidden rounded-lg border-2 border-gray-200" 
           style={{
             background: mapType === 'satellite' 
               ? 'radial-gradient(circle at 30% 20%, #1e3a8a 0%, #1e40af 25%, #065f46 50%, #047857 75%, #064e3b 100%)'
               : 'linear-gradient(45deg, #f8fafc 0%, #e2e8f0 25%, #cbd5e1 50%, #94a3b8 75%, #64748b 100%)'
           }}>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
          <button
            onClick={() => setZoom(prev => Math.min(prev + 2, 20))}
            className="bg-white hover:bg-gray-50 p-2 rounded-lg shadow-lg border text-gray-700"
            title="Zoom In"
          >
            <TrendingUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom(prev => Math.max(prev - 2, 2))}
            className="bg-white hover:bg-gray-50 p-2 rounded-lg shadow-lg border text-gray-700"
            title="Zoom Out"
          >
            <MapPin className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMapType(prev => prev === 'satellite' ? 'roadmap' : 'satellite')}
            className="bg-white hover:bg-gray-50 px-3 py-2 rounded-lg shadow-lg border text-gray-700 text-xs font-bold"
            title="Toggle Map Type"
          >
            {mapType.toUpperCase()}
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="bg-white hover:bg-gray-50 p-2 rounded-lg shadow-lg border text-gray-700"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Coordinates Display */}
        <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur px-3 py-2 rounded-lg shadow-lg border">
          <div className="text-xs font-mono font-semibold">
            Lat: {centerLat.toFixed(4)}, Lng: {centerLng.toFixed(4)}
          </div>
          <div className="text-xs text-gray-600">
            Zoom: {zoom}x | Plants: {samplePlants.length}
          </div>
        </div>

        {/* Plant Markers */}
        {samplePlants.map((plant) => {
          // Calculate marker position based on coordinates
          const x = 50 + (plant.lng - centerLng) * zoom * 5;
          const y = 50 - (plant.lat - centerLat) * zoom * 5;
          
          return (
            <div
              key={plant.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
              style={{ 
                left: `${Math.max(10, Math.min(90, x))}%`, 
                top: `${Math.max(10, Math.min(90, y))}%` 
              }}
              onClick={() => setSelectedPlant({
                id: plant.id,
                name: plant.name,
                location: `${plant.lat.toFixed(4)}, ${plant.lng.toFixed(4)}`,
                capacity: '100',
                status: plant.status,
                latestData: {
                  currentPower: plant.power.toString(),
                  performanceRatio: '85.2'
                },
                efficiency: '85.2'
              })}
            >
              {/* Plant Marker Circle */}
              <div 
                className="w-8 h-8 rounded-full border-3 border-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                style={{ backgroundColor: getStatusColor(plant.status) }}
              >
                <Zap className="w-4 h-4 text-white" />
              </div>
              
              {/* Animated Pulse for Active Plants */}
              {plant.status === 'active' && (
                <div 
                  className="absolute inset-0 w-8 h-8 rounded-full animate-ping opacity-60"
                  style={{ backgroundColor: getStatusColor(plant.status) }}
                />
              )}
              
              {/* Power Badge */}
              <div className="absolute -top-2 -right-2 bg-white text-xs font-bold px-1.5 py-0.5 rounded shadow border">
                {plant.power}kW
              </div>
              
              {/* Plant Label */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-white/95 backdrop-blur px-2 py-1 rounded text-xs font-medium shadow border whitespace-nowrap">
                {plant.name}
              </div>
            </div>
          );
        })}

        {/* Map Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          {/* Vertical Grid Lines */}
          {[20, 40, 60, 80].map(pos => (
            <div 
              key={`v-${pos}`}
              className="absolute h-full w-px bg-white/30"
              style={{ left: `${pos}%` }}
            />
          ))}
          {/* Horizontal Grid Lines */}
          {[25, 50, 75].map(pos => (
            <div 
              key={`h-${pos}`}
              className="absolute w-full h-px bg-white/30"
              style={{ top: `${pos}%` }}
            />
          ))}
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur p-3 rounded-lg shadow-lg border">
          <h4 className="font-semibold text-sm mb-2 text-gray-800">Status Legend</h4>
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full border border-white"></div>
              <span className="text-gray-700">Active Plants</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full border border-white"></div>
              <span className="text-gray-700">Offline Plants</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full border border-white"></div>
              <span className="text-gray-700">Maintenance</span>
            </div>
          </div>
        </div>

        {/* Location Status */}
        <div className="absolute bottom-4 right-4 z-20 bg-blue-500 text-white px-3 py-2 rounded-lg shadow-lg text-xs font-medium">
          <div className="flex items-center gap-2">
            <Navigation className="w-3 h-3" />
            New York Area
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
            <SimpleMap />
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