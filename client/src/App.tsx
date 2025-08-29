import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import MobileApp from "@/pages/mobile-app";
import DemoPage from "@/pages/demo";
import NotFound from "@/pages/not-found";

// Simple test component
function TestDashboard() {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div style={{ padding: '50px' }}>Loading authentication...</div>;
  }
  
  if (!user) {
    return <div style={{ padding: '50px' }}>
      <p>Not authenticated. <a href="/login">Go to login</a></p>
    </div>;
  }
  
  return <div style={{ padding: '50px' }}>
    <h1>Authentication Test Success!</h1>
    <p>User: {user.email}</p>
    <p>Role: {user.role}</p>
    <button onClick={() => window.location.href = '/dashboard/overview'}>
      Continue to Dashboard
    </button>
  </div>;
}

function Router() {
  const { user, isLoading } = useAuth();

  console.log('Router DEBUG:', { 
    userEmail: user?.email, 
    isLoading, 
    pathname: window.location.pathname,
    hasUser: !!user 
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'hsl(var(--solar-bg))' }}>
        <div className="text-center">
          <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>
            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-muted-foreground">Loading Volttera RMS...</p>
        </div>
      </div>
    );
  }

  // Direct routing based on current path and auth state
  const currentPath = window.location.pathname;
  
  if (currentPath === '/login') {
    return user ? <TestDashboard /> : <Login />;
  }
  
  if (currentPath === '/mobile') {
    return <MobileApp />;
  }
  
  if (currentPath === '/demo') {
    return <DemoPage />;
  }
  
  if (currentPath === '/test') {
    return <TestDashboard />;
  }
  
  if (currentPath.startsWith('/dashboard') || currentPath === '/') {
    return user ? <Dashboard user={user} isLoading={isLoading} /> : <Login />;
  }
  
  return <NotFound />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
