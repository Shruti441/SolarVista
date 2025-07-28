import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CloudSun } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password);
      toast({
        title: "Login successful",
        description: "Welcome to Volttera RMS",
      });
    } catch (error: any) {
      toast({
        title: "Login failed",
        description: error.message || "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = (role: 'admin' | 'customer') => {
    if (role === 'admin') {
      setEmail('admin@volttera.in');
      setPassword('Volttera@123!');
    } else {
      setEmail('customer@volttera.in');
      setPassword('VoltteraCustomer@123!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center volttera-gradient">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>
              <CloudSun className="text-white text-2xl" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Volttera RMS</h1>
            <p className="text-gray-600 mt-2">Remote Monitoring System</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
                placeholder="Enter your email"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                placeholder="Enter your password"
                required
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full text-white hover:bg-blue-700"
              style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}
              disabled={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700 mb-3">Demo Credentials:</p>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs justify-start"
                onClick={() => fillDemoCredentials('admin')}
              >
                <strong className="mr-2">Super Admin:</strong> admin@volttera.in / Volttera@123!
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs justify-start"
                onClick={() => fillDemoCredentials('customer')}
              >
                <strong className="mr-2">Customer:</strong> customer@volttera.in / VoltteraCustomer@123!
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
