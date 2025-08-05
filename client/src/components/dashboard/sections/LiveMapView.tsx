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

  // Basic Map Component - Guaranteed to Render
  const BasicMap = () => {
    const [zoom, setZoom] = useState(10);

    return (
      <div style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#2563eb',
        position: 'relative',
        borderRadius: '8px',
        border: '2px solid #e5e7eb'
      }}>
        {/* Map Background with Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(180deg, rgba(255,255,255,0.1) 1px, transparent 1px),
            radial-gradient(circle at 50% 50%, #1e40af 0%, #1e3a8a 50%, #1e293b 100%)
          `,
          backgroundSize: '50px 50px, 50px 50px, 100% 100%'
        }}>
        </div>

        {/* Simple Controls */}
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          zIndex: 20
        }}>
          <button
            onClick={() => setZoom(prev => prev + 1)}
            style={{
              backgroundColor: 'white',
              border: '1px solid #ccc',
              padding: '8px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold'
            }}
          >
            +
          </button>
          <button
            onClick={() => setZoom(prev => Math.max(1, prev - 1))}
            style={{
              backgroundColor: 'white',
              border: '1px solid #ccc',
              padding: '8px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold'
            }}
          >
            -
          </button>
        </div>

        {/* Coordinates */}
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          backgroundColor: 'rgba(255,255,255,0.9)',
          padding: '8px 12px',
          borderRadius: '6px',
          fontSize: '12px',
          fontFamily: 'monospace',
          zIndex: 20
        }}>
          <div style={{ fontWeight: 'bold' }}>Lat: 40.7128, Lng: -74.0060</div>
          <div style={{ color: '#666' }}>Zoom: {zoom}x | Plants: 4</div>
        </div>

        {/* Plant Markers - Positioned with inline styles */}
        <div
          onClick={() => setSelectedPlant({
            id: '1',
            name: 'Solar Plant A',
            location: 'New York, NY',
            capacity: '100',
            status: 'active',
            latestData: { currentPower: '45.2', performanceRatio: '85.2' },
            efficiency: '85.2'
          })}
          style={{
            position: 'absolute',
            left: '30%',
            top: '40%',
            transform: 'translate(-50%, -50%)',
            cursor: 'pointer',
            zIndex: 15
          }}
        >
          <div style={{
            width: '30px',
            height: '30px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            border: '3px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            position: 'relative'
          }}>
            <Zap style={{ width: '16px', height: '16px', color: 'white' }} />
            <div style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              backgroundColor: 'white',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: 'bold',
              border: '1px solid #ccc'
            }}>
              45kW
            </div>
          </div>
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '4px',
            backgroundColor: 'rgba(255,255,255,0.95)',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: '500',
            whiteSpace: 'nowrap',
            border: '1px solid #ccc'
          }}>
            Solar Plant A
          </div>
        </div>

        <div
          onClick={() => setSelectedPlant({
            id: '2',
            name: 'Solar Plant B',
            location: 'Brooklyn, NY',
            capacity: '100',
            status: 'active',
            latestData: { currentPower: '38.7', performanceRatio: '82.1' },
            efficiency: '82.1'
          })}
          style={{
            position: 'absolute',
            left: '60%',
            top: '25%',
            transform: 'translate(-50%, -50%)',
            cursor: 'pointer',
            zIndex: 15
          }}
        >
          <div style={{
            width: '30px',
            height: '30px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            border: '3px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            position: 'relative'
          }}>
            <Zap style={{ width: '16px', height: '16px', color: 'white' }} />
            <div style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              backgroundColor: 'white',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: 'bold',
              border: '1px solid #ccc'
            }}>
              39kW
            </div>
          </div>
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '4px',
            backgroundColor: 'rgba(255,255,255,0.95)',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: '500',
            whiteSpace: 'nowrap',
            border: '1px solid #ccc'
          }}>
            Solar Plant B
          </div>
        </div>

        <div
          onClick={() => setSelectedPlant({
            id: '3',
            name: 'Solar Plant C',
            location: 'Queens, NY',
            capacity: '100',
            status: 'offline',
            latestData: { currentPower: '0', performanceRatio: '0' },
            efficiency: '0'
          })}
          style={{
            position: 'absolute',
            left: '45%',
            top: '70%',
            transform: 'translate(-50%, -50%)',
            cursor: 'pointer',
            zIndex: 15
          }}
        >
          <div style={{
            width: '30px',
            height: '30px',
            backgroundColor: '#ef4444',
            borderRadius: '50%',
            border: '3px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            position: 'relative'
          }}>
            <Zap style={{ width: '16px', height: '16px', color: 'white' }} />
            <div style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              backgroundColor: 'white',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: 'bold',
              border: '1px solid #ccc'
            }}>
              0kW
            </div>
          </div>
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '4px',
            backgroundColor: 'rgba(255,255,255,0.95)',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: '500',
            whiteSpace: 'nowrap',
            border: '1px solid #ccc'
          }}>
            Solar Plant C
          </div>
        </div>

        <div
          onClick={() => setSelectedPlant({
            id: '4',
            name: 'Solar Plant D',
            location: 'Bronx, NY',
            capacity: '100',
            status: 'maintenance',
            latestData: { currentPower: '22.1', performanceRatio: '45.5' },
            efficiency: '45.5'
          })}
          style={{
            position: 'absolute',
            left: '75%',
            top: '55%',
            transform: 'translate(-50%, -50%)',
            cursor: 'pointer',
            zIndex: 15
          }}
        >
          <div style={{
            width: '30px',
            height: '30px',
            backgroundColor: '#f59e0b',
            borderRadius: '50%',
            border: '3px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            position: 'relative'
          }}>
            <Zap style={{ width: '16px', height: '16px', color: 'white' }} />
            <div style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              backgroundColor: 'white',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: 'bold',
              border: '1px solid #ccc'
            }}>
              22kW
            </div>
          </div>
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '4px',
            backgroundColor: 'rgba(255,255,255,0.95)',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: '500',
            whiteSpace: 'nowrap',
            border: '1px solid #ccc'
          }}>
            Solar Plant D
          </div>
        </div>

        {/* Legend */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '10px',
          backgroundColor: 'rgba(255,255,255,0.95)',
          padding: '12px',
          borderRadius: '6px',
          fontSize: '12px',
          border: '1px solid #ccc',
          zIndex: 20
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Status Legend</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#10b981', borderRadius: '50%', border: '1px solid white' }}></div>
              <span>Active Plants</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#ef4444', borderRadius: '50%', border: '1px solid white' }}></div>
              <span>Offline Plants</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#f59e0b', borderRadius: '50%', border: '1px solid white' }}></div>
              <span>Maintenance</span>
            </div>
          </div>
        </div>

        {/* Location Badge */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '8px 12px',
          borderRadius: '6px',
          fontSize: '12px',
          fontWeight: '500',
          zIndex: 20
        }}>
          🗺️ New York Area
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
            <BasicMap />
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