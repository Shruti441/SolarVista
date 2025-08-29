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
    <div className="h-screen flex overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/30">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="w-72 bg-white/95 backdrop-blur-xl shadow-2xl border-r border-white/20 relative overflow-hidden">
          {/* Gradient overlay for modern look */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/30 to-blue-50/20 pointer-events-none" />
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
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 h-full bg-white/95 backdrop-blur-xl shadow-2xl">
            <Sidebar 
              isOpen={true}
              setIsOpen={setSidebarOpen}
              userRole={user.role === 'admin' ? 'super_admin' : 'customer'}
            />
          </div>
        </div>
      )}
      
      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Header 
          title={title}
          subtitle={subtitle}
          isConnected={isConnected}
          setSidebarOpen={setSidebarOpen}
          user={user}
        />
        
        <main className="flex-1 overflow-y-auto p-8 bg-gradient-to-br from-white/60 via-blue-50/20 to-indigo-50/30 backdrop-blur-sm relative">
          {/* Subtle animated background pattern */}
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,_rgb(59_130_246)_1px,_transparent_0)] bg-[length:40px_40px] animate-pulse" />
          <div className="relative z-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}