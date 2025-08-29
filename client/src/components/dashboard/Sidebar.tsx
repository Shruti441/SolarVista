import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { X, ChevronDown, ChevronRight } from 'lucide-react';
import { navigationConfig, getNavigationForRole, type NavigationItem } from './NavigationConfig';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  userRole: 'super_admin' | 'customer';
}

interface NavigationItemComponentProps {
  item: NavigationItem;
  currentPath: string;
  depth?: number;
}

function NavigationItemComponent({ item, currentPath, depth = 0 }: NavigationItemComponentProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const isActive = currentPath === item.path || currentPath.startsWith(item.path + '/');
  const isExternalPath = !item.path.startsWith('/dashboard');
  const Icon = item.icon;

  return (
    <div className="mb-1">
      {hasChildren ? (
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-left h-12 px-4 rounded-xl transition-all duration-300 group",
            depth > 0 && "ml-4 w-[calc(100%-1rem)]",
            isActive && "bg-gradient-to-r from-blue-100/80 to-indigo-100/80 text-blue-700 border-r-4 border-blue-500 shadow-lg backdrop-blur-sm",
            !isActive && "text-slate-700 hover:bg-gradient-to-r hover:from-white/60 hover:to-blue-50/40 hover:text-blue-700 hover:shadow-md"
          )}
          onClick={(e) => {
            e.preventDefault();
            setIsExpanded(!isExpanded);
          }}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              {Icon && (
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300",
                  isActive ? "bg-blue-200/60 text-blue-700" : "bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600"
                )}>
                  <Icon size={16} />
                </div>
              )}
              <span className="font-semibold">{item.label}</span>
            </div>
            <div className={cn(
              "w-6 h-6 rounded-md flex items-center justify-center transition-all duration-300",
              isActive ? "bg-blue-200/60 text-blue-700" : "bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600"
            )}>
              {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </div>
          </div>
        </Button>
      ) : isExternalPath ? (
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-left h-12 px-4 rounded-xl transition-all duration-300 group",
            depth > 0 && "ml-4 w-[calc(100%-1rem)]",
            isActive && "bg-gradient-to-r from-blue-100/80 to-indigo-100/80 text-blue-700 border-r-4 border-blue-500 shadow-lg backdrop-blur-sm",
            !isActive && "text-slate-700 hover:bg-gradient-to-r hover:from-white/60 hover:to-blue-50/40 hover:text-blue-700 hover:shadow-md"
          )}
          onClick={() => {
            window.location.href = item.path;
          }}
        >
          <div className="flex items-center gap-3">
            {Icon && (
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300",
                isActive ? "bg-blue-200/60 text-blue-700" : "bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600"
              )}>
                <Icon size={16} />
              </div>
            )}
            <span className="font-semibold">{item.label}</span>
          </div>
        </Button>
      ) : (
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-left h-12 px-4 rounded-xl transition-all duration-300 group",
            depth > 0 && "ml-4 w-[calc(100%-1rem)]",
            isActive && "bg-gradient-to-r from-blue-100/80 to-indigo-100/80 text-blue-700 border-r-4 border-blue-500 shadow-lg backdrop-blur-sm",
            !isActive && "text-slate-700 hover:bg-gradient-to-r hover:from-white/60 hover:to-blue-50/40 hover:text-blue-700 hover:shadow-md"
          )}
          asChild
        >
          <Link href={item.path}>
            <div className="flex items-center gap-3">
              {Icon && (
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300",
                  isActive ? "bg-blue-200/60 text-blue-700" : "bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600"
                )}>
                  <Icon size={16} />
                </div>
              )}
              <span className="font-semibold">{item.label}</span>
            </div>
          </Link>
        </Button>
      )}

      {hasChildren && isExpanded && (
        <div className="mt-2 ml-4 border-l-2 border-blue-200/60 pl-4 space-y-1">
          {item.children?.map((child) => (
            <NavigationItemComponent
              key={child.id}
              item={child}
              currentPath={currentPath}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ isOpen, setIsOpen, userRole }: SidebarProps) {
  const [location] = useLocation();
  const filteredNavigation = getNavigationForRole(userRole);

  if (isOpen) {
    // Mobile sidebar overlay
    return (
      <>
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
        <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-50">
          <SidebarContent 
            filteredNavigation={filteredNavigation}
            location={location}
            userRole={userRole}
            showCloseButton={true}
            onClose={() => setIsOpen(false)}
          />
        </div>
      </>
    );
  }

  // Desktop sidebar
  return (
    <div className="h-full w-full bg-white">
      <SidebarContent 
        filteredNavigation={filteredNavigation}
        location={location}
        userRole={userRole}
        showCloseButton={false}
        onClose={() => {}}
      />
    </div>
  );
}

function SidebarContent({ 
  filteredNavigation, 
  location, 
  userRole, 
  showCloseButton, 
  onClose 
}: {
  filteredNavigation: any[];
  location: string;
  userRole: string;
  showCloseButton: boolean;
  onClose: () => void;
}) {
  return (
    <>
      <div className="flex items-center justify-between h-20 px-6 border-b border-white/20 bg-gradient-to-r from-blue-50/30 to-indigo-50/30">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl bg-gradient-to-br from-white to-blue-50 border border-white/50 p-2">
            <img src="/Volttera_Logo_Transparent_1756466851250.png" alt="Volttera Logo" className="w-8 h-8 object-contain rounded-lg" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent">
              Volttera RMS
            </h1>
            <p className="text-xs text-slate-600 font-semibold tracking-wide">Solar Platform</p>
          </div>
        </div>
        {showCloseButton && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="hover:bg-red-50 rounded-xl text-slate-600 hover:text-red-600 transition-all duration-300"
          >
            <X size={20} />
          </Button>
        )}
      </div>
      
      <div className="flex flex-col h-[calc(100vh-5rem)] overflow-y-auto">
        <nav className="flex-1 p-6 space-y-3">
          {filteredNavigation.map((item) => (
            <NavigationItemComponent
              key={item.id}
              item={item}
              currentPath={location}
            />
          ))}
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <div className={cn(
              "w-3 h-3 rounded-full",
              userRole === 'super_admin' ? "bg-purple-500" : "bg-blue-500"
            )} />
            <span className="font-medium">
              {userRole === 'super_admin' ? 'Super Admin' : 'Customer'} Access
            </span>
          </div>
        </div>
      </div>
    </>
  );
}