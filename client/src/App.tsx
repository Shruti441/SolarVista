import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import MobileApp from "@/pages/mobile-app";
import NotFound from "@/pages/not-found";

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

  // If not authenticated and not on login page, redirect to login
  if (!user && window.location.pathname !== '/login' && window.location.pathname !== '/mobile') {
    return <Login />;
  }
  
  // If authenticated and on login page, redirect to dashboard
  if (user && window.location.pathname === '/login') {
    window.location.href = '/dashboard/overview';
    return null;
  }

  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/mobile" component={MobileApp} />
      <Route path="/dashboard*" component={Dashboard} />
      <Route path="/" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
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
