import { 
  Home, 
  Factory, 
  Activity, 
  CloudSun, 
  AlertTriangle, 
  FileText, 
  Users, 
  Settings,
  Zap,
  Battery,
  Wrench,
  DollarSign,
  BarChart3,
  Shield,
  Database,
  Wifi,
  User
} from 'lucide-react';

export interface NavigationItem {
  id: string;
  label: string;
  icon?: any;
  path: string;
  roles: string[]; // 'super_admin', 'customer', or both
  children?: NavigationItem[];
}

export const navigationConfig: NavigationItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: Home,
    path: '/dashboard',
    roles: ['super_admin', 'customer']
  },
  {
    id: 'plants',
    label: 'Solar Plants',
    icon: Factory,
    path: '/plants',
    roles: ['super_admin', 'customer'],
    children: [
      {
        id: 'plants-list',
        label: 'All Plants',
        path: '/plants',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'plants-map',
        label: 'Plant Map View',
        path: '/plants/map',
        roles: ['super_admin']
      },
      {
        id: 'plants-comparison',
        label: 'Performance Comparison',
        path: '/plants/comparison',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'monitoring',
    label: 'Real-time Monitoring',
    icon: Activity,
    path: '/monitoring',
    roles: ['super_admin', 'customer'],
    children: [
      {
        id: 'monitoring-realtime',
        label: 'Live Dashboard',
        path: '/monitoring',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'monitoring-inverters',
        label: 'Inverter Status',
        path: '/monitoring/inverters',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'monitoring-performance',
        label: 'Performance Analytics',
        path: '/monitoring/performance',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'monitoring-grid',
        label: 'Grid Connection',
        path: '/monitoring/grid',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'weather',
    label: 'Weather & Environment',
    icon: CloudSun,
    path: '/weather',
    roles: ['super_admin', 'customer'],
    children: [
      {
        id: 'weather-current',
        label: 'Current Conditions',
        path: '/weather',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'weather-forecast',
        label: 'Solar Forecast',
        path: '/weather/forecast',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'weather-historical',
        label: 'Historical Data',
        path: '/weather/historical',
        roles: ['super_admin']
      },
      {
        id: 'weather-correlation',
        label: 'Weather-Performance Analysis',
        path: '/weather/correlation',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'alerts',
    label: 'Alerts & Notifications',
    icon: AlertTriangle,
    path: '/alerts',
    roles: ['super_admin', 'customer'],
    children: [
      {
        id: 'alerts-active',
        label: 'Active Alerts',
        path: '/alerts',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'alerts-history',
        label: 'Alert History',
        path: '/alerts/history',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'alerts-rules',
        label: 'Alert Rules',
        path: '/alerts/rules',
        roles: ['super_admin']
      },
      {
        id: 'alerts-notifications',
        label: 'Notification Settings',
        path: '/alerts/notifications',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'energy-storage',
    label: 'Energy Storage',
    icon: Battery,
    path: '/storage',
    roles: ['super_admin', 'customer'],
    children: [
      {
        id: 'storage-overview',
        label: 'Battery Overview',
        path: '/storage',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'storage-optimization',
        label: 'Storage Optimization',
        path: '/storage/optimization',
        roles: ['super_admin']
      },
      {
        id: 'storage-maintenance',
        label: 'Battery Health',
        path: '/storage/health',
        roles: ['super_admin', 'customer']
      }
    ]
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    icon: Wrench,
    path: '/maintenance',
    roles: ['super_admin', 'customer'],
    children: [
      {
        id: 'maintenance-schedule',
        label: 'Maintenance Schedule',
        path: '/maintenance',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'maintenance-history',
        label: 'Service History',
        path: '/maintenance/history',
        roles: ['super_admin', 'customer']
      },
      {
        id: 'maintenance-predictive',
        label: 'Predictive Maintenance',
        path: '/maintenance/predictive',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'financial',
    label: 'Financial Analysis',
    icon: DollarSign,
    path: '/financial',
    roles: ['super_admin'],
    children: [
      {
        id: 'financial-overview',
        label: 'Financial Overview',
        path: '/financial',
        roles: ['super_admin']
      },
      {
        id: 'financial-revenue',
        label: 'Revenue Analysis',
        path: '/financial/revenue',
        roles: ['super_admin']
      },
      {
        id: 'financial-costs',
        label: 'Cost Analysis',
        path: '/financial/costs',
        roles: ['super_admin']
      },
      {
        id: 'financial-roi',
        label: 'ROI & Performance',
        path: '/financial/roi',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'reports',
    label: 'Reports & Analytics',
    icon: FileText,
    path: '/reports',
    roles: ['super_admin'], // Only super admin can access reports
    children: [
      {
        id: 'reports-performance',
        label: 'Performance Reports',
        path: '/reports',
        roles: ['super_admin']
      },
      {
        id: 'reports-financial',
        label: 'Financial Reports',
        path: '/reports/financial',
        roles: ['super_admin']
      },
      {
        id: 'reports-environmental',
        label: 'Environmental Impact',
        path: '/reports/environmental',
        roles: ['super_admin']
      },
      {
        id: 'reports-custom',
        label: 'Custom Reports',
        path: '/reports/custom',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'data-loggers',
    label: 'Data Loggers',
    icon: Database,
    path: '/data-loggers',
    roles: ['super_admin'],
    children: [
      {
        id: 'loggers-modbus',
        label: 'Modbus Configuration',
        path: '/data-loggers/modbus',
        roles: ['super_admin']
      },
      {
        id: 'loggers-connectivity',
        label: 'Connectivity Status',
        path: '/data-loggers/connectivity',
        roles: ['super_admin']
      },
      {
        id: 'loggers-testing',
        label: 'Testing Tools',
        path: '/data-loggers/testing',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'users',
    label: 'User Management',
    icon: Users,
    path: '/users',
    roles: ['super_admin'] // Only super admin can manage users
  },
  {
    id: 'system',
    label: 'System Configuration',
    icon: Settings,
    path: '/settings',
    roles: ['super_admin'], // Only super admin can access system settings
    children: [
      {
        id: 'settings-general',
        label: 'General Settings',
        path: '/settings',
        roles: ['super_admin']
      },
      {
        id: 'settings-alerts',
        label: 'Alert Configuration',
        path: '/settings/alerts',
        roles: ['super_admin']
      },
      {
        id: 'settings-weather',
        label: 'Weather API Settings',
        path: '/settings/weather',
        roles: ['super_admin']
      },
      {
        id: 'settings-backup',
        label: 'Backup & Recovery',
        path: '/settings/backup',
        roles: ['super_admin']
      }
    ]
  },
  {
    id: 'profile',
    label: 'My Profile',
    icon: User,
    path: '/profile',
    roles: ['super_admin', 'customer'] // Both roles can access their profile
  }
];

// Helper function to filter navigation based on user role
export function getNavigationForRole(userRole: string): NavigationItem[] {
  return navigationConfig.filter(item => item.roles.includes(userRole));
}

// Helper function to check if user has access to a specific path
export function hasAccessToPath(userRole: string, path: string): boolean {
  const checkItem = (item: NavigationItem): boolean => {
    if (item.path === path && item.roles.includes(userRole)) {
      return true;
    }
    if (item.children) {
      return item.children.some(checkItem);
    }
    return false;
  };
  
  return navigationConfig.some(checkItem);
}