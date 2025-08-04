import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Shield, 
  Eye, 
  EyeOff, 
  Copy, 
  RefreshCw, 
  Lock, 
  UserPlus,
  CheckCircle,
  AlertTriangle,
  Key
} from 'lucide-react';

interface UserCredential {
  id: string;
  email: string;
  password: string;
  role: 'admin' | 'customer';
  plantAccess?: string[];
  lastLogin?: string;
  status: 'active' | 'disabled';
  createdAt: string;
}

export default function CredentialsManagement() {
  const { toast } = useToast();
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [newUser, setNewUser] = useState({
    email: '',
    role: 'customer' as 'admin' | 'customer',
    plantAccess: [] as string[]
  });

  // Demo credentials for Super Admin management
  const [credentials, setCredentials] = useState<UserCredential[]>([
    {
      id: 'admin-001',
      email: 'admin@volttera.in',
      password: 'Volttera@123!',
      role: 'admin',
      lastLogin: '2025-08-04 01:15:23',
      status: 'active',
      createdAt: '2025-01-01'
    },
    {
      id: 'customer-001',
      email: 'customer@volttera.in',
      password: 'VoltteraCustomer@123!',
      role: 'customer',
      plantAccess: ['Delhi Solar Plant', 'Mumbai Installation'],
      lastLogin: '2025-08-03 14:30:45',
      status: 'active',
      createdAt: '2025-07-15'
    }
  ]);

  const togglePasswordVisibility = (id: string) => {
    setShowPasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: `${type} copied successfully`,
    });
  };

  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const createNewUser = () => {
    if (!newUser.email) {
      toast({
        title: "Validation Error",
        description: "Email is required",
        variant: "destructive"
      });
      return;
    }

    const newCredential: UserCredential = {
      id: `user-${Date.now()}`,
      email: newUser.email,
      password: generateRandomPassword(),
      role: newUser.role,
      plantAccess: newUser.role === 'customer' ? newUser.plantAccess : undefined,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setCredentials(prev => [...prev, newCredential]);
    setNewUser({ email: '', role: 'customer', plantAccess: [] });
    setIsCreating(false);

    toast({
      title: "User Created Successfully",
      description: `New ${newUser.role} account created with auto-generated password`,
    });
  };

  const resetPassword = (id: string) => {
    const newPassword = generateRandomPassword();
    setCredentials(prev => prev.map(cred => 
      cred.id === id ? { ...cred, password: newPassword } : cred
    ));
    
    toast({
      title: "Password Reset",
      description: "New password generated successfully",
    });
  };

  const toggleUserStatus = (id: string) => {
    setCredentials(prev => prev.map(cred => 
      cred.id === id 
        ? { ...cred, status: cred.status === 'active' ? 'disabled' : 'active' }
        : cred
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Credentials Management
          </h1>
          <p className="text-gray-600 mt-2">Secure access control for system users</p>
        </div>
        <Button
          onClick={() => setIsCreating(true)}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
        >
          <UserPlus className="w-5 h-5 mr-2" />
          Create New User
        </Button>
      </div>

      {/* Security Notice */}
      <Card className="border-l-4 border-l-red-500 bg-red-50/50">
        <CardContent className="pt-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            <div>
              <h3 className="font-semibold text-red-800">Security Notice</h3>
              <p className="text-red-700 text-sm">
                This page contains sensitive login credentials. Access is restricted to Super Admin only.
                Never share these credentials in unsecured communications.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create New User Modal */}
      {isCreating && (
        <Card className="border-2 border-blue-200 bg-blue-50/50">
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserPlus className="w-5 h-5 mr-2 text-blue-600" />
              Create New User Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="user@example.com"
                />
              </div>
              <div>
                <Label htmlFor="role">User Role</Label>
                <select
                  id="role"
                  className="w-full p-2 border rounded-lg"
                  value={newUser.role}
                  onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value as 'admin' | 'customer' }))}
                >
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={() => setIsCreating(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={createNewUser}
                className="bg-gradient-to-r from-green-600 to-emerald-600"
              >
                Create User
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Credentials List */}
      <div className="grid gap-4">
        {credentials.map((cred) => (
          <Card key={cred.id} className="overflow-hidden border-2 hover:border-blue-200 transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    cred.role === 'admin' 
                      ? 'bg-gradient-to-br from-blue-500 to-indigo-600' 
                      : 'bg-gradient-to-br from-green-500 to-emerald-600'
                  }`}>
                    {cred.role === 'admin' ? (
                      <Shield className="w-6 h-6 text-white" />
                    ) : (
                      <Key className="w-6 h-6 text-white" />
                    )}
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-gray-900">{cred.email}</h3>
                      <Badge 
                        variant={cred.role === 'admin' ? 'default' : 'secondary'}
                        className={cred.role === 'admin' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}
                      >
                        {cred.role === 'admin' ? 'Super Admin' : 'Customer'}
                      </Badge>
                      <Badge 
                        variant={cred.status === 'active' ? 'default' : 'destructive'}
                        className={cred.status === 'active' ? 'bg-green-100 text-green-800' : ''}
                      >
                        {cred.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                      <span>Created: {cred.createdAt}</span>
                      {cred.lastLogin && <span>Last Login: {cred.lastLogin}</span>}
                    </div>
                    
                    {cred.plantAccess && (
                      <div className="mt-2">
                        <span className="text-sm text-gray-600">Plant Access: </span>
                        <span className="text-sm font-medium">{cred.plantAccess.join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleUserStatus(cred.id)}
                    className={cred.status === 'active' ? 'hover:bg-red-50' : 'hover:bg-green-50'}
                  >
                    {cred.status === 'active' ? 'Disable' : 'Enable'}
                  </Button>
                </div>
              </div>

              {/* Password Section */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Label className="text-sm font-semibold text-gray-700">Password:</Label>
                    <div className="font-mono text-sm bg-white px-3 py-1 rounded border">
                      {showPasswords[cred.id] ? cred.password : '••••••••••••'}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => togglePasswordVisibility(cred.id)}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      {showPasswords[cred.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(cred.password, 'Password')}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => resetPassword(cred.id)}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-4 flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(cred.email, 'Email')}
                  className="text-xs"
                >
                  <Copy className="w-3 h-3 mr-1" />
                  Copy Email
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(`${cred.email}\n${cred.password}`, 'Credentials')}
                  className="text-xs"
                >
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Copy Both
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Instructions */}
      <Card className="bg-blue-50/50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800 flex items-center">
            <Lock className="w-5 h-5 mr-2" />
            Security Instructions
          </CardTitle>
        </CardHeader>
        <CardContent className="text-blue-700 space-y-2">
          <p className="text-sm">• Use the "Copy Both" button to safely share credentials with customers</p>
          <p className="text-sm">• Passwords are automatically generated with high security standards</p>
          <p className="text-sm">• Disable accounts immediately if security is compromised</p>
          <p className="text-sm">• Reset passwords regularly for enhanced security</p>
          <p className="text-sm">• Only share credentials through secure, encrypted channels</p>
        </CardContent>
      </Card>
    </div>
  );
}