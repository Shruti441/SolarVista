import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Overview from '@/components/dashboard/Overview';
import Plants from '@/components/dashboard/Plants';
import Monitoring from '@/components/dashboard/Monitoring';
import Weather from '@/components/dashboard/Weather';
import Alerts from '@/components/dashboard/Alerts';
import Users from '@/components/dashboard/Users';
import Settings from '@/components/dashboard/Settings';
import Reports from '@/components/dashboard/Reports';
import EnergyStorage from '@/components/dashboard/sections/EnergyStorage';
import Maintenance from '@/components/dashboard/sections/Maintenance';
import Financial from '@/components/dashboard/sections/Financial';
import RevenueAnalysis from '@/components/dashboard/sections/RevenueAnalysis';
import CostAnalysis from '@/components/dashboard/sections/CostAnalysis';
import ROIAnalysis from '@/components/dashboard/sections/ROIAnalysis';
import DataLoggers from '@/components/dashboard/sections/DataLoggers';
import Profile from '@/components/dashboard/sections/Profile';
import PlantList from '@/components/dashboard/sections/PlantList';
import LiveMapView from '@/components/dashboard/sections/LiveMapView';
import PerformanceComparison from '@/components/dashboard/sections/PerformanceComparison';
import LiveDashboard from '@/components/dashboard/sections/LiveDashboard';
import InverterStatus from '@/components/dashboard/sections/InverterStatus';
import AdvancedAnalytics from '@/components/dashboard/sections/AdvancedAnalytics';
import PredictiveMaintenance from '@/components/dashboard/sections/PredictiveMaintenance';
import BatteryOverview from '@/components/dashboard/sections/BatteryOverview';
import BatteryOptimization from '@/components/dashboard/sections/BatteryOptimization';
import BatteryHealthMonitoring from '@/components/dashboard/sections/BatteryHealthMonitoring';
import PlantManagement from '@/components/dashboard/sections/PlantManagement';
import CredentialsManagement from '@/components/dashboard/sections/CredentialsManagement';
import CustomerPortal from '@/components/dashboard/sections/CustomerPortal';
import CustomerManagement from '@/components/dashboard/sections/CustomerManagement';
import WeatherForecast from '@/components/dashboard/sections/WeatherForecast';
import AIChatbot from '@/components/dashboard/sections/AIChatbot';

interface DashboardProps {
  user?: any;
  isLoading?: boolean;
}

export default function Dashboard({ user: propsUser, isLoading: propsIsLoading }: DashboardProps = {}) {
  const authHook = useAuth();
  const user = propsUser || authHook.user;
  const isLoading = propsIsLoading !== undefined ? propsIsLoading : authHook.isLoading;
  const [location, navigate] = useLocation();
  
  // Extract section from URL path and redirect to overview if at root
  const currentPath = location || '/dashboard/overview';
  const pathParts = currentPath.split('/');
  const section = pathParts[2] || 'overview';
  const subsection = pathParts[3] || null;
  
  // Redirect to dashboard/overview if at root path
  useEffect(() => {
    if (currentPath === '/' || currentPath === '/dashboard') {
      navigate('/dashboard/overview', { replace: true });
    }
  }, [currentPath, navigate]);
  
  console.log('Dashboard component DEBUG:', { 
    userEmail: user?.email, 
    isLoading, 
    currentPath, 
    hasUser: !!user,
    propsUser: !!propsUser,
    hookUser: !!authHook.user
  });
  
  // Show loading if still loading
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'hsl(var(--solar-bg))' }}>
        <div className="text-center">
          <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>
            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-muted-foreground">Loading Dashboard...</p>
        </div>
      </div>
    );
  }
  
  // This should not happen as routing handles auth, but just in case
  if (!user) {
    return <div style={{ padding: '50px' }}>
      <h2>Authentication Required</h2>
      <p><a href="/login">Please login to continue</a></p>
    </div>;
  }

  const sectionTitles = {
    overview: { title: 'Dashboard Overview', subtitle: 'Real-time solar plant monitoring' },
    plants: { title: 'Solar Plants', subtitle: 'Manage and monitor installations' },
    monitoring: { title: 'Live Monitoring', subtitle: 'Real-time performance data' },
    weather: { title: 'Weather Monitoring', subtitle: 'Environmental data from sensors' },
    alerts: { title: 'Smart Alerts', subtitle: 'System health and performance issues' },
    'energy-storage': { title: 'Energy Storage', subtitle: 'Battery management and optimization' },
    maintenance: { title: 'Maintenance', subtitle: 'Scheduling and service management' },
    financial: { title: 'Financial Analysis', subtitle: 'Revenue tracking and ROI analysis' },
    'data-loggers': { title: 'Data Loggers', subtitle: 'Modbus and communication management' },
    'advanced-analytics': { title: 'Advanced Analytics', subtitle: 'Comprehensive performance insights and forecasting' },
    'predictive-maintenance': { title: 'Predictive Maintenance AI', subtitle: 'Machine learning-powered equipment health monitoring' },
    reports: { title: 'Reports & Analytics', subtitle: 'Generate comprehensive PDF and Excel reports' },
    users: { title: 'User Management', subtitle: 'Manage system users and permissions' },
    'customer-management': { title: 'Customer Management', subtitle: 'Manage customer accounts and plant access' },
    credentials: { title: 'Credentials Management', subtitle: 'Secure access control and password management' },
    'ai-chatbot': { title: 'AI Risk Prediction', subtitle: 'Intelligent risk analysis and recommendations' },
    settings: { title: 'System Settings', subtitle: 'Configure system parameters' },
    profile: { title: 'User Profile', subtitle: 'Manage your account settings' }
  };

  const renderSection = () => {
    // Customer role - restricted access to basic sections only
    if (user?.role !== 'admin') {
      switch (section) {
        case 'overview':
          return <CustomerPortal />; // Enhanced customer portal experience
        case 'plants':
          return <Plants />; // Will show only customer's assigned plants
        case 'monitoring':
          return <Monitoring />; // Basic monitoring for customer's plants only
        case 'alerts':
          return <Alerts />; // Alerts for customer's plants only
        case 'ai-chatbot':
          return <AIChatbot />; // AI chatbot available for customers
        default:
          return <CustomerPortal />; // Redirect any other access to enhanced customer portal
      }
    }

    // Handle nested routes for Super Admin
    if (section === 'plants') {
      switch (subsection) {
        case 'list':
          return <PlantList />;
        case 'map':
          return <LiveMapView />;
        case 'performance':
        case 'comparison':
          return <PerformanceComparison />;
        default:
          return <Plants />;
      }
    }
    
    if (section === 'monitoring') {
      switch (subsection) {
        case 'live':
          return <LiveDashboard />;
        case 'inverters':
          return <InverterStatus />;
        case 'performance':
        case 'analytics':
          return <AdvancedAnalytics />;
        case 'grid':
          return <Monitoring />;
        case 'map-view':
          return <LiveMapView />;
        default:
          return <Monitoring />;
      }
    }

    if (section === 'energy-storage') {
      switch (subsection) {
        case 'overview':
          return <BatteryOverview />;
        case 'optimization':
          return <BatteryOptimization />;
        case 'health':
          return <BatteryHealthMonitoring />;
        default:
          return <EnergyStorage />;
      }
    }

    if (section === 'weather') {
      switch (subsection) {
        case 'current':
          return <Weather />;
        case 'forecast':
          return <WeatherForecast />;
        case 'history':
          return <Weather />;
        case 'correlation':
          return <Weather />;
        default:
          return <Weather />;
      }
    }

    if (section === 'alerts') {
      switch (subsection) {
        case 'active':
          return <Alerts />;
        case 'history':
          return <Alerts />;
        case 'rules':
          return <Alerts />;
        case 'notifications':
          return <Alerts />;
        default:
          return <Alerts />;
      }
    }

    if (section === 'maintenance') {
      switch (subsection) {
        case 'schedule':
          return <Maintenance />;
        case 'history':
          return <Maintenance />;
        case 'predictive':
          return <PredictiveMaintenance />;
        default:
          return <Maintenance />;
      }
    }

    if (section === 'financial') {
      switch (subsection) {
        case 'revenue':
          return <RevenueAnalysis />;
        case 'costs':
          return <CostAnalysis />;
        case 'roi':
          return <ROIAnalysis />;
        default:
          return <Financial />;
      }
    }

    if (section === 'data-loggers') {
      switch (subsection) {
        case 'modbus':
          return <DataLoggers />;
        case 'connectivity':
          return <DataLoggers />;
        case 'testing':
          return <DataLoggers />;
        default:
          return <DataLoggers />;
      }
    }

    if (section === 'plant-management') {
      return <PlantManagement />;
    }

    // Super Admin role - full access to main sections
    switch (section) {
      case 'overview':
        return <Overview />;
      case 'plants':
        return <Plants />;
      case 'monitoring':
        return <Monitoring />;
      case 'weather':
        return <Weather />;
      case 'alerts':
        return <Alerts />;
      case 'energy-storage':
        return <EnergyStorage />;
      case 'maintenance':
        return <Maintenance />;
      case 'financial':
        return <Financial />;
      case 'data-loggers':
        return <DataLoggers />;
      case 'advanced-analytics':
        return <AdvancedAnalytics />;
      case 'predictive-maintenance':
        return <PredictiveMaintenance />;
      case 'reports':
        return <Reports />;
      case 'users':
        return <Users />;
      case 'customer-management':
        return <CustomerManagement />;
      case 'credentials':
        return <CredentialsManagement />;
      case 'ai-chatbot':
        return <AIChatbot />;
      case 'settings':
        return <Settings />;
      case 'profile':
        return <Profile />;
      default:
        return <Overview />;
    }
  };

  const sectionInfo = sectionTitles[section as keyof typeof sectionTitles] || { 
    title: 'Dashboard', 
    subtitle: '' 
  };

  if (!user) {
    return null;
  }

  return (
    <DashboardLayout title={sectionInfo.title} subtitle={sectionInfo.subtitle}>
      {renderSection()}
    </DashboardLayout>
  );
}
