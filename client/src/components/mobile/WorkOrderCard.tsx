import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock, AlertTriangle } from 'lucide-react';

interface WorkOrder {
  id: string;
  plant: string;
  type: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  status: string;
  assignedTime?: string;
  estimatedDuration?: string;
  location?: { lat: number; lng: number };
}

interface WorkOrderCardProps {
  workOrder: WorkOrder;
  onNavigate?: (workOrder: WorkOrder) => void;
  onStart?: (workOrder: WorkOrder) => void;
}

export function WorkOrderCard({ workOrder, onNavigate, onStart }: WorkOrderCardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'border-red-500 text-red-700 bg-red-50';
      case 'high': return 'border-orange-500 text-orange-700 bg-orange-50';
      case 'medium': return 'border-yellow-500 text-yellow-700 bg-yellow-50';
      case 'low': return 'border-blue-500 text-blue-700 bg-blue-50';
      default: return 'border-gray-500 text-gray-700 bg-gray-50';
    }
  };

  return (
    <Card className={`border-l-4 ${workOrder.priority === 'urgent' ? 'border-l-red-500' : 
                                   workOrder.priority === 'high' ? 'border-l-orange-500' : 
                                   workOrder.priority === 'medium' ? 'border-l-yellow-500' : 
                                   'border-l-blue-500'}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-base">{workOrder.id}</h3>
            {workOrder.priority === 'urgent' && (
              <AlertTriangle className="w-4 h-4 text-red-500" />
            )}
          </div>
          <Badge className={getPriorityColor(workOrder.priority)}>
            {workOrder.priority}
          </Badge>
        </div>
        
        <div className="space-y-2 mb-3">
          <p className="text-sm font-medium text-gray-900">{workOrder.plant}</p>
          <p className="text-sm text-gray-600">{workOrder.type}</p>
          
          {workOrder.assignedTime && (
            <div className="flex items-center text-xs text-gray-500">
              <Clock className="w-3 h-3 mr-1" />
              Assigned: {workOrder.assignedTime}
            </div>
          )}
          
          {workOrder.estimatedDuration && (
            <div className="text-xs text-gray-500">
              Est. Duration: {workOrder.estimatedDuration}
            </div>
          )}
        </div>

        <div className="flex space-x-2">
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1 text-xs h-8"
            onClick={() => onNavigate?.(workOrder)}
          >
            <MapPin className="w-3 h-3 mr-1" />
            Navigate
          </Button>
          <Button 
            size="sm" 
            className="flex-1 text-xs h-8"
            onClick={() => onStart?.(workOrder)}
          >
            {workOrder.status === 'in-progress' ? 'Continue' : 'Start'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}