import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { Menu, ChevronDown, User, Settings as SettingsIcon, LogOut, CloudSun } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
  title: string;
  subtitle: string;
  isConnected: boolean;
  setSidebarOpen: (open: boolean) => void;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export default function Header({ 
  title, 
  subtitle, 
  isConnected, 
  setSidebarOpen, 
  user 
}: HeaderProps) {
  const { logout } = useAuth();

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg bg-white p-1">
              <img src="/volttera-logo.jpeg" alt="Volttera Logo" className="w-8 h-8 object-contain rounded-lg" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
              <p className="text-sm text-gray-600">{subtitle}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm">
            <div className={`w-2 h-2 rounded-full ${
              isConnected ? 'bg-green-500 animate-pulse-green' : 'bg-red-500'
            }`} />
            <span className="text-gray-600">
              {isConnected ? 'Live Data' : 'Disconnected'}
            </span>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>
                  <span className="text-white text-sm font-medium">
                    {getInitials(user.name)}
                  </span>
                </div>
                <span className="hidden md:block">{user.name}</span>
                <ChevronDown size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem className="flex items-center cursor-pointer">
                <User className="mr-3" size={16} />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center cursor-pointer">
                <SettingsIcon className="mr-3" size={16} />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center cursor-pointer" onClick={logout}>
                <LogOut className="mr-3" size={16} />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
