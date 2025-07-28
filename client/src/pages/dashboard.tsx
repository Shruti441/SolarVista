import { useState, useEffect } from 'react';
import * as React from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import { useWebSocket } from '@/hooks/useWebSocket';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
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
import DataLoggers from '@/components/dashboard/sections/DataLoggers';

export default function Dashboard() {
  const { user } = useAuth();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isConnected } = useWebSocket('/ws');

  // Extract section from URL path and redirect to overview if at root
  const currentPath = location || '/';
  const pathParts = currentPath.split('/');
  const section = pathParts[2] || 'overview';
  const subsection = pathParts[3] || null;

  // Redirect to dashboard/overview if at root path
  React.useEffect(() => {
    if (currentPath === '/' || currentPath === '/dashboard') {
      window.location.replace('/dashboard/overview');
    }
  }, [currentPath]);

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
    reports: { title: 'Reports & Analytics', subtitle: 'Generate comprehensive PDF and Excel reports' },
    users: { title: 'User Management', subtitle: 'Manage system users and permissions' },
    settings: { title: 'System Settings', subtitle: 'Configure system parameters' }
  };

  const renderSection = () => {
    // Admin-only sections check
    const isAdminSection = ['reports', 'users', 'settings', 'financial', 'data-loggers'].includes(section);
    if (isAdminSection && user?.role !== 'admin') {
      return <Overview />;
    }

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
      case 'reports':
        return <Reports />;
      case 'users':
        return <Users />;
      case 'settings':
        return <Settings />;
      default:
        return <Overview />;
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'hsl(var(--solar-bg))' }}>
      <Sidebar 
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        userRole={user.role === 'admin' ? 'super_admin' : 'customer'}
      />
      
      <div className="lg:ml-64">
        <Header 
          title={sectionTitles[section as keyof typeof sectionTitles]?.title || 'Dashboard'}
          subtitle={sectionTitles[section as keyof typeof sectionTitles]?.subtitle || ''}
          isConnected={isConnected}
          setSidebarOpen={setSidebarOpen}
          user={user}
        />
        
        <main className="p-6">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
