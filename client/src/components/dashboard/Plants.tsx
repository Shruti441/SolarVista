import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { Settings } from 'lucide-react';

export default function Plants() {
  const { data: plants, isLoading } = useQuery({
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return <Badge className="status-online">Online</Badge>;
      case 'offline':
        return <Badge className="status-offline">Offline</Badge>;
      case 'maintenance':
        return <Badge className="status-maintenance">Maintenance</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Solar Plants</h2>
          <p className="text-gray-600">Manage and monitor all connected solar installations</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="w-full h-48 bg-gray-200 rounded-t-xl"></div>
              <CardContent className="p-6">
                <div className="h-32 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold gradient-text-blue mb-2">Solar Plants</h2>
        <p className="text-blue-600/80">Manage and monitor all connected solar installations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {plants?.map((plant: any) => (
          <Card key={plant.id} className="gradient-card-blue relative overflow-hidden">
            <img 
              src={plant.imageUrl || 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300'}
              alt={plant.name}
              className="w-full h-48 object-cover"
            />
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-blue-900">{plant.name}</h3>
                {getStatusBadge(plant.status)}
              </div>
              <div className="absolute top-4 right-4">
                <div className="status-pulse-blue"></div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-blue-600">Capacity</p>
                  <p className="font-bold text-blue-900">{parseFloat(plant.capacity).toFixed(0)} kW</p>
                </div>
                <div>
                  <p className="text-sm text-blue-600">Current Output</p>
                  <p className="font-bold text-blue-900">
                    {plant.latestData?.currentPower ? `${parseFloat(plant.latestData.currentPower).toFixed(1)} kW` : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-blue-600">Today's Generation</p>
                  <p className="font-bold text-blue-900">
                    {plant.latestData?.dailyEnergy ? `${parseFloat(plant.latestData.dailyEnergy).toFixed(0)} kWh` : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-blue-600">Efficiency</p>
                  <p className="font-bold text-blue-900">
                    {plant.latestData?.performanceRatio ? `${parseFloat(plant.latestData.performanceRatio).toFixed(1)}%` : `${parseFloat(plant.efficiency).toFixed(1)}%`}
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button className="flex-1 hover:bg-blue-700" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>
                  View Details
                </Button>
                <Button variant="outline" size="icon">
                  <Settings size={16} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
