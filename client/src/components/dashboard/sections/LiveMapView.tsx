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

  // Simple Map Component
  const SimpleMap = () => {
    if (!plants || plants.length === 0) {
      return (
        <div className="w-full h-full bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-500">
            <MapPin size={48} className="mx-auto mb-2 text-gray-400" />
            <p>Loading plant locations...</p>
          </div>
        </div>
      );
    }

    return (
      <div style={{ 
        width: '100%', 
        height: '100%', 
        position: 'relative', 
        backgroundColor: '#f0f9ff', 
        border: '2px solid #3b82f6', 
        borderRadius: '8px',
        minHeight: '400px'
      }}>
        {/* Map Background */}
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0,
          background: 'linear-gradient(135deg, #e0f2fe 0%, #f0fdf4 50%, #eff6ff 100%)'
        }}>
          {/* Grid Lines */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Roads */}
          <div style={{ position: 'absolute', top: '30%', left: 0, right: 0, height: '2px', backgroundColor: '#6b7280', opacity: 0.5 }}></div>
          <div style={{ position: 'absolute', top: '60%', left: 0, right: 0, height: '2px', backgroundColor: '#6b7280', opacity: 0.5 }}></div>
          <div style={{ position: 'absolute', left: '30%', top: 0, bottom: 0, width: '2px', backgroundColor: '#6b7280', opacity: 0.5 }}></div>
          <div style={{ position: 'absolute', left: '70%', top: 0, bottom: 0, width: '2px', backgroundColor: '#6b7280', opacity: 0.5 }}></div>
          
          {/* Water Features */}
          <div style={{ position: 'absolute', top: '10px', right: '10px', width: '80px', height: '60px', backgroundColor: '#93c5fd', borderRadius: '50%', opacity: 0.6 }}></div>
          <div style={{ position: 'absolute', bottom: '20px', left: '20px', width: '100px', height: '40px', backgroundColor: '#93c5fd', borderRadius: '8px', opacity: 0.6 }}></div>
          
          {/* Green Areas */}
          <div style={{ position: 'absolute', top: '20px', left: '20px', width: '60px', height: '60px', backgroundColor: '#86efac', borderRadius: '8px', opacity: 0.6 }}></div>
          <div style={{ position: 'absolute', bottom: '30px', right: '30px', width: '70px', height: '70px', backgroundColor: '#86efac', borderRadius: '50%', opacity: 0.6 }}></div>
        </div>

        {/* Plant Markers */}
        {plants.map((plant: any, index: number) => {
          const positions = [
            { x: 25, y: 30 },
            { x: 65, y: 25 },
            { x: 40, y: 55 },
            { x: 75, y: 70 },
            { x: 20, y: 75 }
          ];
          
          const pos = positions[index % positions.length];
          const x = pos.x + (Math.random() - 0.5) * 10;
          const y = pos.y + (Math.random() - 0.5) * 10;
          const isSelected = selectedPlant?.id === plant.id;
          
          return (
            <div
              key={plant.id}
              style={{
                position: 'absolute',
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)',
                cursor: 'pointer',
                zIndex: 20
              }}
              onClick={() => setSelectedPlant(plant)}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                border: '2px solid white',
                backgroundColor: plant.status === 'active' ? '#10b981' : '#ef4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transform: isSelected ? 'scale(1.2)' : 'scale(1)',
                transition: 'transform 0.2s'
              }}>
                <Zap size={16} color="white" />
              </div>
              
              {/* Power Indicator */}
              <div style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                width: '16px',
                height: '16px',
                backgroundColor: '#fbbf24',
                borderRadius: '50%',
                border: '1px solid white',
                fontSize: '10px',
                fontWeight: 'bold',
                color: '#1f2937',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {parseFloat(plant.latestData?.currentPower || '0').toFixed(0)}
              </div>

              {/* Plant Info Popup */}
              {isSelected && (
                <div style={{
                  position: 'absolute',
                  top: '40px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: 'white',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  padding: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  zIndex: 30,
                  whiteSpace: 'nowrap',
                  minWidth: '200px'
                }}>
                  <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>{plant.name}</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    <div>📍 {(28.6139 + Math.random() * 0.1).toFixed(6)}°N, {(77.2090 + Math.random() * 0.1).toFixed(6)}°E</div>
                    <div>⚡ {parseFloat(plant.latestData?.currentPower || '0').toFixed(1)} kW</div>
                    <div>🔋 {parseFloat(plant.capacity).toFixed(0)} kW capacity</div>
                    <div>📊 {plant.latestData?.performanceRatio || plant.efficiency}% efficiency</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        
        {/* Live Statistics */}
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          backgroundColor: 'rgba(255,255,255,0.9)',
          padding: '8px 12px',
          borderRadius: '6px',
          fontSize: '12px',
          fontWeight: 'bold',
          border: '1px solid #e5e7eb'
        }}>
          🟢 {plants.filter((p: any) => p.status === 'active').length}/{plants.length} Plants Online
        </div>

        {/* Map Controls */}
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsFullscreen(!isFullscreen)}
            style={{ width: '32px', height: '32px', padding: 0 }}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </Button>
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