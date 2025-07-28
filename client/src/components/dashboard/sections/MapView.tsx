import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  Zap, 
  Eye, 
  Navigation,
  Satellite,
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from 'lucide-react';

export default function MapView() {
  const { data: plants, isLoading } = useQuery({
    queryKey: ['/api/plants'],
    refetchInterval: 30000,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Plant Map View</h2>
        </div>
        <div className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Plant Map View</h2>
          <p className="text-muted-foreground">Geographic overview of your solar installations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Satellite className="h-4 w-4 mr-2" />
            Satellite
          </Button>
          <Button variant="outline" size="sm">
            <Layers className="h-4 w-4 mr-2" />
            Layers
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Card className="h-[600px] relative overflow-hidden">
            <CardContent className="p-0 h-full">
              {/* Map Container */}
              <div className="relative h-full bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
                <div className="absolute inset-0 bg-gray-100 opacity-50"></div>
                
                {/* Map Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                  <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                    <Navigation className="h-4 w-4" />
                  </Button>
                </div>

                {/* Simulated Map with Plant Markers */}
                <div className="relative w-full h-full">
                  {(plants as any[])?.map((plant: any, index: number) => (
                    <div
                      key={plant.id}
                      className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group"
                      style={{
                        left: `${30 + (index * 15)}%`,
                        top: `${40 + (index * 10)}%`,
                      }}
                    >
                      {/* Plant Marker */}
                      <div className="relative">
                        <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                          plant.status === 'online' ? 'bg-green-500' : 'bg-red-500'
                        }`}>
                          <Zap className="h-4 w-4 text-white" />
                        </div>
                        
                        {/* Pulse Effect for Active Plants */}
                        {plant.status === 'online' && (
                          <div className="absolute inset-0 w-8 h-8 rounded-full bg-green-500 animate-ping opacity-30"></div>
                        )}
                      </div>

                      {/* Plant Info Tooltip */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-white rounded-lg shadow-lg p-3 min-w-48 border">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold text-sm">{plant.name}</h4>
                              <Badge variant={plant.status === 'online' ? 'default' : 'destructive'} className="text-xs">
                                {plant.status}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground space-y-1">
                              <div className="flex justify-between">
                                <span>Location:</span>
                                <span>{plant.location}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Capacity:</span>
                                <span>{plant.capacity} kW</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Current Power:</span>
                                <span>{plant.currentPower || 0} kW</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Today's Energy:</span>
                                <span>{plant.dailyEnergy || 0} kWh</span>
                              </div>
                            </div>
                            <Button size="sm" className="w-full text-xs">
                              <Eye className="h-3 w-3 mr-1" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Map Background Grid */}
                  <div className="absolute inset-0 opacity-10">
                    <svg width="100%" height="100%">
                      <defs>
                        <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="gray" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>

                  {/* Center Map Message */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center text-gray-500">
                      <MapPin className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Interactive Map View</p>
                      <p className="text-xs">Click on plant markers for details</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Plant List Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Plant Overview</CardTitle>
              <CardDescription>
                {(plants as any[])?.length || 0} plants monitored
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {(plants as any[])?.map((plant: any) => (
                <div key={plant.id} className="flex items-center justify-between p-2 rounded-lg border hover:bg-gray-50 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      plant.status === 'online' ? 'bg-green-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <p className="font-medium text-sm">{plant.name}</p>
                      <p className="text-xs text-muted-foreground">{plant.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{plant.currentPower || 0} kW</p>
                    <p className="text-xs text-muted-foreground">{plant.capacity} kW</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Map Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                <span className="text-sm">Online Plant</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500"></div>
                <span className="text-sm">Offline Plant</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-500 animate-ping"></div>
                <span className="text-sm">Active Generation</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {(!plants || (plants as any[]).length === 0) && (
        <Card className="p-8 text-center">
          <div className="space-y-4">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
            <div>
              <h3 className="text-lg font-semibold">No Plants to Display</h3>
              <p className="text-muted-foreground">Add solar plants to see them on the map</p>
            </div>
            <Button>Add Plant</Button>
          </div>
        </Card>
      )}
    </div>
  );
}