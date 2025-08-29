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
    <header className="bg-white/80 backdrop-blur-xl shadow-xl border-b border-white/30 relative overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-white/50 to-indigo-500/5" />
      
      <div className="relative z-10 flex items-center justify-between h-20 px-8">
        <div className="flex items-center space-x-6">
          <Button 
            variant="ghost" 
            size="sm" 
            className="lg:hidden hover:bg-blue-50 rounded-xl transition-all duration-300"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} className="text-blue-600" />
          </Button>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl bg-gradient-to-br from-white to-blue-50 border border-white/50 p-2">
              <img src="/Volttera_Logo_Transparent_1756466851250.png" alt="Volttera Logo" className="w-8 h-8 object-contain rounded-lg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent">{title}</h1>
              <p className="text-sm text-blue-600/70 font-medium">{subtitle}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/40 shadow-lg">
            <div className={`w-3 h-3 rounded-full shadow-lg ${
              isConnected ? 'bg-emerald-500 animate-pulse shadow-emerald-400/50' : 'bg-red-500 shadow-red-400/50'
            }`} />
            <span className="text-sm font-semibold text-slate-700">
              {isConnected ? 'Live Data Connected' : 'Connection Lost'}
            </span>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-3 hover:bg-white/60 rounded-xl px-4 py-2 transition-all duration-300 shadow-lg hover:shadow-xl">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg">
                  <span className="text-white text-sm font-bold">
                    {getInitials(user.name)}
                  </span>
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-slate-800">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.role === 'admin' ? 'Super Admin' : 'Customer'}</p>
                </div>
                <ChevronDown size={16} className="text-slate-600" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72 shadow-2xl border-0 rounded-2xl bg-white/95 backdrop-blur-xl">
              <div className="p-6 border-b border-slate-100/60 bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg">
                    <span className="text-white font-bold">
                      {getInitials(user.name)}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <p className="text-sm text-slate-600">{user.email}</p>
                    <div className="inline-flex items-center px-2 py-1 rounded-lg bg-blue-100/80 text-xs font-semibold text-blue-700 mt-2">
                      {user.role === 'admin' ? '🚀 Super Administrator' : '👤 Customer Account'}
                    </div>
                  </div>
                </div>
              </div>
              <DropdownMenuItem 
                className="flex items-center cursor-pointer hover:bg-blue-50/80 rounded-xl m-3 p-4 transition-all duration-300"
                onClick={() => window.location.href = '/dashboard/profile'}
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mr-4">
                  <User className="text-blue-600" size={18} />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">Profile Settings</p>
                  <p className="text-xs text-slate-500">Manage your account and preferences</p>
                </div>
              </DropdownMenuItem>
              {user.role === 'admin' && (
                <DropdownMenuItem 
                  className="flex items-center cursor-pointer hover:bg-emerald-50/80 rounded-xl m-3 p-4 transition-all duration-300"
                  onClick={() => window.location.href = '/dashboard/settings'}
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center mr-4">
                    <SettingsIcon className="text-emerald-600" size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">System Settings</p>
                    <p className="text-xs text-slate-500">Platform configuration and management</p>
                  </div>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem 
                className="flex items-center cursor-pointer hover:bg-red-50/80 rounded-xl m-3 p-4 transition-all duration-300 text-red-600"
                onClick={logout}
              >
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center mr-4">
                  <LogOut className="text-red-600" size={18} />
                </div>
                <div>
                  <p className="font-semibold">Sign Out</p>
                  <p className="text-xs text-red-500">End your current session securely</p>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
