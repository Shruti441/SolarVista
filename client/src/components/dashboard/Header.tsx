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
    <header className="bg-white/90 backdrop-blur-sm shadow-lg border-b border-blue-100">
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
              <h1 className="text-xl font-semibold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent">{title}</h1>
              <p className="text-sm text-blue-600/80">{subtitle}</p>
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
            <DropdownMenuContent align="end" className="w-64 shadow-lg border-0 rounded-xl">
              <div className="p-3 border-b border-gray-100">
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
                <p className="text-xs text-blue-600 font-medium mt-1">
                  {user.role === 'admin' ? 'Super Administrator' : 'Customer Account'}
                </p>
              </div>
              <DropdownMenuItem 
                className="flex items-center cursor-pointer hover:bg-blue-50 rounded-lg m-2 p-3"
                onClick={() => window.location.href = '/dashboard/profile'}
              >
                <User className="mr-3 text-blue-600" size={16} />
                <div>
                  <p className="font-medium">Profile</p>
                  <p className="text-xs text-gray-500">Manage your account</p>
                </div>
              </DropdownMenuItem>
              {user.role === 'admin' && (
                <DropdownMenuItem 
                  className="flex items-center cursor-pointer hover:bg-green-50 rounded-lg m-2 p-3"
                  onClick={() => window.location.href = '/dashboard/settings'}
                >
                  <SettingsIcon className="mr-3 text-green-600" size={16} />
                  <div>
                    <p className="font-medium">Settings</p>
                    <p className="text-xs text-gray-500">System configuration</p>
                  </div>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem 
                className="flex items-center cursor-pointer hover:bg-red-50 rounded-lg m-2 p-3 text-red-600"
                onClick={logout}
              >
                <LogOut className="mr-3" size={16} />
                <div>
                  <p className="font-medium">Sign Out</p>
                  <p className="text-xs text-red-500">End your session</p>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
