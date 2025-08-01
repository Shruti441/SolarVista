import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { 
  Building2,
  Plus,
  MapPin,
  Zap,
  Users,
  Settings,
  Database,
  Wifi,
  Activity,
  AlertTriangle,
  CheckCircle,
  Eye,
  EyeOff,
  Copy,
  Download,
  Upload,
  Globe,
  Server
} from 'lucide-react';

// Form schemas
const plantSchema = z.object({
  name: z.string().min(2, 'Plant name must be at least 2 characters'),
  location: z.string().min(5, 'Location must be at least 5 characters'),
  capacity: z.number().min(1, 'Capacity must be greater than 0'),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  timezone: z.string().min(1, 'Timezone is required'),
  description: z.string().optional(),
  commissionDate: z.string().min(1, 'Commission date is required'),
  plantType: z.enum(['utility', 'commercial', 'residential', 'industrial']),
  inverterBrand: z.string().min(1, 'Inverter brand is required'),
  inverterModel: z.string().min(1, 'Inverter model is required'),
  dataLoggerType: z.enum(['modbus-rtu', 'modbus-tcp', 'sunspec', 'iec61850', 'mqtt', 'http-api']),
  dataLoggerConfig: z.object({
    ipAddress: z.string().optional(),
    port: z.number().optional(),
    slaveId: z.number().optional(),
    baudRate: z.number().optional(),
    apiUrl: z.string().optional(),
    mqttBroker: z.string().optional(),
    mqttTopic: z.string().optional()
  }).optional()
});

const customerSchema = z.object({
  plantId: z.string().min(1, 'Plant selection is required'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  company: z.string().optional(),
  accessLevel: z.enum(['full', 'readonly', 'limited']),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  generatePassword: z.boolean().default(true),
  customPassword: z.string().optional()
});

interface Plant {
  id: string;
  name: string;
  location: string;
  capacity: number;
  latitude: number;
  longitude: number;
  status: 'online' | 'offline' | 'maintenance';
  currentPower: number;
  dailyEnergy: number;
  plantType: string;
  inverterBrand: string;
  dataLoggerType: string;
  dataLoggerStatus: 'connected' | 'disconnected' | 'error';
  customerId?: string;
  customerName?: string;
  commissionDate: string;
}

interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  plantId: string;
  plantName: string;
  accessLevel: string;
  createdAt: string;
  lastLogin?: string;
  status: 'active' | 'inactive' | 'suspended';
}

export default function PlantManagement() {
  const [showAddPlant, setShowAddPlant] = useState(false);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [generatedCredentials, setGeneratedCredentials] = useState<{username: string, password: string} | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch plants and customers
  const { data: plantsData, isLoading: plantsLoading } = useQuery({
    queryKey: ['/api/admin/plants'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/admin/plants', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    }
  });

  const { data: customersData, isLoading: customersLoading } = useQuery({
    queryKey: ['/api/admin/customers'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/admin/customers', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    }
  });

  // Plant form
  const plantForm = useForm<z.infer<typeof plantSchema>>({
    resolver: zodResolver(plantSchema),
    defaultValues: {
      plantType: 'commercial',
      dataLoggerType: 'modbus-tcp',
      capacity: 100,
      latitude: 28.6139,
      longitude: 77.2090,
      timezone: 'Asia/Kolkata'
    }
  });

  // Customer form
  const customerForm = useForm<z.infer<typeof customerSchema>>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      accessLevel: 'full',
      generatePassword: true
    }
  });

  // Add plant mutation
  const addPlantMutation = useMutation({
    mutationFn: async (data: z.infer<typeof plantSchema>) => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('POST', '/api/admin/plants', data, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Plant added successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/plants'] });
      setShowAddPlant(false);
      plantForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add plant",
        variant: "destructive",
      });
    }
  });

  // Add customer mutation
  const addCustomerMutation = useMutation({
    mutationFn: async (data: z.infer<typeof customerSchema>) => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('POST', '/api/admin/customers', data, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Success",
        description: "Customer account created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/customers'] });
      setGeneratedCredentials(data.credentials);
      setShowAddCustomer(false);
      customerForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create customer",
        variant: "destructive",
      });
    }
  });

  const onSubmitPlant = (data: z.infer<typeof plantSchema>) => {
    addPlantMutation.mutate(data);
  };

  const onSubmitCustomer = (data: z.infer<typeof customerSchema>) => {
    addCustomerMutation.mutate(data);
  };

  const copyCredentials = () => {
    if (generatedCredentials) {
      navigator.clipboard.writeText(`Username: ${generatedCredentials.username}\nPassword: ${generatedCredentials.password}`);
      toast({
        title: "Copied",
        description: "Credentials copied to clipboard",
      });
    }
  };

  if (plantsLoading || customersLoading) {
    return (
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold gradient-text-blue mb-2">Plant Management</h2>
          <p className="text-blue-600/80">Add plants and create customer accounts</p>
        </div>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="gradient-card-blue h-32"></Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const plants: Plant[] = plantsData?.plants || [];
  const customers: Customer[] = customersData?.customers || [];
  const unassignedPlants = plants.filter(p => !p.customerId);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold gradient-text-blue mb-2">Plant Management</h2>
          <p className="text-blue-600/80">Add plants and create customer accounts</p>
        </div>
        <div className="flex gap-3">
          <Dialog open={showAddPlant} onOpenChange={setShowAddPlant}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus size={16} className="mr-2" />
                Add Plant
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Solar Plant</DialogTitle>
              </DialogHeader>
              <Form {...plantForm}>
                <form onSubmit={plantForm.handleSubmit(onSubmitPlant)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={plantForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Plant Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Solar Plant Name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input placeholder="City, State, Country" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="capacity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Capacity (kW)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="100" 
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="plantType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Plant Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select plant type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="utility">Utility Scale</SelectItem>
                              <SelectItem value="commercial">Commercial</SelectItem>
                              <SelectItem value="industrial">Industrial</SelectItem>
                              <SelectItem value="residential">Residential</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="latitude"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Latitude</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              step="any"
                              placeholder="28.6139" 
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="longitude"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Longitude</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              step="any"
                              placeholder="77.2090" 
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="timezone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Timezone</FormLabel>
                          <FormControl>
                            <Input placeholder="Asia/Kolkata" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="commissionDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Commission Date</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="inverterBrand"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Inverter Brand</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select inverter brand" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="ABB">ABB</SelectItem>
                              <SelectItem value="SMA">SMA</SelectItem>
                              <SelectItem value="Fronius">Fronius</SelectItem>
                              <SelectItem value="Huawei">Huawei</SelectItem>
                              <SelectItem value="Sungrow">Sungrow</SelectItem>
                              <SelectItem value="GoodWe">GoodWe</SelectItem>
                              <SelectItem value="Growatt">Growatt</SelectItem>
                              <SelectItem value="Sofar">Sofar Solar</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="inverterModel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Inverter Model</FormLabel>
                          <FormControl>
                            <Input placeholder="Model number/name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={plantForm.control}
                      name="dataLoggerType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Data Logger Protocol</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select protocol" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="modbus-tcp">Modbus TCP</SelectItem>
                              <SelectItem value="modbus-rtu">Modbus RTU (RS485)</SelectItem>
                              <SelectItem value="sunspec">SunSpec</SelectItem>
                              <SelectItem value="iec61850">IEC 61850</SelectItem>
                              <SelectItem value="mqtt">MQTT</SelectItem>
                              <SelectItem value="http-api">HTTP API</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={plantForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description (Optional)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Additional details about the plant" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={() => setShowAddPlant(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={addPlantMutation.isPending}>
                      {addPlantMutation.isPending ? 'Adding...' : 'Add Plant'}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={showAddCustomer} onOpenChange={setShowAddCustomer}>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                <Users size={16} className="mr-2" />
                Add Customer
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Customer Account</DialogTitle>
              </DialogHeader>
              <Form {...customerForm}>
                <form onSubmit={customerForm.handleSubmit(onSubmitCustomer)} className="space-y-4">
                  <FormField
                    control={customerForm.control}
                    name="plantId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Assign Plant</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a plant" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {unassignedPlants.map((plant) => (
                              <SelectItem key={plant.id} value={plant.id}>
                                {plant.name} - {plant.location}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={customerForm.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={customerForm.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={customerForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={customerForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="+91 9876543210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={customerForm.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Company name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={customerForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Username</FormLabel>
                          <FormControl>
                            <Input placeholder="johndoe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={customerForm.control}
                      name="accessLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Access Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select access level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="full">Full Access</SelectItem>
                              <SelectItem value="readonly">Read Only</SelectItem>
                              <SelectItem value="limited">Limited Access</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={() => setShowAddCustomer(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={addCustomerMutation.isPending}>
                      {addCustomerMutation.isPending ? 'Creating...' : 'Create Account'}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Credentials Dialog */}
      {generatedCredentials && (
        <Dialog open={!!generatedCredentials} onOpenChange={() => setGeneratedCredentials(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Customer Account Created</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Customer account has been created successfully. Please share these credentials securely:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Username:</span>
                  <span className="font-mono">{generatedCredentials.username}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Password:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono">
                      {showPassword ? generatedCredentials.password : '••••••••'}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={copyCredentials}>
                  <Copy size={16} className="mr-2" />
                  Copy Credentials
                </Button>
                <Button onClick={() => setGeneratedCredentials(null)}>
                  Done
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="gradient-card-blue">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-blue-700 flex items-center gap-2">
              <Building2 size={16} />
              Total Plants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{plants.length}</div>
            <p className="text-xs text-blue-600 mt-1">{unassignedPlants.length} unassigned</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-green">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-green-700 flex items-center gap-2">
              <Users size={16} />
              Active Customers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{customers.length}</div>
            <p className="text-xs text-green-600 mt-1">With plant access</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-orange">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-orange-700 flex items-center gap-2">
              <Zap size={16} />
              Total Capacity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">
              {plants.reduce((sum, plant) => sum + plant.capacity, 0).toFixed(1)} kW
            </div>
            <p className="text-xs text-orange-600 mt-1">Installed capacity</p>
          </CardContent>
        </Card>

        <Card className="gradient-card-purple">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-purple-700 flex items-center gap-2">
              <Activity size={16} />
              Online Plants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">
              {plants.filter(p => p.status === 'online').length}
            </div>
            <p className="text-xs text-purple-600 mt-1">Currently active</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="plants" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="plants">Plants</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="integration">Data Integration</TabsTrigger>
        </TabsList>

        <TabsContent value="plants" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {plants.map((plant) => (
              <Card key={plant.id} className="gradient-card-blue">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-blue-900">{plant.name}</CardTitle>
                    <Badge className={
                      plant.status === 'online' ? 'badge-success' :
                      plant.status === 'offline' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }>
                      {plant.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-blue-700">
                    <MapPin size={14} />
                    {plant.location}
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-blue-600">Capacity:</span>
                      <span className="font-semibold ml-1 text-blue-900">{plant.capacity} kW</span>
                    </div>
                    <div>
                      <span className="text-blue-600">Current:</span>
                      <span className="font-semibold ml-1 text-blue-900">{plant.currentPower} kW</span>
                    </div>
                    <div>
                      <span className="text-blue-600">Type:</span>
                      <span className="font-semibold ml-1 text-blue-900">{plant.plantType}</span>
                    </div>
                    <div>
                      <span className="text-blue-600">Logger:</span>
                      <span className="font-semibold ml-1 text-blue-900">{plant.dataLoggerType}</span>
                    </div>
                  </div>
                  {plant.customerId ? (
                    <div className="pt-2 border-t border-blue-200">
                      <span className="text-xs text-blue-600">Assigned to: </span>
                      <span className="text-xs font-medium text-blue-800">{plant.customerName}</span>
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-blue-200">
                      <Badge className="bg-orange-100 text-orange-800">Unassigned</Badge>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      plant.dataLoggerStatus === 'connected' ? 'bg-green-500' :
                      plant.dataLoggerStatus === 'disconnected' ? 'bg-red-500' :
                      'bg-yellow-500'
                    }`}></div>
                    <span className="text-xs text-blue-600">
                      Data Logger: {plant.dataLoggerStatus}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <div className="space-y-4">
            {customers.map((customer) => (
              <Card key={customer.id} className="gradient-card-green">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-green-900">
                        {customer.firstName} {customer.lastName}
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm">
                        <div>
                          <span className="text-green-600">Email:</span>
                          <span className="font-medium ml-1 text-green-800">{customer.email}</span>
                        </div>
                        <div>
                          <span className="text-green-600">Username:</span>
                          <span className="font-medium ml-1 text-green-800">{customer.username}</span>
                        </div>
                        <div>
                          <span className="text-green-600">Plant:</span>
                          <span className="font-medium ml-1 text-green-800">{customer.plantName}</span>
                        </div>
                        <div>
                          <span className="text-green-600">Access:</span>
                          <span className="font-medium ml-1 text-green-800">{customer.accessLevel}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-green-600">
                        <span>Created: {new Date(customer.createdAt).toLocaleDateString()}</span>
                        {customer.lastLogin && (
                          <span>Last Login: {new Date(customer.lastLogin).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Badge className={
                        customer.status === 'active' ? 'badge-success' :
                        customer.status === 'inactive' ? 'bg-gray-100 text-gray-800' :
                        'bg-red-100 text-red-800'
                      }>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <Button size="sm" variant="outline">
                        Manage
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="integration" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="gradient-card-purple">
              <CardHeader>
                <CardTitle className="text-purple-900 flex items-center gap-2">
                  <Database size={20} />
                  Supported Data Loggers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-purple-900">Modbus TCP/RTU</h4>
                      <p className="text-sm text-purple-600">Industrial standard protocol</p>
                    </div>
                    <CheckCircle className="text-green-500" size={20} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-purple-900">SunSpec</h4>
                      <p className="text-sm text-purple-600">Solar industry standard</p>
                    </div>
                    <CheckCircle className="text-green-500" size={20} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-purple-900">IEC 61850</h4>
                      <p className="text-sm text-purple-600">Substation automation</p>
                    </div>
                    <CheckCircle className="text-green-500" size={20} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-purple-900">MQTT/HTTP API</h4>
                      <p className="text-sm text-purple-600">IoT and cloud integration</p>
                    </div>
                    <CheckCircle className="text-green-500" size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card-emerald">
              <CardHeader>
                <CardTitle className="text-emerald-900 flex items-center gap-2">
                  <Globe size={20} />
                  Global Accessibility
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-emerald-900">Cloud-Based</h4>
                      <p className="text-sm text-emerald-600">Access from anywhere</p>
                    </div>
                    <CheckCircle className="text-green-500" size={20} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-emerald-900">Multi-Platform</h4>
                      <p className="text-sm text-emerald-600">Web, mobile, desktop</p>
                    </div>
                    <CheckCircle className="text-green-500" size={20} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-emerald-900">SCADA Integration</h4>
                      <p className="text-sm text-emerald-600">Enterprise compatibility</p>
                    </div>
                    <CheckCircle className="text-green-500" size={20} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-emerald-900">Real-time Data</h4>
                      <p className="text-sm text-emerald-600">Live monitoring</p>
                    </div>
                    <CheckCircle className="text-green-500" size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="gradient-card-blue">
            <CardHeader>
              <CardTitle className="text-blue-900 flex items-center gap-2">
                <Server size={20} />
                Integration Guide
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-blue-900 mb-3">Quick Setup Steps:</h4>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-blue-700">
                    <li>Add your solar plant using the "Add Plant" button</li>
                    <li>Configure data logger settings (IP, protocol, credentials)</li>
                    <li>Test the connection using our validation tools</li>
                    <li>Create customer accounts and assign plant access</li>
                    <li>Monitor real-time data and performance metrics</li>
                  </ol>
                </div>
                <div className="flex gap-3">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Download size={16} className="mr-2" />
                    Integration Manual
                  </Button>
                  <Button variant="outline">
                    <Upload size={16} className="mr-2" />
                    Test Connection
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}