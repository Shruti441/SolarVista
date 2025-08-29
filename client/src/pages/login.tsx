import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CloudSun, Shield, Activity, Zap, Sun, BarChart3, Cpu, Wifi, UserPlus, Play, CheckCircle } from 'lucide-react';
import newLogoPath from '@assets/Volttera_Logo_Transparent_1756466851250.png';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Registration form states
  const [regName, setRegName] = useState('');
  const [regContact, setRegContact] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regQuery, setRegQuery] = useState('');
  const [isRegLoading, setIsRegLoading] = useState(false);
  
  // Demo registration form states
  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoCompany, setDemoCompany] = useState('');
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  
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

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegLoading(true);

    try {
      // TODO: Implement actual registration API call
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
      
      toast({
        title: "Registration submitted successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      
      // Reset form
      setRegName('');
      setRegContact('');
      setRegEmail('');
      setRegQuery('');
    } catch (error: any) {
      toast({
        title: "Registration failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsRegLoading(false);
    }
  };

  const handleDemoRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsDemoLoading(true);

    try {
      // TODO: Implement actual demo registration API call
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
      
      toast({
        title: "Demo access granted!",
        description: "Redirecting to your demo dashboard...",
      });
      
      // Redirect to demo dashboard after success
      setTimeout(() => {
        window.location.href = '/demo';
      }, 1500);
      
    } catch (error: any) {
      toast({
        title: "Demo registration failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsDemoLoading(false);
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
                <img src={newLogoPath} alt="Volttera Logo" className="w-full h-full object-contain rounded-xl" />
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

        {/* Right Side - Login/Registration/Demo Forms */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-8">
          <Card className="w-full max-w-md bg-white/95 backdrop-blur-xl border-0 shadow-2xl">
            <CardContent className="pt-6 pb-6 px-6">
              <div className="text-center mb-6">
                {/* Mobile Logo */}
                <div className="lg:hidden flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-2 shadow-2xl">
                    <img src={newLogoPath} alt="Volttera Logo" className="w-full h-full object-contain rounded-xl" />
                  </div>
                </div>
                
                <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-1">
                  Volttera OS
                </h2>
                <p className="text-sm text-gray-600">Choose your access method</p>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-3 rounded-full"></div>
              </div>
              
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="login" className="text-xs">Login</TabsTrigger>
                  <TabsTrigger value="register" className="text-xs">Register</TabsTrigger>
                  <TabsTrigger value="demo" className="text-xs">Demo</TabsTrigger>
                </TabsList>
                
                {/* Login Tab */}
                <TabsContent value="login" className="space-y-4 mt-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-10 px-3 border-2 border-gray-200 focus:border-blue-500 rounded-lg transition-colors text-sm"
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
                        className="h-10 px-3 border-2 border-gray-200 focus:border-blue-500 rounded-lg transition-colors text-sm"
                        placeholder="••••••••"
                        required
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full h-10 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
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
                </TabsContent>

                {/* Registration Tab */}
                <TabsContent value="register" className="space-y-4 mt-6">
                  <form onSubmit={handleRegistration} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="regName" className="text-sm font-semibold text-gray-700">
                        Full Name
                      </Label>
                      <Input
                        id="regName"
                        type="text"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="h-10 px-3 border-2 border-gray-200 focus:border-blue-500 rounded-lg transition-colors text-sm"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="regContact" className="text-sm font-semibold text-gray-700">
                        Contact Number
                      </Label>
                      <Input
                        id="regContact"
                        type="tel"
                        value={regContact}
                        onChange={(e) => setRegContact(e.target.value)}
                        className="h-10 px-3 border-2 border-gray-200 focus:border-blue-500 rounded-lg transition-colors text-sm"
                        placeholder="+1 (555) 123-4567"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="regEmail" className="text-sm font-semibold text-gray-700">
                        Email Address
                      </Label>
                      <Input
                        id="regEmail"
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="h-10 px-3 border-2 border-gray-200 focus:border-blue-500 rounded-lg transition-colors text-sm"
                        placeholder="john@company.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="regQuery" className="text-sm font-semibold text-gray-700">
                        Your Query/Requirements
                      </Label>
                      <Textarea
                        id="regQuery"
                        value={regQuery}
                        onChange={(e) => setRegQuery(e.target.value)}
                        className="px-3 py-2 border-2 border-gray-200 focus:border-blue-500 rounded-lg transition-colors text-sm resize-none"
                        placeholder="Tell us about your solar project requirements..."
                        rows={3}
                        required
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full h-10 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                      disabled={isRegLoading}
                    >
                      {isRegLoading ? (
                        <div className="flex items-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                          Submitting...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <UserPlus className="w-5 h-5 mr-3" />
                          Submit Registration
                        </div>
                      )}
                    </Button>
                  </form>
                </TabsContent>

                {/* Demo Tab */}
                <TabsContent value="demo" className="space-y-4 mt-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl mb-3">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Demo Access Registration</h3>
                    <p className="text-sm text-gray-600">
                      Register to access our comprehensive demo dashboard
                    </p>
                  </div>

                  <form onSubmit={handleDemoRegistration} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="demoName" className="text-sm font-semibold text-gray-700">
                        Full Name
                      </Label>
                      <Input
                        id="demoName"
                        type="text"
                        value={demoName}
                        onChange={(e) => setDemoName(e.target.value)}
                        className="h-10 px-3 border-2 border-gray-200 focus:border-purple-500 rounded-lg transition-colors text-sm"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="demoEmail" className="text-sm font-semibold text-gray-700">
                        Email Address
                      </Label>
                      <Input
                        id="demoEmail"
                        type="email"
                        value={demoEmail}
                        onChange={(e) => setDemoEmail(e.target.value)}
                        className="h-10 px-3 border-2 border-gray-200 focus:border-purple-500 rounded-lg transition-colors text-sm"
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="demoCompany" className="text-sm font-semibold text-gray-700">
                        Company Name
                      </Label>
                      <Input
                        id="demoCompany"
                        type="text"
                        value={demoCompany}
                        onChange={(e) => setDemoCompany(e.target.value)}
                        className="h-10 px-3 border-2 border-gray-200 focus:border-purple-500 rounded-lg transition-colors text-sm"
                        placeholder="Solar Energy Inc."
                        required
                      />
                    </div>
                    
                    <div className="space-y-3 text-left bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-gray-700 mb-2">Demo includes:</p>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-xs text-gray-600">Solar Plant Dashboard & Analytics</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-xs text-gray-600">AI & Predictive Maintenance</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-xs text-gray-600">Carbon Intelligence & Trading</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit"
                      className="w-full h-10 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                      disabled={isDemoLoading}
                    >
                      {isDemoLoading ? (
                        <div className="flex items-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                          Processing...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Play className="w-5 h-5 mr-3" />
                          Get Demo Access
                        </div>
                      )}
                    </Button>

                    <p className="text-xs text-gray-500 text-center mt-3">
                      Secure access • Full feature demo • Professional evaluation
                    </p>
                  </form>
                </TabsContent>
              </Tabs>
              
              {/* Security Features */}
              <div className="mt-6 p-4 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-slate-200">
                <div className="text-center">
                  <p className="text-sm font-semibold text-slate-700 mb-3 flex items-center justify-center">
                    <Shield className="w-4 h-4 mr-2 text-blue-600" />
                    Enterprise Security
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center justify-center space-x-2 p-2 bg-white/60 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-slate-600">256-bit Encryption</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 p-2 bg-white/60 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-slate-600">Multi-Factor Auth</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 p-2 bg-white/60 rounded-lg">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                      <span className="text-slate-600">Role-Based Access</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 p-2 bg-white/60 rounded-lg">
                      <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                      <span className="text-slate-600">SOC2 Compliant</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
