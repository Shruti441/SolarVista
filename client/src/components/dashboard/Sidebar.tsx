import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Building2, 
  Activity, 
  Cloud, 
  AlertTriangle,
  FileText,
  Users,
  Settings,
  CloudSun,
  X
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  userRole: 'admin' | 'customer';
}

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'plants', label: 'Plants', icon: Building2 },
  { id: 'monitoring', label: 'Monitoring', icon: Activity },
  { id: 'weather', label: 'Weather', icon: Cloud },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  { id: 'reports', label: 'Reports', icon: FileText },
];

const adminNavItems = [
  { id: 'users', label: 'Users', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ 
  activeSection, 
  setActiveSection, 
  isOpen, 
  setIsOpen, 
  userRole 
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg bg-white p-1">
              <img src="/volttera-logo.jpeg" alt="Volttera Logo" className="w-8 h-8 object-contain rounded-lg" />
            </div>
            <span className="font-bold text-gray-900">Volttera Dashboard</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} />
          </Button>
        </div>
        
        <nav className="mt-6 px-4">
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start transition-all duration-200",
                    isActive ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md" : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                  )}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsOpen(false);
                  }}
                >
                  <Icon className="mr-3" size={18} />
                  {item.label}
                  {item.id === 'alerts' && (
                    <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      3
                    </span>
                  )}
                </Button>
              );
            })}
            
            {userRole === 'admin' && (
              <div className="pt-4 border-t border-gray-200 mt-4">
                {adminNavItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  
                  return (
                    <Button
                      key={item.id}
                      variant={isActive ? "default" : "ghost"}
                      className={cn(
                        "w-full justify-start",
                        isActive && "text-white"
                      )}
                      style={isActive ? { backgroundColor: 'hsl(var(--volttera-blue))' } : {}}
                      onClick={() => {
                        setActiveSection(item.id);
                        setIsOpen(false);
                      }}
                    >
                      <Icon className="mr-3" size={18} />
                      {item.label}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
