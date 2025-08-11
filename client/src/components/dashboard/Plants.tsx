import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { useAuth } from '@/hooks/useAuth';
import PlantDetail from './PlantDetail';
import { 
  Settings, 
  Zap, 
  TrendingUp, 
  Leaf, 
  MapPin, 
  Calendar,
  Activity,
  BarChart3,
  Eye,
  ArrowUpRight
} from 'lucide-react';

export default function Plants() {
  const { user } = useAuth();
  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);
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

  // Enhanced customer experience
  const isCustomer = user?.role !== 'admin';

  // Show plant detail if selected
  if (selectedPlantId) {
    return (
      <PlantDetail 
        plantId={selectedPlantId} 
        onBack={() => setSelectedPlantId(null)} 
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
          {isCustomer ? 'My Solar Plants' : 'Solar Plants'}
        </h2>
        <p className="text-gray-600 text-lg">
          {isCustomer ? 'Monitor your solar installations and track performance' : 'Manage and monitor all connected solar installations'}
        </p>
      </div>

      {/* Customer Quick Stats */}
      {isCustomer && plants?.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-green-800">
                {plants.reduce((sum: number, plant: any) => sum + parseFloat(plant.capacity || 0), 0).toFixed(0)} kW
              </p>
              <p className="text-sm text-green-600">Total Capacity</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-blue-800">
                {plants.reduce((sum: number, plant: any) => sum + parseFloat(plant.latestData?.currentPower || 0), 0).toFixed(1)} kW
              </p>
              <p className="text-sm text-blue-600">Live Output</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-yellow-800">
                {plants.filter((plant: any) => plant.status === 'online').length}/{plants.length}
              </p>
              <p className="text-sm text-yellow-600">Plants Online</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-purple-800">
                {plants.reduce((sum: number, plant: any) => sum + parseFloat(plant.latestData?.dailyEnergy || 0), 0).toFixed(0)} kWh
              </p>
              <p className="text-sm text-purple-600">Today's Total</p>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {plants?.map((plant: any) => (
          <Card key={plant.id} className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-blue-200 relative overflow-hidden bg-gradient-to-br from-white to-blue-50/30">
            <div className="relative">
              <img 
                src={plant.imageUrl || 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300'}
                alt={plant.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 right-4">
                {plant.status === 'online' ? (
                  <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
                ) : plant.status === 'maintenance' ? (
                  <div className="w-4 h-4 bg-yellow-500 rounded-full animate-pulse shadow-lg"></div>
                ) : (
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
                )}
              </div>
              <div className="absolute top-4 left-4">
                {getStatusBadge(plant.status)}
              </div>
            </div>

            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                  {plant.name}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{plant.location}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>Installed: {new Date(plant.installationDate).getFullYear()}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-xl">
                  <div className="flex items-center space-x-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <p className="text-xs font-semibold text-green-600">Capacity</p>
                  </div>
                  <p className="text-lg font-bold text-green-800">{parseFloat(plant.capacity).toFixed(0)} kW</p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-xl">
                  <div className="flex items-center space-x-2 mb-1">
                    <Zap className="w-4 h-4 text-blue-600" />
                    <p className="text-xs font-semibold text-blue-600">Live Output</p>
                  </div>
                  <p className="text-lg font-bold text-blue-800">
                    {plant.latestData?.currentPower ? `${parseFloat(plant.latestData.currentPower).toFixed(1)} kW` : 'N/A'}
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-3 rounded-xl">
                  <div className="flex items-center space-x-2 mb-1">
                    <BarChart3 className="w-4 h-4 text-yellow-600" />
                    <p className="text-xs font-semibold text-yellow-600">Today's Energy</p>
                  </div>
                  <p className="text-lg font-bold text-yellow-800">
                    {plant.latestData?.dailyEnergy ? `${parseFloat(plant.latestData.dailyEnergy).toFixed(0)} kWh` : 'N/A'}
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-3 rounded-xl">
                  <div className="flex items-center space-x-2 mb-1">
                    <Activity className="w-4 h-4 text-purple-600" />
                    <p className="text-xs font-semibold text-purple-600">Efficiency</p>
                  </div>
                  <p className="text-lg font-bold text-purple-800">
                    {plant.latestData?.performanceRatio ? `${parseFloat(plant.latestData.performanceRatio).toFixed(1)}%` : `${parseFloat(plant.efficiency).toFixed(1)}%`}
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button 
                  onClick={() => setSelectedPlantId(plant.id)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                {!isCustomer && (
                  <Button variant="outline" size="icon" className="hover:bg-gray-100">
                    <Settings className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Customer Help Section */}
      {isCustomer && (
        <Card className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
          <CardContent className="p-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Need Help Understanding Your Solar Performance?</h3>
              <p className="text-blue-700 mb-6">
                Our team is here to help you get the most out of your solar investment. 
                Contact us for personalized insights and optimization recommendations.
              </p>
              <div className="flex justify-center space-x-4">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Contact Support
                </Button>
                <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                  View Help Guide
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
