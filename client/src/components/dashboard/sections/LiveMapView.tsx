import { useState, useEffect, useCallback, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Wrapper, Status } from '@googlemaps/react-wrapper';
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

// Extend Window interface for Google Maps
declare global {
  interface Window {
    google: any;
  }
}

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
  latitude?: number;
  longitude?: number;
}

interface GoogleMapProps {
  plants: Plant[];
  selectedPlant: Plant | null;
  onPlantSelect: (plant: Plant) => void;
}

interface MapComponentProps {
  center: { lat: number; lng: number };
  zoom: number;
  plants: Plant[];
  selectedPlant: Plant | null;
  onPlantSelect: (plant: Plant) => void;
}

// Google Maps Component
function MapComponent({ center, zoom, plants, selectedPlant, onPlantSelect }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  // Initialize map only once
  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current && window.google) {
      mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
        center,
        zoom,
        mapTypeId: 'satellite',
        styles: [
          {
            featureType: 'all',
            elementType: 'labels',
            stylers: [{ visibility: 'on' }]
          }
        ],
        mapTypeControl: true,
        streetViewControl: false,
        fullscreenControl: true,
        zoomControl: true
      });
    }
  }, [center, zoom]);

  // Update markers when plants data changes
  useEffect(() => {
    if (!mapInstanceRef.current || !plants) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];
    
    // Create new markers
    const newMarkers = plants.map((plant) => {
      const position = {
        lat: plant.latitude || (40.7128 + (Math.random() - 0.5) * 0.1),
        lng: plant.longitude || (-74.0060 + (Math.random() - 0.5) * 0.1)
      };

      const marker = new window.google.maps.Marker({
        position,
        map: mapInstanceRef.current,
        title: plant.name,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 15,
          fillColor: plant.status === 'active' ? '#10b981' : plant.status === 'offline' ? '#ef4444' : '#f59e0b',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 3,
        },
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 10px; min-width: 200px;">
            <h3 style="margin: 0 0 8px 0; color: #1f2937; font-size: 16px; font-weight: bold;">${plant.name}</h3>
            <div style="margin-bottom: 6px; color: #6b7280; font-size: 14px;">📍 ${plant.location}</div>
            <div style="margin-bottom: 6px; color: #6b7280; font-size: 14px;">⚡ Capacity: ${plant.capacity} kW</div>
            <div style="margin-bottom: 6px; color: #6b7280; font-size: 14px;">🔋 Current: ${plant.latestData?.currentPower || '0'} kW</div>
            <div style="padding: 4px 8px; border-radius: 4px; display: inline-block; font-size: 12px; font-weight: bold;
              background-color: ${plant.status === 'active' ? '#10b981' : plant.status === 'offline' ? '#ef4444' : '#f59e0b'}; 
              color: white;">
              ${plant.status.toUpperCase()}
            </div>
          </div>
        `
      });

      marker.addListener('click', () => {
        onPlantSelect(plant);
        infoWindow.open(mapInstanceRef.current, marker);
      });

      return marker;
    });

    markersRef.current = newMarkers;
  }, [plants, onPlantSelect]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      markersRef.current.forEach(marker => marker.setMap(null));
    };
  }, []);

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />;
}

// Google Maps Wrapper Component
function GoogleMapWrapper({ plants, selectedPlant, onPlantSelect }: GoogleMapProps) {
  const [apiKey, setApiKey] = useState<string>('');

  // Fetch Google Maps API key from backend
  useEffect(() => {
    const fetchApiKey = async () => {
      try {
        const token = localStorage.getItem('volttera_token');
        const res = await apiRequest('GET', '/api/config', undefined, {
          Authorization: `Bearer ${token}`
        });
        const config = await res.json();
        setApiKey(config.googleMapsApiKey || '');
      } catch (error) {
        console.error('Failed to fetch API configuration:', error);
      }
    };

    fetchApiKey();
  }, []);

  const render = (status: Status) => {
    switch (status) {
      case Status.LOADING:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <MapPin size={48} className="mx-auto mb-2 text-blue-400" />
              <p className="text-blue-600">Loading Google Maps...</p>
            </div>
          </div>
        );
      case Status.FAILURE:
        return (
          <div className="flex items-center justify-center h-full bg-red-50">
            <div className="text-center text-red-600">
              <MapPin size={48} className="mx-auto mb-2" />
              <p>Failed to load Google Maps</p>
              <p className="text-sm mt-1">Please check your API key configuration</p>
            </div>
          </div>
        );
      case Status.SUCCESS:
        return (
          <MapComponent
            center={{ lat: 40.7128, lng: -74.0060 }}
            zoom={10}
            plants={plants}
            selectedPlant={selectedPlant}
            onPlantSelect={onPlantSelect}
          />
        );
    }
  };

  // Don't render until we have the API key
  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <MapPin size={48} className="mx-auto mb-2 text-blue-400" />
          <p className="text-blue-600">Loading configuration...</p>
        </div>
      </div>
    );
  }

  return (
    <Wrapper
      apiKey={apiKey}
      render={render}
      libraries={['geometry', 'drawing']}
    />
  );
}

export default function LiveMapView() {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Memoize the plant selection handler to prevent infinite re-renders
  const handlePlantSelect = useCallback((plant: Plant) => {
    setSelectedPlant(plant);
  }, []);

  const { data: plants, isLoading, refetch } = useQuery({
    queryKey: ['/api/plants'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/plants', undefined, {
        Authorization: `Bearer ${token}`
      });
      const plantsData = await res.json();
      // Add sample coordinates for plants if not available
      return plantsData.map((plant: Plant, index: number) => ({
        ...plant,
        latitude: plant.latitude || (40.7128 + (index * 0.02) - 0.03),
        longitude: plant.longitude || (-74.0060 + (index * 0.02) - 0.03)
      }));
    },
    refetchInterval: 30000,
  });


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
            <GoogleMapWrapper 
              plants={plants || []} 
              selectedPlant={selectedPlant} 
              onPlantSelect={handlePlantSelect} 
            />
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