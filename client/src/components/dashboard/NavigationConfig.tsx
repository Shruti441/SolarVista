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
  Smartphone as PWA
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
    id: 'ai-automation',
    label: 'AI Automation',
    path: '/dashboard/ai-automation',
    icon: Bot,
    requiredRole: 'super_admin',
    children: [
      { id: 'digital-twin', label: 'Digital Twin', path: '/dashboard/ai-automation/digital-twin', icon: Cpu, requiredRole: 'super_admin' },
      { id: 'autonomous-ops', label: 'Autonomous Operations', path: '/dashboard/ai-automation/autonomous', icon: Activity, requiredRole: 'super_admin' },
      { id: 'computer-vision', label: 'Computer Vision', path: '/dashboard/ai-automation/vision', icon: Eye, requiredRole: 'super_admin' },
      { id: 'voice-assistant', label: 'Voice AI Assistant', path: '/dashboard/ai-automation/voice', icon: Mic, requiredRole: 'both' },
      { id: 'grid-integration', label: 'Grid Integration', path: '/dashboard/ai-automation/grid', icon: Zap, requiredRole: 'super_admin' }
    ]
  },
  {
    id: 'carbon-intelligence',
    label: 'Carbon Intelligence',
    path: '/dashboard/carbon-intelligence',
    icon: Leaf,
    requiredRole: 'both',
    children: [
      { id: 'carbon-credits', label: 'Carbon Credits', path: '/dashboard/carbon-intelligence/credits', icon: Coins, requiredRole: 'both' },
      { id: 'esg-reporting', label: 'ESG Reporting', path: '/dashboard/carbon-intelligence/esg', icon: FileCheck, requiredRole: 'both' },
      { id: 'compliance-ai', label: 'Compliance AI', path: '/dashboard/carbon-intelligence/compliance', icon: Shield, requiredRole: 'super_admin' },
      { id: 'green-finance', label: 'Green Finance', path: '/dashboard/carbon-intelligence/finance', icon: PiggyBank, requiredRole: 'both' }
    ]
  },
  {
    id: 'marketplace',
    label: 'Solar Marketplace',
    path: '/dashboard/marketplace',
    icon: Store,
    requiredRole: 'both',
    children: [
      { id: 'app-marketplace', label: 'App Marketplace', path: '/dashboard/marketplace/apps', icon: Store, requiredRole: 'both' },
      { id: 'equipment-procurement', label: 'Equipment Procurement', path: '/dashboard/marketplace/equipment', icon: ShoppingCart, requiredRole: 'both' },
      { id: 'service-network', label: 'Service Network', path: '/dashboard/marketplace/services', icon: Users2, requiredRole: 'both' },
      { id: 'energy-trading', label: 'Energy Trading', path: '/dashboard/marketplace/trading', icon: ArrowRightLeft, requiredRole: 'both' }
    ]
  },
  {
    id: 'financial-intelligence',
    label: 'Financial Intelligence',
    path: '/dashboard/financial-intelligence',
    icon: TrendingUpDown,
    requiredRole: 'super_admin',
    children: [
      { id: 'dynamic-pricing', label: 'Dynamic Pricing', path: '/dashboard/financial-intelligence/pricing', icon: TrendingUp, requiredRole: 'super_admin' },
      { id: 'insurance-integration', label: 'Insurance Hub', path: '/dashboard/financial-intelligence/insurance', icon: Shield, requiredRole: 'both' },
      { id: 'investment-analytics', label: 'Investment Analytics', path: '/dashboard/financial-intelligence/investments', icon: BarChart3, requiredRole: 'both' },
      { id: 'crypto-integration', label: 'Crypto Integration', path: '/dashboard/financial-intelligence/crypto', icon: Bitcoin, requiredRole: 'super_admin' }
    ]
  },
  {
    id: 'technology-stack',
    label: 'Technology Stack',
    path: '/dashboard/technology',
    icon: Cpu,
    requiredRole: 'super_admin',
    children: [
      { id: 'edge-computing', label: 'Edge Computing', path: '/dashboard/technology/edge', icon: Router, requiredRole: 'super_admin' },
      { id: 'iot-integration', label: '5G/IoT Integration', path: '/dashboard/technology/iot', icon: Satellite, requiredRole: 'super_admin' },
      { id: 'ar-features', label: 'Augmented Reality', path: '/dashboard/technology/ar', icon: Eye, requiredRole: 'both' },
      { id: 'quantum-ready', label: 'Quantum Computing', path: '/dashboard/technology/quantum', icon: Cpu, requiredRole: 'super_admin' },
      { id: 'security-suite', label: 'Security Suite', path: '/dashboard/technology/security', icon: Lock, requiredRole: 'super_admin' }
    ]
  },
  {
    id: 'global-scaling',
    label: 'Global Operations',
    path: '/dashboard/global',
    icon: Globe,
    requiredRole: 'super_admin',
    children: [
      { id: 'multi-language', label: 'Multi-language AI', path: '/dashboard/global/languages', icon: Languages, requiredRole: 'super_admin' },
      { id: 'regional-apis', label: 'Regional APIs', path: '/dashboard/global/apis', icon: Satellite, requiredRole: 'super_admin' },
      { id: 'currency-support', label: 'Currency Support', path: '/dashboard/global/currency', icon: Coins, requiredRole: 'super_admin' },
      { id: 'satellite-integration', label: 'Satellite Monitoring', path: '/dashboard/global/satellite', icon: Satellite, requiredRole: 'super_admin' },
      { id: 'timezone-intelligence', label: 'Timezone Intelligence', path: '/dashboard/global/timezone', icon: Clock, requiredRole: 'super_admin' }
    ]
  },
  {
    id: 'customer-experience',
    label: 'Customer Experience',
    path: '/dashboard/customer-experience',
    icon: Sparkles,
    requiredRole: 'both',
    children: [
      { id: 'personalized-dashboards', label: 'Personalized Dashboards', path: '/dashboard/customer-experience/personalized', icon: LayoutDashboard, requiredRole: 'both' },
      { id: 'gamification', label: 'Gamification', path: '/dashboard/customer-experience/gamification', icon: Trophy, requiredRole: 'both' },
      { id: 'social-features', label: 'Social Community', path: '/dashboard/customer-experience/social', icon: MessageCircle, requiredRole: 'both' },
      { id: 'video-analytics', label: 'Video Support', path: '/dashboard/customer-experience/video', icon: Video, requiredRole: 'both' },
      { id: 'pwa-features', label: 'Progressive Web App', path: '/dashboard/customer-experience/pwa', icon: PWA, requiredRole: 'both' }
    ]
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