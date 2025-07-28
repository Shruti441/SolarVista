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

  console.log('DashboardLayout rendering with user:', user?.email, 'role:', user?.role);

  if (!user) {
    return null;
  }

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50" style={{ position: 'relative' }}>
      {/* Sidebar */}
      <div className="flex-shrink-0 w-64 bg-white shadow-lg hidden lg:block">
        <Sidebar 
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
          userRole={user.role === 'admin' ? 'super_admin' : 'customer'}
        />
      </div>
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden">
          <Sidebar 
            isOpen={sidebarOpen}
            setIsOpen={setSidebarOpen}
            userRole={user.role === 'admin' ? 'super_admin' : 'customer'}
          />
        </div>
      )}
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Header */}
        <div className="flex-shrink-0">
          <Header 
            title={title}
            subtitle={subtitle}
            isConnected={isConnected}
            setSidebarOpen={setSidebarOpen}
            user={user}
          />
        </div>
        
        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}