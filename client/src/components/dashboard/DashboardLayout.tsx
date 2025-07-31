import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useWebSocket } from '@/hooks/useWebSocket';
import Sidebar from './Sidebar';
import Header from './Header';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export default function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isConnected } = useWebSocket('/ws');

  if (!user) {
    return null;
  }

  return (
    <div className="h-screen flex" style={{ backgroundColor: 'hsl(var(--solar-bg))' }}>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="w-64 bg-white shadow-xl border-r border-blue-100">
          <Sidebar 
            isOpen={false}
            setIsOpen={setSidebarOpen}
            userRole={user.role === 'admin' ? 'super_admin' : 'customer'}
          />
        </div>
      </div>
      
      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <Sidebar 
            isOpen={true}
            setIsOpen={setSidebarOpen}
            userRole={user.role === 'admin' ? 'super_admin' : 'customer'}
          />
        </div>
      )}
      
      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          title={title}
          subtitle={subtitle}
          isConnected={isConnected}
          setSidebarOpen={setSidebarOpen}
          user={user}
        />
        
        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-blue-50/30 to-white">
          {children}
        </main>
      </div>
    </div>
  );
}