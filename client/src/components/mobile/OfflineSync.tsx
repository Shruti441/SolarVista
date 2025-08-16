import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Wifi, 
  WifiOff, 
  Download, 
  Upload, 
  CheckCircle, 
  AlertTriangle, 
  Clock 
} from 'lucide-react';

interface SyncItem {
  id: string;
  type: 'report' | 'photo' | 'checklist' | 'work-order';
  description: string;
  timestamp: Date;
  status: 'pending' | 'syncing' | 'synced' | 'failed';
  size?: string;
}

interface OfflineSyncProps {
  isOnline: boolean;
  onToggleOnline: () => void;
}

export function OfflineSync({ isOnline, onToggleOnline }: OfflineSyncProps) {
  const [syncItems, setSyncItems] = useState<SyncItem[]>([
    {
      id: '1',
      type: 'photo',
      description: 'Panel inspection - Block A',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: 'pending',
      size: '2.3 MB'
    },
    {
      id: '2',
      type: 'report',
      description: 'Maintenance completed - Inverter 03',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: 'synced',
      size: '0.5 MB'
    },
    {
      id: '3',
      type: 'checklist',
      description: 'Daily inspection checklist',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      status: 'pending',
      size: '0.1 MB'
    }
  ]);

  const [isSyncing, setIsSyncing] = useState(false);

  const pendingItems = syncItems.filter(item => item.status === 'pending');
  const syncedItems = syncItems.filter(item => item.status === 'synced');

  const handleSync = async () => {
    if (!isOnline) return;
    
    setIsSyncing(true);
    
    // Simulate syncing process
    for (const item of pendingItems) {
      setSyncItems(prev => prev.map(i => 
        i.id === item.id ? { ...i, status: 'syncing' as const } : i
      ));
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSyncItems(prev => prev.map(i => 
        i.id === item.id ? { ...i, status: 'synced' as const } : i
      ));
    }
    
    setIsSyncing(false);
  };

  const getStatusIcon = (status: SyncItem['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'syncing':
        return <Upload className="w-4 h-4 text-blue-500 animate-pulse" />;
      case 'synced':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: SyncItem['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'syncing':
        return 'bg-blue-100 text-blue-800';
      case 'synced':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
    }
  };

  const getTypeIcon = (type: SyncItem['type']) => {
    // You can add more specific icons based on type
    return <Download className="w-3 h-3" />;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-base">
          <span className="flex items-center">
            {isOnline ? (
              <Wifi className="w-4 h-4 mr-2 text-green-500" />
            ) : (
              <WifiOff className="w-4 h-4 mr-2 text-red-500" />
            )}
            Sync Status
          </span>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={onToggleOnline}
            className="text-xs"
          >
            {isOnline ? 'Go Offline' : 'Go Online'}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Sync Summary */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 bg-yellow-50 rounded">
            <p className="text-xs text-gray-600">Pending</p>
            <p className="font-semibold text-yellow-700">{pendingItems.length}</p>
          </div>
          <div className="p-2 bg-green-50 rounded">
            <p className="text-xs text-gray-600">Synced</p>
            <p className="font-semibold text-green-700">{syncedItems.length}</p>
          </div>
          <div className="p-2 bg-gray-50 rounded">
            <p className="text-xs text-gray-600">Total</p>
            <p className="font-semibold text-gray-700">{syncItems.length}</p>
          </div>
        </div>

        {/* Sync Button */}
        {isOnline && pendingItems.length > 0 && (
          <Button 
            className="w-full" 
            onClick={handleSync}
            disabled={isSyncing}
            size="sm"
          >
            {isSyncing ? (
              <>
                <Upload className="w-4 h-4 mr-2 animate-pulse" />
                Syncing... ({pendingItems.findIndex(i => i.status === 'syncing') + 1}/{pendingItems.length})
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Sync {pendingItems.length} Items
              </>
            )}
          </Button>
        )}

        {/* Sync Items List */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">Recent Items</h4>
          {syncItems.slice(0, 5).map((item) => (
            <div key={item.id} className="flex items-center justify-between p-2 border rounded-lg">
              <div className="flex items-center space-x-2 flex-1">
                {getStatusIcon(item.status)}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{item.description}</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span>{item.timestamp.toLocaleTimeString()}</span>
                    {item.size && <span>• {item.size}</span>}
                  </div>
                </div>
              </div>
              <Badge variant="outline" className={`text-xs ${getStatusColor(item.status)}`}>
                {item.status}
              </Badge>
            </div>
          ))}
        </div>

        {/* Offline Mode Info */}
        {!isOnline && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <WifiOff className="w-4 h-4 text-amber-600" />
              <div>
                <p className="text-sm font-medium text-amber-800">Offline Mode</p>
                <p className="text-xs text-amber-700">
                  Data will be synced when connection is restored
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}