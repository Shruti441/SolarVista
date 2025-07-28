import { useState } from 'react';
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

export default function Dashboard() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isConnected } = useWebSocket('/ws');

  const sectionTitles = {
    overview: { title: 'Dashboard Overview', subtitle: 'Real-time solar plant monitoring' },
    plants: { title: 'Solar Plants', subtitle: 'Manage and monitor installations' },
    monitoring: { title: 'Live Monitoring', subtitle: 'Real-time performance data' },
    weather: { title: 'Weather Monitoring', subtitle: 'Environmental data from sensors' },
    alerts: { title: 'Smart Alerts', subtitle: 'System health and performance issues' },
    reports: { title: 'Reports & Analytics', subtitle: 'Generate comprehensive PDF and Excel reports' },
    users: { title: 'User Management', subtitle: 'Manage system users and permissions' },
    settings: { title: 'System Settings', subtitle: 'Configure system parameters' }
  };

  const renderSection = () => {
    switch (activeSection) {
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
      case 'reports':
        return <Reports />;
      case 'users':
        return user?.role === 'admin' ? <Users /> : <Overview />;
      case 'settings':
        return user?.role === 'admin' ? <Settings /> : <Overview />;
      case 'reports':
        return user?.role === 'admin' ? <Reports /> : <Overview />;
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
          title={sectionTitles[activeSection as keyof typeof sectionTitles]?.title || 'Dashboard'}
          subtitle={sectionTitles[activeSection as keyof typeof sectionTitles]?.subtitle || ''}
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
