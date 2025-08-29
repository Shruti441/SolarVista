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
            "w-full justify-start text-left h-11 px-3 rounded-lg transition-all duration-200",
            depth > 0 && "ml-4 w-[calc(100%-1rem)]",
            isActive && "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border-r-2 border-blue-600 shadow-sm",
            !isActive && "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-blue-700"
          )}
          onClick={(e) => {
            e.preventDefault();
            setIsExpanded(!isExpanded);
          }}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              {Icon && <Icon size={18} />}
              <span className="font-medium">{item.label}</span>
            </div>
            {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </Button>
      ) : isExternalPath ? (
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-left h-11 px-3 rounded-lg transition-all duration-200",
            depth > 0 && "ml-4 w-[calc(100%-1rem)]",
            isActive && "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border-r-2 border-blue-600 shadow-sm",
            !isActive && "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-blue-700"
          )}
          onClick={() => {
            window.location.href = item.path;
          }}
        >
          <div className="flex items-center gap-3">
            {Icon && <Icon size={18} />}
            <span className="font-medium">{item.label}</span>
          </div>
        </Button>
      ) : (
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-left h-11 px-3 rounded-lg transition-all duration-200",
            depth > 0 && "ml-4 w-[calc(100%-1rem)]",
            isActive && "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border-r-2 border-blue-600 shadow-sm",
            !isActive && "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-blue-700"
          )}
          asChild
        >
          <Link href={item.path}>
            <div className="flex items-center gap-3">
              {Icon && <Icon size={18} />}
              <span className="font-medium">{item.label}</span>
            </div>
          </Link>
        </Button>
      )}

      {hasChildren && isExpanded && (
        <div className="mt-1 ml-2 border-l border-gray-200 pl-2">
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
      <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg bg-white p-1">
            <img src="/volttera-logo.jpeg" alt="Volttera Logo" className="w-8 h-8 object-contain rounded-lg" />
          </div>
          <span className="font-bold text-gray-900">Volttera Dashboard</span>
        </div>
        {showCloseButton && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
          >
            <X size={20} />
          </Button>
        )}
      </div>
      
      <div className="flex flex-col h-[calc(100vh-4rem)] overflow-y-auto">
        <nav className="flex-1 p-4 space-y-2">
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