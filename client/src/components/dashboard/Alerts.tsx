import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { 
  AlertTriangle, 
  TriangleAlert, 
  Info, 
  X,
  CheckCircle
} from 'lucide-react';

export default function Alerts() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: alerts, isLoading } = useQuery({
    queryKey: ['/api/alerts'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/alerts', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    refetchInterval: 10000,
  });

  const resolveAlertMutation = useMutation({
    mutationFn: async (alertId: string) => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('POST', `/api/alerts/${alertId}/resolve`, undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/alerts'] });
      toast({
        title: "Alert resolved",
        description: "The alert has been marked as resolved.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to resolve alert",
        variant: "destructive",
      });
    },
  });

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="text-red-600" size={20} />;
      case 'high':
        return <TriangleAlert className="text-orange-600" size={20} />;
      case 'medium':
        return <TriangleAlert className="text-yellow-600" size={20} />;
      case 'info':
        return <Info className="text-blue-600" size={20} />;
      default:
        return <Info className="text-gray-600" size={20} />;
    }
  };

  const getAlertBadge = (type: string) => {
    switch (type) {
      case 'critical':
        return <Badge className="alert-critical">Critical</Badge>;
      case 'high':
        return <Badge className="alert-high">High</Badge>;
      case 'medium':
        return <Badge className="alert-medium">Medium</Badge>;
      case 'info':
        return <Badge className="alert-info">Info</Badge>;
      default:
        return <Badge variant="secondary">{type}</Badge>;
    }
  };

  const getAlertContainerClass = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'high':
        return 'bg-orange-50 border-orange-200';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  // Group alerts by type for summary
  const alertsByType = alerts?.reduce((acc: any, alert: any) => {
    acc[alert.type] = (acc[alert.type] || 0) + 1;
    return acc;
  }, {}) || {};

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Smart Alerts & Events</h2>
          <p className="text-gray-600">Monitor system health and performance issues</p>
        </div>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="h-24 bg-gray-200 rounded-xl"></Card>
            ))}
          </div>
          <Card className="h-96 bg-gray-200 rounded-xl"></Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Smart Alerts & Events</h2>
        <p className="text-gray-600">Monitor system health and performance issues</p>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-600 font-medium">Critical</p>
                <p className="text-2xl font-bold text-red-700">{alertsByType.critical || 0}</p>
              </div>
              <AlertTriangle className="text-red-500 text-2xl" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-600 font-medium">High</p>
                <p className="text-2xl font-bold text-orange-700">{alertsByType.high || 0}</p>
              </div>
              <TriangleAlert className="text-orange-500 text-2xl" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-600 font-medium">Medium</p>
                <p className="text-2xl font-bold text-yellow-700">{alertsByType.medium || 0}</p>
              </div>
              <TriangleAlert className="text-yellow-500 text-2xl" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 font-medium">Info</p>
                <p className="text-2xl font-bold text-blue-700">{alertsByType.info || 0}</p>
              </div>
              <Info className="text-blue-500 text-2xl" size={32} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      <Card className="solar-card">
        <CardHeader>
          <CardTitle>Active Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          {alerts?.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
              <p className="text-gray-500">No active alerts</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {alerts?.filter((alert: any) => alert.status === 'active').map((alert: any) => (
                <div key={alert.id} className="py-6 flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getAlertContainerClass(alert.type)}`}>
                      {getAlertIcon(alert.type)}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900">{alert.title}</h4>
                      {getAlertBadge(alert.type)}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <span>{new Date(alert.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => resolveAlertMutation.mutate(alert.id)}
                      disabled={resolveAlertMutation.isPending}
                    >
                      Resolve
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => resolveAlertMutation.mutate(alert.id)}
                    >
                      <X size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Event History */}
      <Card className="solar-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Event History</CardTitle>
            <select className="px-3 py-1 text-sm border border-gray-300 rounded-lg">
              <option>Last 24 hours</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-gray-200">
            {/* Show both active and resolved alerts in history */}
            {alerts?.slice(0, 5).map((alert: any) => (
              <div key={alert.id} className="py-6 flex items-center space-x-4">
                <div className={`w-2 h-2 rounded-full ${
                  alert.status === 'resolved' ? 'bg-green-500' : 
                  alert.type === 'critical' ? 'bg-red-500' : 
                  alert.type === 'high' ? 'bg-orange-500' : 
                  alert.type === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                }`} />
                <div className="flex-grow">
                  <p className="font-medium text-gray-900">{alert.title}</p>
                  <p className="text-sm text-gray-600">{alert.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(alert.createdAt).toLocaleString()}
                    {alert.status === 'resolved' && alert.resolvedAt && 
                      ` - Resolved ${new Date(alert.resolvedAt).toLocaleString()}`
                    }
                  </p>
                </div>
              </div>
            ))}

            {alerts?.length === 0 && (
              <div className="py-6 text-center text-gray-500">
                No alert history available
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
