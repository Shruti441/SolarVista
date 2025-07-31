import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CloudSun, Shield, Activity, Zap, Sun, BarChart3, Cpu, Wifi } from 'lucide-react';
import logoPath from '@assets/5df5451f-44d6-4b67-bda8-bd677fdb1020_1753704739009.jpeg';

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
    <div className="min-h-screen relative overflow-hidden bg-gray-900">
      {/* Solar Panel Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      {/* Tech Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-12 gap-4 h-full">
          {[...Array(48)].map((_, i) => (
            <div key={i} className="border border-blue-500/20" />
          ))}
        </div>
      </div>

      {/* Floating Solar Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sun className="absolute top-20 left-20 text-yellow-400/20 w-8 h-8 animate-pulse" />
        <Zap className="absolute top-40 right-32 text-blue-400/20 w-6 h-6 animate-bounce" />
        <BarChart3 className="absolute bottom-40 left-32 text-green-400/20 w-7 h-7 animate-pulse" />
        <Cpu className="absolute bottom-20 right-20 text-purple-400/20 w-6 h-6 animate-bounce" />
        <Wifi className="absolute top-32 right-64 text-blue-400/20 w-5 h-5 animate-pulse" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex">
        {/* Left Side - Branding & Features */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 text-white">
          <div className="max-w-md">
            {/* Company Logo */}
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-2 mr-4 shadow-2xl">
                <img src={logoPath} alt="Volttera Logo" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  Volttera
                </h1>
                <p className="text-blue-200 text-lg font-medium">RMS Platform</p>
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center backdrop-blur-sm">
                  <Sun className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Real-time Solar Monitoring</h3>
                  <p className="text-blue-200">Advanced analytics and performance tracking</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center backdrop-blur-sm">
                  <BarChart3 className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Intelligent Forecasting</h3>
                  <p className="text-blue-200">Multi-provider weather integration</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center backdrop-blur-sm">
                  <Cpu className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Industrial Compatibility</h3>
                  <p className="text-blue-200">Modbus RTU/TCP, IEC 61850 protocols</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
              <p className="text-sm text-blue-200">
                <span className="font-semibold text-white">Trusted by leading solar installations</span><br />
                Enterprise-grade monitoring and analytics platform
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
          <Card className="w-full max-w-md bg-white/95 backdrop-blur-xl border-0 shadow-2xl">
            <CardContent className="pt-8 pb-8 px-8">
              <div className="text-center mb-8">
                {/* Mobile Logo */}
                <div className="lg:hidden flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-2 shadow-2xl">
                    <img src={logoPath} alt="Volttera Logo" className="w-full h-full object-contain rounded-xl" />
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2">
                  System Access
                </h2>
                <p className="text-gray-600">Enter your credentials to continue</p>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full"></div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 px-4 border-2 border-gray-200 focus:border-blue-500 rounded-xl transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 px-4 border-2 border-gray-200 focus:border-blue-500 rounded-xl transition-colors"
                    placeholder="••••••••"
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-base rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                      Authenticating...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Zap className="w-5 h-5 mr-3" />
                      Access Dashboard
                    </div>
                  )}
                </Button>
              </form>
              
              <div className="mt-8 p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-4 text-center flex items-center justify-center">
                  <Wifi className="w-4 h-4 mr-2 text-blue-500" />
                  Demo Environment
                </p>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-sm justify-start hover:bg-blue-50 hover:border-blue-400 transition-all duration-200 rounded-xl p-4 border-2"
                    onClick={() => fillDemoCredentials('admin')}
                  >
                    <div className="flex items-center w-full">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 shadow-md">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-left flex-1">
                        <div className="font-bold text-gray-900">Super Administrator</div>
                        <div className="text-xs text-gray-600">Complete system control & analytics</div>
                      </div>
                      <div className="text-xs text-blue-600 font-semibold">FULL ACCESS</div>
                    </div>
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-sm justify-start hover:bg-green-50 hover:border-green-400 transition-all duration-200 rounded-xl p-4 border-2"
                    onClick={() => fillDemoCredentials('customer')}
                  >
                    <div className="flex items-center w-full">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mr-4 shadow-md">
                        <Activity className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-left flex-1">
                        <div className="font-bold text-gray-900">Customer Portal</div>
                        <div className="text-xs text-gray-600">Plant monitoring & reports</div>
                      </div>
                      <div className="text-xs text-green-600 font-semibold">LIMITED</div>
                    </div>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
