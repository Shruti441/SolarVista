import { 
  LayoutDashboard, 
  Building2, 
  Activity, 
  Cloud, 
  AlertTriangle,
  FileText,
  Users,
  Settings,
  Battery,
  Wrench,
  DollarSign,
  Database,
  BarChart3,
  Gauge,
  Zap,
  CloudSun,
  Bell,
  Calendar,
  TrendingUp,
  Shield,
  HardDrive,
  Brain,
  Smartphone,
  UserCog,
  Bot,
  Mic,
  Eye,
  Cpu,
  Leaf,
  Recycle,
  FileCheck,
  Coins,
  Store,
  ShoppingCart,
  Users2,
  ArrowRightLeft,
  TrendingUpDown,
  CreditCard,
  PiggyBank,
  Bitcoin,
  Router,
  Satellite,
  Lock,
  Globe,
  Languages,
  Clock,
  Sparkles,
  Trophy,
  MessageCircle,
  Video,
  Smartphone as PWA,
  PenTool,
  Ruler,
  Calculator
} from 'lucide-react';

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: any;
  children?: NavigationItem[];
  requiredRole?: 'super_admin' | 'customer' | 'both';
}

export const navigationConfig: NavigationItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    path: '/dashboard/overview',
    icon: LayoutDashboard,
    requiredRole: 'both'
  },
  {
    id: 'plants',
    label: 'Plants',
    path: '/dashboard/plants',
    icon: Building2,
    requiredRole: 'both',
    children: [
      { id: 'plants-list', label: 'Plant List', path: '/dashboard/plants/list', icon: Building2, requiredRole: 'both' },
      { id: 'plants-map', label: 'Map View', path: '/dashboard/plants/map', icon: Building2, requiredRole: 'both' },
      { id: 'plants-comparison', label: 'Performance Comparison', path: '/dashboard/plants/comparison', icon: BarChart3, requiredRole: 'both' }
    ]
  },
  {
    id: 'monitoring',
    label: 'Real-time Monitoring',
    path: '/dashboard/monitoring',
    icon: Activity,
    requiredRole: 'both',
    children: [
      { id: 'monitoring-live', label: 'Live Dashboard', path: '/dashboard/monitoring/live', icon: Gauge, requiredRole: 'both' },
      { id: 'monitoring-inverters', label: 'Inverter Status', path: '/dashboard/monitoring/inverters', icon: Zap, requiredRole: 'both' },
      { id: 'monitoring-performance', label: 'Performance Analytics', path: '/dashboard/monitoring/performance', icon: TrendingUp, requiredRole: 'both' },
      { id: 'monitoring-health', label: 'Health Sunburst', path: '/dashboard/monitoring/health-sunburst', icon: Activity, requiredRole: 'both' },
      { id: 'monitoring-grid', label: 'Grid Connection', path: '/dashboard/monitoring/grid', icon: Activity, requiredRole: 'both' }
    ]
  },
  {
    id: 'weather',
    label: 'Weather & Environment',
    path: '/dashboard/weather',
    icon: Cloud,
    requiredRole: 'both',
    children: [
      { id: 'weather-current', label: 'Current Conditions', path: '/dashboard/weather/current', icon: CloudSun, requiredRole: 'both' },
      { id: 'weather-forecast', label: 'Solar Forecast', path: '/dashboard/weather/forecast', icon: Cloud, requiredRole: 'both' },
      { id: 'weather-history', label: 'Historical Data', path: '/dashboard/weather/history', icon: BarChart3, requiredRole: 'both' },
      { id: 'weather-correlation', label: 'Weather-Performance', path: '/dashboard/weather/correlation', icon: TrendingUp, requiredRole: 'both' }
    ]
  },
  {
    id: 'alerts',
    label: 'Alerts & Notifications',
    path: '/dashboard/alerts',
    icon: AlertTriangle,
    requiredRole: 'both',
    children: [
      { id: 'alerts-active', label: 'Active Alerts', path: '/dashboard/alerts/active', icon: Bell, requiredRole: 'both' },
      { id: 'alerts-history', label: 'Alert History', path: '/dashboard/alerts/history', icon: Calendar, requiredRole: 'both' },
      { id: 'alerts-rules', label: 'Alert Rules', path: '/dashboard/alerts/rules', icon: Settings, requiredRole: 'super_admin' },
      { id: 'alerts-notifications', label: 'Notification Settings', path: '/dashboard/alerts/notifications', icon: Bell, requiredRole: 'both' }
    ]
  },
  {
    id: 'energy-storage',
    label: 'Energy Storage',
    path: '/dashboard/energy-storage',
    icon: Battery,
    requiredRole: 'both',
    children: [
      { id: 'storage-overview', label: 'Battery Overview', path: '/dashboard/energy-storage/overview', icon: Battery, requiredRole: 'both' },
      { id: 'storage-optimization', label: 'Optimization', path: '/dashboard/energy-storage/optimization', icon: TrendingUp, requiredRole: 'both' },
      { id: 'storage-health', label: 'Health Monitoring', path: '/dashboard/energy-storage/health', icon: Shield, requiredRole: 'both' }
    ]
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    path: '/dashboard/maintenance',
    icon: Wrench,
    requiredRole: 'both',
    children: [
      { id: 'maintenance-schedule', label: 'Maintenance Schedule', path: '/dashboard/maintenance/schedule', icon: Calendar, requiredRole: 'both' },
      { id: 'maintenance-history', label: 'Service History', path: '/dashboard/maintenance/history', icon: FileText, requiredRole: 'both' },
      { id: 'maintenance-predictive', label: 'Predictive Maintenance', path: '/dashboard/maintenance/predictive', icon: TrendingUp, requiredRole: 'super_admin' }
    ]
  },
  {
    id: 'plant-management',
    label: 'Plant Management',
    path: '/dashboard/plant-management',
    icon: Settings,
    requiredRole: 'super_admin'
  },
  {
    id: 'financial',
    label: 'Financial Analysis',
    path: '/dashboard/financial',
    icon: DollarSign,
    requiredRole: 'super_admin',
    children: [
      { id: 'financial-revenue', label: 'Revenue Analysis', path: '/dashboard/financial/revenue', icon: DollarSign, requiredRole: 'super_admin' },
      { id: 'financial-costs', label: 'Cost Tracking', path: '/dashboard/financial/costs', icon: DollarSign, requiredRole: 'super_admin' },
      { id: 'financial-roi', label: 'ROI Performance', path: '/dashboard/financial/roi', icon: TrendingUp, requiredRole: 'super_admin' }
    ]
  },
  {
    id: 'data-loggers',
    label: 'Data Loggers',
    path: '/dashboard/data-loggers',
    icon: Database,
    requiredRole: 'super_admin',
    children: [
      { id: 'loggers-modbus', label: 'Modbus Configuration', path: '/dashboard/data-loggers/modbus', icon: Settings, requiredRole: 'super_admin' },
      { id: 'loggers-connectivity', label: 'Connectivity Status', path: '/dashboard/data-loggers/connectivity', icon: Activity, requiredRole: 'super_admin' },
      { id: 'loggers-testing', label: 'Testing Tools', path: '/dashboard/data-loggers/testing', icon: HardDrive, requiredRole: 'super_admin' }
    ]
  },
  {
    id: 'predictive-maintenance',
    label: 'Predictive Maintenance AI',
    path: '/dashboard/predictive-maintenance',
    icon: Brain,
    requiredRole: 'super_admin'
  },
  {
    id: 'ai-chatbot',
    label: 'AI Risk Prediction',
    path: '/dashboard/ai-chatbot',
    icon: Brain,
    requiredRole: 'both'
  },
  {
    id: 'reports',
    label: 'Reports',
    path: '/dashboard/reports',
    icon: FileText,
    requiredRole: 'super_admin'
  },
  {
    id: 'users',
    label: 'Users',
    path: '/dashboard/users',
    icon: Users,
    requiredRole: 'super_admin'
  },
  {
    id: 'customer-management',
    label: 'Customer Management',
    path: '/dashboard/customer-management',
    icon: Users,
    requiredRole: 'super_admin'
  },
  {
    id: 'credentials',
    label: 'Credentials Management',
    path: '/dashboard/credentials',
    icon: Shield,
    requiredRole: 'super_admin'
  },
  {
    id: 'solar-design',
    label: 'Solar Design Studio',
    path: '/dashboard/solar-design',
    icon: PenTool,
    requiredRole: 'super_admin',
    children: [
      { id: 'design-new', label: 'New Design', path: '/dashboard/solar-design/new', icon: PenTool, requiredRole: 'super_admin' },
      { id: 'design-projects', label: 'Design Projects', path: '/dashboard/solar-design/projects', icon: FileText, requiredRole: 'super_admin' },
      { id: 'design-templates', label: 'Design Templates', path: '/dashboard/solar-design/templates', icon: Sparkles, requiredRole: 'super_admin' },
      { id: 'design-proposals', label: 'Client Proposals', path: '/dashboard/solar-design/proposals', icon: FileCheck, requiredRole: 'super_admin' }
    ]
  },
  {
    id: 'ai-automation',
    label: 'AI Automation',
    path: '/dashboard/ai-automation',
    icon: Bot,
    requiredRole: 'super_admin'
  },
  {
    id: 'carbon-intelligence',
    label: 'Carbon Intelligence',
    path: '/dashboard/carbon-intelligence',
    icon: Leaf,
    requiredRole: 'both'
  },
  {
    id: 'financial-intelligence',
    label: 'Financial Intelligence',
    path: '/dashboard/financial-intelligence',
    icon: TrendingUpDown,
    requiredRole: 'super_admin'
  },
  {
    id: 'technology-stack',
    label: 'Technology Stack',
    path: '/dashboard/technology',
    icon: Cpu,
    requiredRole: 'super_admin'
  },
  {
    id: 'global-scaling',
    label: 'Global Operations',
    path: '/dashboard/global',
    icon: Globe,
    requiredRole: 'super_admin'
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/dashboard/settings',
    icon: Settings,
    requiredRole: 'super_admin'
  },
  {
    id: 'mobile-app',
    label: 'Field Technician App',
    path: '/mobile',
    icon: Smartphone,
    requiredRole: 'both'
  }
];

export function getNavigationForRole(role: 'super_admin' | 'customer'): NavigationItem[] {
  return navigationConfig.filter(item => 
    item.requiredRole === 'both' || item.requiredRole === role
  ).map(item => ({
    ...item,
    children: item.children?.filter(child => 
      child.requiredRole === 'both' || child.requiredRole === role
    )
  }));
}