import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { 
  Plus, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Building,
  Key,
  Eye,
  EyeOff,
  Edit3,
  Trash2,
  Factory,
  Shield,
  CheckCircle,
  XCircle,
  UserPlus,
  Settings
} from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  company?: string;
  address?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
  assignedPlants: string[];
}

interface Plant {
  id: string;
  name: string;
  location: string;
  capacity: string;
  status: string;
}

interface CustomerFormData {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  company: string;
  address: string;
  plantIds: string[];
}

export default function CustomerManagement() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    email: '',
    password: '',
    phoneNumber: '',
    company: '',
    address: '',
    plantIds: []
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch customers
  const { data: customers, isLoading } = useQuery({
    queryKey: ['/api/customers'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/customers', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    }
  });

  // Fetch all plants for assignment
  const { data: plants } = useQuery({
    queryKey: ['/api/plants/all'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/plants/all', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    }
  });

  // Generate secure password
  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedPassword(password);
    setFormData({ ...formData, password });
    return password;
  };

  // Create customer mutation
  const createCustomerMutation = useMutation({
    mutationFn: async (data: CustomerFormData) => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('POST', '/api/customers', data, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    onSuccess: (response) => {
      toast({
        title: "Customer Created Successfully",
        description: `Login credentials for ${response.customer.name}:\nEmail: ${response.customer.email}\nPassword: ${response.generatedPassword}`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/customers'] });
      setCreateDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      toast({
        title: "Error Creating Customer",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  // Update customer mutation
  const updateCustomerMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<CustomerFormData> }) => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('PUT', `/api/customers/${id}`, data, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Customer Updated Successfully",
        description: "Customer information has been updated.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/customers'] });
      setEditDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      toast({
        title: "Error Updating Customer",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  // Toggle customer active status
  const toggleCustomerStatusMutation = useMutation({
    mutationFn: async ({ id, isActive }: { id: string; isActive: boolean }) => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('PUT', `/api/customers/${id}/status`, { isActive }, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Customer Status Updated",
        description: "Customer access status has been changed.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/customers'] });
    }
  });

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      phoneNumber: '',
      company: '',
      address: '',
      plantIds: []
    });
    setGeneratedPassword('');
    setSelectedCustomer(null);
  };

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      password: '',
      phoneNumber: customer.phoneNumber || '',
      company: customer.company || '',
      address: customer.address || '',
      plantIds: customer.assignedPlants
    });
    setEditDialogOpen(true);
  };

  const handlePlantSelection = (plantId: string, selected: boolean) => {
    if (selected) {
      setFormData({
        ...formData,
        plantIds: [...formData.plantIds, plantId]
      });
    } else {
      setFormData({
        ...formData,
        plantIds: formData.plantIds.filter(id => id !== plantId)
      });
    }
  };

  const getPlantNames = (plantIds: string[]) => {
    if (!plants) return 'Loading...';
    return plantIds.map(id => {
      const plant = plants.find((p: Plant) => p.id === id);
      return plant ? plant.name : 'Unknown Plant';
    }).join(', ');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
          <p className="text-gray-600">Manage customer accounts and plant access</p>
        </div>
        
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <UserPlus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Customer</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              createCustomerMutation.mutate(formData);
            }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="mt-1"
                  rows={2}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label>Password</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={generatePassword}
                  >
                    <Key className="w-3 h-3 mr-1" />
                    Generate
                  </Button>
                </div>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
                {generatedPassword && (
                  <p className="text-sm text-green-600 mt-1">
                    Generated password - please save this securely!
                  </p>
                )}
              </div>

              <div>
                <Label>Assigned Plants</Label>
                <div className="mt-2 space-y-2 max-h-48 overflow-y-auto border rounded-lg p-3">
                  {plants?.map((plant: Plant) => (
                    <div key={plant.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Factory className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="font-medium">{plant.name}</p>
                          <p className="text-sm text-gray-500">{plant.location} • {plant.capacity} kW</p>
                        </div>
                      </div>
                      <Switch
                        checked={formData.plantIds.includes(plant.id)}
                        onCheckedChange={(checked) => handlePlantSelection(plant.id, checked)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCreateDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createCustomerMutation.isPending}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {createCustomerMutation.isPending ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  ) : (
                    <UserPlus className="w-4 h-4 mr-2" />
                  )}
                  Create Customer
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Customer List */}
      <div className="grid gap-4">
        {customers?.map((customer: Customer) => (
          <Card key={customer.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{customer.name}</h3>
                      {customer.isActive ? (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-red-100 text-red-800">
                          <XCircle className="w-3 h-3 mr-1" />
                          Inactive
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {customer.email}
                      </span>
                      {customer.phoneNumber && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {customer.phoneNumber}
                        </span>
                      )}
                      {customer.company && (
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3" />
                          {customer.company}
                        </span>
                      )}
                    </div>
                    <div className="mt-2">
                      <p className="text-sm text-gray-600">
                        <Factory className="w-3 h-3 inline mr-1" />
                        Plants: {customer.assignedPlants.length > 0 ? getPlantNames(customer.assignedPlants) : 'No plants assigned'}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={customer.isActive}
                    onCheckedChange={(checked) => 
                      toggleCustomerStatusMutation.mutate({ id: customer.id, isActive: checked })
                    }
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(customer)}
                  >
                    <Edit3 className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Customer: {selectedCustomer?.name}</DialogTitle>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (selectedCustomer) {
              updateCustomerMutation.mutate({ id: selectedCustomer.id, data: formData });
            }
          }} className="space-y-4">
            {/* Same form fields as create dialog */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-name">Full Name *</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="edit-email">Email Address *</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-company">Company</Label>
                <Input
                  id="edit-company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="edit-phone">Phone Number</Label>
                <Input
                  id="edit-phone"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="edit-address">Address</Label>
              <Textarea
                id="edit-address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="mt-1"
                rows={2}
              />
            </div>

            <div>
              <Label>Assigned Plants</Label>
              <div className="mt-2 space-y-2 max-h-48 overflow-y-auto border rounded-lg p-3">
                {plants?.map((plant: Plant) => (
                  <div key={plant.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Factory className="w-4 h-4 text-blue-600" />
                      <div>
                        <p className="font-medium">{plant.name}</p>
                        <p className="text-sm text-gray-500">{plant.location} • {plant.capacity} kW</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.plantIds.includes(plant.id)}
                      onCheckedChange={(checked) => handlePlantSelection(plant.id, checked)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEditDialogOpen(false);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={updateCustomerMutation.isPending}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {updateCustomerMutation.isPending ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                ) : (
                  <Settings className="w-4 h-4 mr-2" />
                )}
                Update Customer
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}