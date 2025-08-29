import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { 
  PenTool, 
  Ruler, 
  Calculator, 
  MapPin, 
  Sun, 
  Zap, 
  DollarSign,
  FileText,
  Download,
  Upload,
  Eye,
  Settings,
  Users,
  Building,
  Gauge,
  TrendingUp,
  Battery,
  Shield,
  CheckCircle,
  AlertTriangle,
  Layers,
  Grid,
  RotateCcw,
  Save,
  Share2,
  Printer,
  Camera,
  Map as MapIcon,
  Loader2,
  X,
  Play,
  BarChart3,
  Wrench,
  Clock
} from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface DesignProject {
  id: string;
  name: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  status: 'draft' | 'in_review' | 'approved' | 'completed';
  designStep: number;
  siteData?: any;
  systemData?: any;
  performanceData?: any;
  financialData?: any;
  proposalData?: any;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

interface SiteData {
  address: string;
  coordinates?: { lat: number; lng: number };
  roofArea: number;
  roofType: string;
  orientation: string;
  tilt?: number;
  shadingFactors?: string[];
  utilityRate: number;
  averageConsumption: number;
}

interface SystemData {
  panelType: string;
  panelCount: number;
  inverterType: string;
  systemCapacity: number;
  dcToAcRatio: number;
  tiltAngle: number;
  azimuthAngle: number;
}

// Form schemas
const siteDataSchema = z.object({
  address: z.string().min(1, 'Address is required'),
  roofArea: z.number().min(1, 'Roof area must be greater than 0'),
  roofType: z.string().min(1, 'Roof type is required'),
  orientation: z.string().min(1, 'Orientation is required'),
  averageConsumption: z.number().min(1, 'Consumption must be greater than 0'),
  utilityRate: z.number().min(0.1, 'Utility rate must be greater than 0'),
});

const newProjectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  clientName: z.string().min(1, 'Client name is required'),
  clientEmail: z.string().email('Valid email required').optional().or(z.literal('')),
  clientPhone: z.string().optional(),
});

export default function SolarDesignStudio() {
  const [location, navigate] = useLocation();
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [designStep, setDesignStep] = useState(1);
  const [siteData, setSiteData] = useState<Partial<SiteData>>({});
  const [systemData, setSystemData] = useState<Partial<SystemData>>({});
  const [activeTab, setActiveTab] = useState('projects');
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [toolResults, setToolResults] = useState<any>({});
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Forms
  const siteForm = useForm<z.infer<typeof siteDataSchema>>({
    resolver: zodResolver(siteDataSchema),
    defaultValues: {
      address: '',
      roofArea: 0,
      roofType: '',
      orientation: '',
      averageConsumption: 0,
      utilityRate: 7.5,
    },
  });

  const newProjectForm = useForm<z.infer<typeof newProjectSchema>>({
    resolver: zodResolver(newProjectSchema),
    defaultValues: {
      name: '',
      clientName: '',
      clientEmail: '',
      clientPhone: '',
    },
  });

  // Queries
  const { data: designProjects = [], isLoading: loadingProjects } = useQuery({
    queryKey: ['/api/design-projects'],
    enabled: true,
  });

  const { data: designTemplates = [] } = useQuery({
    queryKey: ['/api/design-templates'],
    enabled: true,
  });

  // Mutations
  const createProjectMutation = useMutation({
    mutationFn: (data: any) => {
      return fetch('/api/design-projects', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify(data),
      }).then(res => res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/design-projects'] });
      toast({
        title: 'Success',
        description: 'Design project created successfully',
      });
      setActiveTab('new-design');
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create project',
        variant: 'destructive',
      });
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => {
      return fetch(`/api/design-projects/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify(data),
      }).then(res => res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/design-projects'] });
      toast({
        title: 'Success',
        description: 'Project updated successfully',
      });
    },
  });

  // Functions
  const handleNewProject = () => {
    setActiveProject(null);
    setDesignStep(1);
    setSiteData({});
    setSystemData({});
    newProjectForm.reset();
    siteForm.reset();
    setActiveTab('new-design');
  };

  const onCreateProject = (data: z.infer<typeof newProjectSchema>) => {
    createProjectMutation.mutate({
      ...data,
      status: 'draft',
      designStep: 1,
      siteData: {},
      systemData: {},
    });
  };

  const onSaveSiteData = (data: z.infer<typeof siteDataSchema>) => {
    setSiteData(data);
    if (activeProject) {
      updateProjectMutation.mutate({
        id: activeProject,
        data: {
          siteData: data,
          designStep: Math.max(designStep, 2),
        },
      });
    }
    setDesignStep(2);
    toast({
      title: 'Site Data Saved',
      description: 'Site analysis data has been saved successfully',
    });
  };

  const calculatePanelLayout = () => {
    const roofArea = siteForm.getValues('roofArea') || siteData.roofArea || 0;
    const panelArea = 2.2; // sq.m per panel
    const utilization = 0.85; // 85% roof utilization
    return Math.floor((roofArea * utilization) / panelArea);
  };

  const calculateSystemCapacity = () => {
    const panelCount = calculatePanelLayout();
    const panelWattage = 440; // 440W panels
    return (panelCount * panelWattage) / 1000; // in kW
  };

  const calculateFinancials = () => {
    const systemCapacity = calculateSystemCapacity();
    const costPerWatt = 45; // ₹45/W system cost
    const systemCost = systemCapacity * 1000 * costPerWatt;
    const annualGeneration = systemCapacity * 1400; // 1400 kWh/kW/year
    const utilityRate = siteForm.getValues('utilityRate') || siteData.utilityRate || 7.5;
    const annualSavings = annualGeneration * utilityRate;
    const paybackPeriod = systemCost / annualSavings;
    
    return {
      systemCost,
      annualGeneration,
      annualSavings,
      paybackPeriod,
      monthlyGeneration: annualGeneration / 12,
      monthlySavings: annualSavings / 12,
      roi: (annualSavings / systemCost) * 100,
    };
  };

  const generateProposal = () => {
    const systemMetrics = {
      panelCount: calculatePanelLayout(),
      systemCapacity: calculateSystemCapacity(),
      ...calculateFinancials(),
    };
    
    // In a real implementation, this would generate a PDF
    toast({
      title: 'Proposal Generated',
      description: `Professional proposal ready for ${siteForm.getValues('address') || 'client'}`,
    });
    
    return systemMetrics;
  };

  // Tool Functions
  const runShadingAnalysis = (params: any) => {
    const { timeOfDay, season, tiltAngle, obstacles } = params;
    
    // Simulate shading analysis calculation
    const shadowLoss = obstacles ? Math.random() * 15 + 5 : Math.random() * 5; // 5-20% loss with obstacles, 0-5% without
    const optimalTilt = 15 + Math.random() * 10; // 15-25 degrees optimal for most Indian locations
    const irradianceReduction = shadowLoss * 0.6; // Approximate irradiance reduction
    
    const results = {
      shadowLoss: shadowLoss.toFixed(1),
      optimalTilt: optimalTilt.toFixed(1),
      irradianceReduction: irradianceReduction.toFixed(1),
      recommendations: [
        `Optimal tilt angle: ${optimalTilt.toFixed(0)}°`,
        `Expected shadow loss: ${shadowLoss.toFixed(1)}%`,
        shadowLoss > 10 ? 'Consider removing nearby obstacles' : 'Minimal shading impact detected',
        'Use micro-inverters for partial shading areas'
      ]
    };
    
    setToolResults(prev => ({ ...prev, shadingAnalysis: results }));
    return results;
  };

  const runElectricalDesign = (params: any) => {
    const { systemCapacity, inverterType, stringVoltage } = params;
    
    const panelVoltage = 37; // Typical 440W panel voltage
    const panelsPerString = Math.floor(stringVoltage / panelVoltage);
    const totalPanels = calculatePanelLayout();
    const numberOfStrings = Math.ceil(totalPanels / panelsPerString);
    const inverterCount = Math.ceil(systemCapacity / 50); // Assuming 50kW inverters
    
    const results = {
      panelsPerString,
      numberOfStrings,
      inverterCount,
      stringCurrent: '12.2A',
      systemVoltage: `${stringVoltage}V DC`,
      cablingLength: `${numberOfStrings * 25}m`,
      protectionDevices: [
        `DC Disconnect: ${numberOfStrings} units`,
        `AC Disconnect: ${inverterCount} units`,
        `Surge Protectors: ${inverterCount} units`,
        `Monitoring System: 1 unit`
      ]
    };
    
    setToolResults(prev => ({ ...prev, electricalDesign: results }));
    return results;
  };

  const runPerformanceModeling = (params: any) => {
    const { weatherRegion, degradationRate, soilingLoss } = params;
    
    const baseGeneration = calculateSystemCapacity() * 1400; // kWh/year
    const weatherFactor = weatherRegion === 'high' ? 1.1 : weatherRegion === 'low' ? 0.9 : 1.0;
    const degradationFactor = (100 - degradationRate) / 100;
    const soilingFactor = (100 - soilingLoss) / 100;
    
    const adjustedGeneration = baseGeneration * weatherFactor * degradationFactor * soilingFactor;
    const performanceRatio = 85 - degradationRate - soilingLoss;
    
    const results = {
      annualGeneration: adjustedGeneration.toFixed(0),
      performanceRatio: performanceRatio.toFixed(1),
      weatherFactor: (weatherFactor * 100).toFixed(0),
      firstYearGeneration: adjustedGeneration.toFixed(0),
      year25Generation: (adjustedGeneration * Math.pow(degradationFactor, 25)).toFixed(0),
      lifetimeGeneration: (adjustedGeneration * 25 * 0.9).toFixed(0)
    };
    
    setToolResults(prev => ({ ...prev, performanceModeling: results }));
    return results;
  };

  const designStats = {
    totalProjects: 47,
    activeDesigns: 12,
    approvedProjects: 28,
    totalCapacity: 2847.5,
    avgSystemSize: 60.6,
    clientSatisfaction: 98.2
  };

  const panelTypes = [
    { name: 'Monocrystalline 440W', efficiency: 21.2, cost: 18500 },
    { name: 'Polycrystalline 335W', efficiency: 17.8, cost: 14200 },
    { name: 'Bifacial 450W', efficiency: 22.1, cost: 21000 },
    { name: 'Thin Film 280W', efficiency: 13.5, cost: 11800 }
  ];

  const inverterTypes = [
    { name: 'String Inverter 50kW', efficiency: 98.2, cost: 185000 },
    { name: 'Central Inverter 100kW', efficiency: 98.8, cost: 320000 },
    { name: 'Micro Inverter 300W', efficiency: 96.5, cost: 8500 },
    { name: 'Power Optimizer 400W', efficiency: 99.5, cost: 12000 }
  ];

  const metrics = {
    panelCount: calculatePanelLayout(),
    systemCapacity: calculateSystemCapacity().toFixed(2),
    annualGeneration: calculateFinancials().annualGeneration.toFixed(0),
    annualSavings: calculateFinancials().annualSavings.toFixed(0),
    systemCost: calculateFinancials().systemCost.toFixed(0),
    paybackPeriod: calculateFinancials().paybackPeriod.toFixed(1),
    monthlyGeneration: calculateFinancials().monthlyGeneration.toFixed(0),
    monthlySavings: calculateFinancials().monthlySavings.toFixed(0),
    roi: calculateFinancials().roi.toFixed(1),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <PenTool className="w-8 h-8 text-blue-600" />
            Solar Design Studio
          </h2>
          <p className="text-muted-foreground">Professional solar system design and client proposal generation</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={handleNewProject}>
            <PenTool className="w-4 h-4 mr-2" />
            New Design
          </Button>
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Import Site Data
          </Button>
          <Button>
            <FileText className="w-4 h-4 mr-2" />
            Generate Proposal
          </Button>
        </div>
      </div>

      {/* Design Stats */}
      <div className="grid gap-6 md:grid-cols-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Total Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{designStats.totalProjects}</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <FileText className="w-3 h-3 mr-1" />
              All Time
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Active Designs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{designStats.activeDesigns}</div>
            <div className="flex items-center text-xs text-orange-600 mt-1">
              <PenTool className="w-3 h-3 mr-1" />
              In Progress
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{designStats.approvedProjects}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <CheckCircle className="w-3 h-3 mr-1" />
              Ready for EPC
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Total Capacity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{designStats.totalCapacity} MW</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <Zap className="w-3 h-3 mr-1" />
              Designed
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-indigo-800">Avg. System Size</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-indigo-900">{designStats.avgSystemSize} kW</div>
            <div className="flex items-center text-xs text-indigo-600 mt-1">
              <Calculator className="w-3 h-3 mr-1" />
              Per Project
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-emerald-800">Client Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-900">{designStats.clientSatisfaction}%</div>
            <div className="flex items-center text-xs text-emerald-600 mt-1">
              <Users className="w-3 h-3 mr-1" />
              Rating
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="projects">Design Projects</TabsTrigger>
          <TabsTrigger value="new-design">New Design</TabsTrigger>
          <TabsTrigger value="tools">Design Tools</TabsTrigger>
          <TabsTrigger value="proposals">Proposals</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Design Projects
              </CardTitle>
              <CardDescription>Manage and track your solar design projects</CardDescription>
            </CardHeader>
            <CardContent>
              {loadingProjects ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="ml-2">Loading projects...</span>
                </div>
              ) : (!designProjects || (Array.isArray(designProjects) && designProjects.length === 0)) ? (
                <div className="text-center py-8">
                  <PenTool className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Design Projects</h3>
                  <p className="text-muted-foreground mb-4">Create your first solar design project to get started</p>
                  <Button onClick={handleNewProject}>
                    <PenTool className="w-4 h-4 mr-2" />
                    Create New Project
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {(designProjects as any[]).map((project: any) => (
                    <div key={project.id} className="p-4 rounded-lg border bg-gray-50/50 hover:bg-gray-100/50 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-lg">{project.name}</h4>
                          <p className="text-sm text-muted-foreground">Client: {project.clientName}</p>
                          {project.clientEmail && (
                            <p className="text-xs text-muted-foreground">{project.clientEmail}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant={
                            project.status === 'approved' ? 'default' :
                            project.status === 'in_review' ? 'secondary' :
                            project.status === 'completed' ? 'default' : 'outline'
                          } className={
                            project.status === 'approved' ? 'bg-green-100 text-green-800' :
                            project.status === 'in_review' ? 'bg-orange-100 text-orange-800' :
                            project.status === 'completed' ? 'bg-blue-100 text-blue-800' : ''
                          }>
                            {project.status.replace('_', ' ')}
                          </Badge>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => {
                              setActiveProject(project.id);
                              setDesignStep(project.designStep || 1);
                              setSiteData(project.siteData || {});
                              setSystemData(project.systemData || {});
                              setActiveTab('new-design');
                            }}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Design Step:</span>
                          <div className="font-semibold">Step {project.designStep || 1} of 5</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status:</span>
                          <div className="font-semibold capitalize">{project.status}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Created:</span>
                          <div className="font-semibold">{new Date(project.createdAt).toLocaleDateString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Updated:</span>
                          <div className="font-semibold">{new Date(project.updatedAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="new-design" className="space-y-6">
          {!activeProject && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="w-5 h-5 text-blue-600" />
                  Create New Design Project
                </CardTitle>
                <CardDescription>Start a new solar design project for your client</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...newProjectForm}>
                  <form onSubmit={newProjectForm.handleSubmit(onCreateProject)} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <FormField
                        control={newProjectForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Project Name</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Residential Solar - Mumbai" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={newProjectForm.control}
                        name="clientName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Client Name</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Mr. Rajesh Sharma" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={newProjectForm.control}
                        name="clientEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Client Email (Optional)</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="client@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={newProjectForm.control}
                        name="clientPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Client Phone (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 9876543210" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <Button type="submit" disabled={createProjectMutation.isPending}>
                      {createProjectMutation.isPending ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <PenTool className="w-4 h-4 mr-2" />
                      )}
                      Create Project
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}

          {activeProject && (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Design Wizard */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="w-5 h-5 text-blue-600" />
                  Solar System Design Wizard
                </CardTitle>
                <CardDescription>Step-by-step professional solar design process</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Progress Steps */}
                <div className="flex items-center space-x-4">
                  {[
                    { step: 1, title: 'Site Analysis', icon: MapPin },
                    { step: 2, title: 'System Design', icon: Grid },
                    { step: 3, title: 'Performance', icon: TrendingUp },
                    { step: 4, title: 'Financials', icon: DollarSign },
                    { step: 5, title: 'Proposal', icon: FileText }
                  ].map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <div key={item.step} className={`flex items-center ${item.step < 5 ? 'flex-1' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          designStep >= item.step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {designStep > item.step ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <IconComponent className="w-4 h-4" />
                          )}
                        </div>
                        {item.step < 5 && (
                          <div className={`flex-1 h-1 mx-2 ${
                            designStep > item.step ? 'bg-blue-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Step Content */}
                {designStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Site Analysis & Assessment</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="address">Site Address</Label>
                        <Input
                          id="address"
                          placeholder="Enter complete address"
                          value={siteData.address || ''}
                          onChange={(e) => setSiteData(prev => ({ ...prev, address: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="roofArea">Available Roof Area (sq.m)</Label>
                        <Input
                          id="roofArea"
                          type="number"
                          placeholder="e.g., 200"
                          value={siteData.roofArea || ''}
                          onChange={(e) => setSiteData(prev => ({ ...prev, roofArea: parseFloat(e.target.value) }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="roofType">Roof Type</Label>
                        <Select value={siteData.roofType || ''} onValueChange={(value) => setSiteData(prev => ({ ...prev, roofType: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select roof type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="concrete">Concrete Flat Roof</SelectItem>
                            <SelectItem value="metal">Metal Sheet Roof</SelectItem>
                            <SelectItem value="tile">Tile Roof</SelectItem>
                            <SelectItem value="ground">Ground Mounted</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="orientation">Roof Orientation</Label>
                        <Select value={siteData.orientation || ''} onValueChange={(value) => setSiteData(prev => ({ ...prev, orientation: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select orientation" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="south">South Facing</SelectItem>
                            <SelectItem value="southeast">South-East</SelectItem>
                            <SelectItem value="southwest">South-West</SelectItem>
                            <SelectItem value="east">East Facing</SelectItem>
                            <SelectItem value="west">West Facing</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="consumption">Monthly Consumption (kWh)</Label>
                        <Input
                          id="consumption"
                          type="number"
                          placeholder="e.g., 450"
                          value={siteData.averageConsumption || ''}
                          onChange={(e) => setSiteData(prev => ({ ...prev, averageConsumption: parseFloat(e.target.value) }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="utilityRate">Utility Rate (₹/kWh)</Label>
                        <Input
                          id="utilityRate"
                          type="number"
                          step="0.01"
                          placeholder="e.g., 7.50"
                          value={siteData.utilityRate || ''}
                          onChange={(e) => setSiteData(prev => ({ ...prev, utilityRate: parseFloat(e.target.value) }))}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {designStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">System Design & Configuration</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-4">
                        <h4 className="font-medium">Panel Selection</h4>
                        {panelTypes.map((panel, index) => (
                          <div key={index} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="font-medium">{panel.name}</div>
                            <div className="text-sm text-muted-foreground">
                              Efficiency: {panel.efficiency}% | Cost: ₹{panel.cost.toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-medium">Inverter Selection</h4>
                        {inverterTypes.map((inverter, index) => (
                          <div key={index} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="font-medium">{inverter.name}</div>
                            <div className="text-sm text-muted-foreground">
                              Efficiency: {inverter.efficiency}% | Cost: ₹{inverter.cost.toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setDesignStep(Math.max(1, designStep - 1))}
                    disabled={designStep === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={() => setDesignStep(Math.min(5, designStep + 1))}
                    disabled={designStep === 5}
                  >
                    Next Step
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Design Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-green-600" />
                  Design Summary
                </CardTitle>
                <CardDescription>Real-time calculations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Panel Count</span>
                    <span className="font-semibold">{metrics.panelCount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">System Capacity</span>
                    <span className="font-semibold">{metrics.systemCapacity} kW</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Annual Generation</span>
                    <span className="font-semibold">{metrics.annualGeneration} kWh</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Annual Savings</span>
                    <span className="font-semibold text-green-600">₹{parseFloat(metrics.annualSavings).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">System Cost</span>
                    <span className="font-semibold">₹{parseFloat(metrics.systemCost).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Payback Period</span>
                    <span className="font-semibold">{metrics.paybackPeriod} years</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button className="w-full" size="sm">
                    <Save className="w-4 h-4 mr-2" />
                    Save Design
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          )}
        </TabsContent>

        <TabsContent value="tools" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Design Tools */}
            {[
              {
                name: 'Shading Analysis',
                description: 'Analyze shadows and optimize panel placement',
                icon: Sun,
                color: 'orange',
                features: ['3D Modeling', 'Shadow Simulation', 'Irradiance Maps'],
                toolId: 'shading-analysis'
              },
              {
                name: 'Electrical Design',
                description: 'Design DC/AC electrical systems and layouts',
                icon: Zap,
                color: 'blue',
                features: ['String Design', 'Conduit Routing', 'Protection Systems'],
                toolId: 'electrical-design'
              },
              {
                name: 'Performance Modeling',
                description: 'Simulate energy production and performance',
                icon: TrendingUp,
                color: 'green',
                features: ['Weather Data', 'Degradation', 'Loss Analysis'],
                toolId: 'performance-modeling'
              },
              {
                name: 'Cost Calculator',
                description: 'Calculate system costs and ROI analysis',
                icon: Calculator,
                color: 'purple',
                features: ['Component Pricing', 'Installation Costs', 'Financial Modeling'],
                toolId: 'cost-calculator'
              },
              {
                name: 'Site Survey',
                description: 'Digital site assessment and documentation',
                icon: Camera,
                color: 'indigo',
                features: ['Photo Annotation', 'Measurements', 'Condition Assessment'],
                toolId: 'site-survey'
              },
              {
                name: 'Compliance Check',
                description: 'Verify design against local codes and standards',
                icon: Shield,
                color: 'red',
                features: ['Code Compliance', 'Safety Standards', 'Permit Requirements'],
                toolId: 'compliance-check'
              }
            ].map((tool, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-${tool.color}-100`}>
                      <tool.icon className={`w-5 h-5 text-${tool.color}-600`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{tool.name}</CardTitle>
                      <CardDescription>{tool.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {tool.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full mt-4" 
                    variant="outline"
                    onClick={() => setActiveTool(tool.toolId)}
                  >
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="proposals" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Professional Proposal Generation
              </CardTitle>
              <CardDescription>Create comprehensive client proposals and presentations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h4 className="font-medium">Proposal Components</h4>
                  <div className="space-y-3">
                    {[
                      'Executive Summary',
                      'Site Analysis Report',
                      'System Design Overview',
                      '3D Visualization',
                      'Performance Projections',
                      'Financial Analysis',
                      'ROI Calculations',
                      'Implementation Timeline',
                      'Warranty Information',
                      'Company Credentials'
                    ].map((component, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{component}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Export Options</h4>
                  <div className="grid gap-3">
                    <Button variant="outline" className="justify-start">
                      <Download className="w-4 h-4 mr-2" />
                      PDF Proposal
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Printer className="w-4 h-4 mr-2" />
                      Print-Ready Version
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Share2 className="w-4 h-4 mr-2" />
                      Interactive Presentation
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <FileText className="w-4 h-4 mr-2" />
                      Technical Specifications
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-900">Professional Features</span>
                </div>
                <div className="grid gap-2 md:grid-cols-2 text-sm text-blue-800">
                  <div>• Branded company templates</div>
                  <div>• Interactive 3D models</div>
                  <div>• Real satellite imagery</div>
                  <div>• Financial calculators</div>
                  <div>• Regulatory compliance</div>
                  <div>• Performance guarantees</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Tool Dialogs */}
      <Dialog open={activeTool === 'shading-analysis'} onOpenChange={() => setActiveTool(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sun className="w-5 h-5" />
              Shading Analysis Tool
            </DialogTitle>
            <DialogDescription>
              Analyze shadow patterns and optimize panel placement for maximum efficiency
            </DialogDescription>
          </DialogHeader>
          <ShadingAnalysisTool 
            onRunAnalysis={runShadingAnalysis} 
            results={toolResults.shadingAnalysis}
            systemData={siteData}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={activeTool === 'electrical-design'} onOpenChange={() => setActiveTool(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Electrical Design Tool
            </DialogTitle>
            <DialogDescription>
              Design DC/AC electrical systems and configure string layouts
            </DialogDescription>
          </DialogHeader>
          <ElectricalDesignTool 
            onRunDesign={runElectricalDesign} 
            results={toolResults.electricalDesign}
            systemCapacity={calculateSystemCapacity()}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={activeTool === 'performance-modeling'} onOpenChange={() => setActiveTool(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Performance Modeling Tool
            </DialogTitle>
            <DialogDescription>
              Model system performance under various conditions and scenarios
            </DialogDescription>
          </DialogHeader>
          <PerformanceModelingTool 
            onRunModeling={runPerformanceModeling} 
            results={toolResults.performanceModeling}
            baseGeneration={calculateSystemCapacity() * 1400}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={activeTool === 'cost-calculator'} onOpenChange={() => setActiveTool(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calculator className="w-5 h-5" />
              Cost Calculator Tool
            </DialogTitle>
            <DialogDescription>
              Calculate detailed system costs and financial projections
            </DialogDescription>
          </DialogHeader>
          <CostCalculatorTool 
            systemCapacity={calculateSystemCapacity()}
            financials={calculateFinancials()}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={activeTool === 'site-survey'} onOpenChange={() => setActiveTool(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Camera className="w-5 h-5" />
              Site Survey Tool
            </DialogTitle>
            <DialogDescription>
              Document site conditions and measurements
            </DialogDescription>
          </DialogHeader>
          <SiteSurveyTool siteData={siteData} />
        </DialogContent>
      </Dialog>

      <Dialog open={activeTool === 'compliance-check'} onOpenChange={() => setActiveTool(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Compliance Check Tool
            </DialogTitle>
            <DialogDescription>
              Verify design compliance with local codes and standards
            </DialogDescription>
          </DialogHeader>
          <ComplianceCheckTool systemData={{ ...siteData, ...systemData }} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Tool Components
function ShadingAnalysisTool({ onRunAnalysis, results, systemData }: any) {
  const [timeOfDay, setTimeOfDay] = useState(12);
  const [season, setSeason] = useState('summer');
  const [tiltAngle, setTiltAngle] = useState(15);
  const [obstacles, setObstacles] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const runAnalysis = async () => {
    setIsRunning(true);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
    onRunAnalysis({ timeOfDay, season, tiltAngle, obstacles });
    setIsRunning(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-semibold">Analysis Parameters</h3>
          
          <div className="space-y-2">
            <Label>Time of Day: {timeOfDay}:00</Label>
            <Slider
              value={[timeOfDay]}
              onValueChange={(value) => setTimeOfDay(value[0])}
              max={23}
              min={0}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label>Season</Label>
            <Select value={season} onValueChange={setSeason}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="summer">Summer</SelectItem>
                <SelectItem value="winter">Winter</SelectItem>
                <SelectItem value="monsoon">Monsoon</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Panel Tilt Angle: {tiltAngle}°</Label>
            <Slider
              value={[tiltAngle]}
              onValueChange={(value) => setTiltAngle(value[0])}
              max={60}
              min={0}
              step={1}
              className="w-full"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch checked={obstacles} onCheckedChange={setObstacles} />
            <Label>Include nearby obstacles</Label>
          </div>

          <Button onClick={runAnalysis} disabled={isRunning} className="w-full">
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Run Shading Analysis
              </>
            )}
          </Button>
        </div>

        {results && (
          <div className="space-y-4">
            <h3 className="font-semibold">Analysis Results</h3>
            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between">
                <span>Shadow Loss:</span>
                <span className="font-semibold">{results.shadowLoss}%</span>
              </div>
              <div className="flex justify-between">
                <span>Optimal Tilt:</span>
                <span className="font-semibold">{results.optimalTilt}°</span>
              </div>
              <div className="flex justify-between">
                <span>Irradiance Reduction:</span>
                <span className="font-semibold">{results.irradianceReduction}%</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Recommendations:</h4>
              {results.recommendations.map((rec: string, index: number) => (
                <div key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ElectricalDesignTool({ onRunDesign, results, systemCapacity }: any) {
  const [inverterType, setInverterType] = useState('string');
  const [stringVoltage, setStringVoltage] = useState(600);
  const [isRunning, setIsRunning] = useState(false);

  const runDesign = async () => {
    setIsRunning(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    onRunDesign({ systemCapacity, inverterType, stringVoltage });
    setIsRunning(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-semibold">Design Parameters</h3>
          
          <div className="space-y-2">
            <Label>System Capacity</Label>
            <Input value={`${systemCapacity.toFixed(2)} kW`} disabled />
          </div>

          <div className="space-y-2">
            <Label>Inverter Type</Label>
            <Select value={inverterType} onValueChange={setInverterType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="string">String Inverter</SelectItem>
                <SelectItem value="central">Central Inverter</SelectItem>
                <SelectItem value="micro">Micro Inverter</SelectItem>
                <SelectItem value="optimizer">Power Optimizer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>String Voltage: {stringVoltage}V</Label>
            <Slider
              value={[stringVoltage]}
              onValueChange={(value) => setStringVoltage(value[0])}
              max={1000}
              min={400}
              step={50}
              className="w-full"
            />
          </div>

          <Button onClick={runDesign} disabled={isRunning} className="w-full">
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Calculating...
              </>
            ) : (
              <>
                <Wrench className="w-4 h-4 mr-2" />
                Generate Electrical Design
              </>
            )}
          </Button>
        </div>

        {results && (
          <div className="space-y-4">
            <h3 className="font-semibold">Design Results</h3>
            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between">
                <span>Panels per String:</span>
                <span className="font-semibold">{results.panelsPerString}</span>
              </div>
              <div className="flex justify-between">
                <span>Number of Strings:</span>
                <span className="font-semibold">{results.numberOfStrings}</span>
              </div>
              <div className="flex justify-between">
                <span>Inverter Count:</span>
                <span className="font-semibold">{results.inverterCount}</span>
              </div>
              <div className="flex justify-between">
                <span>String Current:</span>
                <span className="font-semibold">{results.stringCurrent}</span>
              </div>
              <div className="flex justify-between">
                <span>Cabling Length:</span>
                <span className="font-semibold">{results.cablingLength}</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Protection Devices:</h4>
              {results.protectionDevices.map((device: string, index: number) => (
                <div key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <span>{device}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PerformanceModelingTool({ onRunModeling, results, baseGeneration }: any) {
  const [weatherRegion, setWeatherRegion] = useState('medium');
  const [degradationRate, setDegradationRate] = useState(0.5);
  const [soilingLoss, setSoilingLoss] = useState(3);
  const [isRunning, setIsRunning] = useState(false);

  const runModeling = async () => {
    setIsRunning(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    onRunModeling({ weatherRegion, degradationRate, soilingLoss });
    setIsRunning(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-semibold">Modeling Parameters</h3>
          
          <div className="space-y-2">
            <Label>Base Generation</Label>
            <Input value={`${baseGeneration.toFixed(0)} kWh/year`} disabled />
          </div>

          <div className="space-y-2">
            <Label>Weather Region</Label>
            <Select value={weatherRegion} onValueChange={setWeatherRegion}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High Irradiance (Rajasthan)</SelectItem>
                <SelectItem value="medium">Medium Irradiance (Maharashtra)</SelectItem>
                <SelectItem value="low">Low Irradiance (Kerala)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Annual Degradation: {degradationRate}%</Label>
            <Slider
              value={[degradationRate]}
              onValueChange={(value) => setDegradationRate(value[0])}
              max={1.0}
              min={0.3}
              step={0.1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label>Soiling Loss: {soilingLoss}%</Label>
            <Slider
              value={[soilingLoss]}
              onValueChange={(value) => setSoilingLoss(value[0])}
              max={10}
              min={1}
              step={0.5}
              className="w-full"
            />
          </div>

          <Button onClick={runModeling} disabled={isRunning} className="w-full">
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Modeling...
              </>
            ) : (
              <>
                <BarChart3 className="w-4 h-4 mr-2" />
                Run Performance Model
              </>
            )}
          </Button>
        </div>

        {results && (
          <div className="space-y-4">
            <h3 className="font-semibold">Performance Results</h3>
            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between">
                <span>Annual Generation:</span>
                <span className="font-semibold">{results.annualGeneration} kWh</span>
              </div>
              <div className="flex justify-between">
                <span>Performance Ratio:</span>
                <span className="font-semibold">{results.performanceRatio}%</span>
              </div>
              <div className="flex justify-between">
                <span>Weather Factor:</span>
                <span className="font-semibold">{results.weatherFactor}%</span>
              </div>
              <div className="flex justify-between">
                <span>Year 25 Generation:</span>
                <span className="font-semibold">{results.year25Generation} kWh</span>
              </div>
              <div className="flex justify-between">
                <span>Lifetime Generation:</span>
                <span className="font-semibold">{results.lifetimeGeneration} kWh</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CostCalculatorTool({ systemCapacity, financials }: any) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-semibold">System Costs</h3>
          <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between">
              <span>Panel Cost (₹20/W):</span>
              <span className="font-semibold">₹{(systemCapacity * 1000 * 20).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Inverter Cost:</span>
              <span className="font-semibold">₹{(systemCapacity * 1000 * 8).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Structure & Mounting:</span>
              <span className="font-semibold">₹{(systemCapacity * 1000 * 7).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Installation:</span>
              <span className="font-semibold">₹{(systemCapacity * 1000 * 10).toLocaleString()}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total System Cost:</span>
              <span>₹{financials.systemCost.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold">Financial Projections</h3>
          <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between">
              <span>Annual Savings:</span>
              <span className="font-semibold text-green-600">₹{financials.annualSavings.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Monthly Savings:</span>
              <span className="font-semibold">₹{financials.monthlySavings.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>ROI:</span>
              <span className="font-semibold">{financials.roi}%</span>
            </div>
            <div className="flex justify-between">
              <span>Payback Period:</span>
              <span className="font-semibold">{financials.paybackPeriod} years</span>
            </div>
            <div className="flex justify-between">
              <span>25-Year Savings:</span>
              <span className="font-semibold text-green-600">₹{(financials.annualSavings * 25).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SiteSurveyTool({ siteData }: any) {
  const [measurements, setMeasurements] = useState({ length: '', width: '', obstacles: '' });
  const [photos, setPhotos] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-semibold">Site Measurements</h3>
          <div className="space-y-3">
            <div className="space-y-2">
              <Label>Roof Length (m)</Label>
              <Input 
                value={measurements.length} 
                onChange={(e) => setMeasurements(prev => ({ ...prev, length: e.target.value }))}
                placeholder="e.g., 25"
              />
            </div>
            <div className="space-y-2">
              <Label>Roof Width (m)</Label>
              <Input 
                value={measurements.width} 
                onChange={(e) => setMeasurements(prev => ({ ...prev, width: e.target.value }))}
                placeholder="e.g., 15"
              />
            </div>
            <div className="space-y-2">
              <Label>Obstacles</Label>
              <Textarea 
                value={measurements.obstacles} 
                onChange={(e) => setMeasurements(prev => ({ ...prev, obstacles: e.target.value }))}
                placeholder="Describe any obstacles (chimneys, trees, etc.)"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold">Documentation</h3>
          <div className="space-y-3">
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
              <Camera className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-sm text-gray-600">Upload site photos</p>
              <Button variant="outline" size="sm" className="mt-2">
                Choose Files
              </Button>
            </div>
            <div className="space-y-2">
              <Label>Survey Notes</Label>
              <Textarea 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Additional observations and notes..."
                rows={4}
              />
            </div>
            <Button className="w-full">
              <Save className="w-4 h-4 mr-2" />
              Save Survey Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplianceCheckTool({ systemData }: any) {
  const [checklist, setChecklist] = useState({
    structuralLoad: false,
    fireSetbacks: false,
    electricalCodes: false,
    gridConnection: false,
    permits: false,
    safety: false
  });

  const handleCheck = (item: string) => {
    setChecklist(prev => ({ ...prev, [item]: !prev[item as keyof typeof prev] }));
  };

  const completionRate = Object.values(checklist).filter(Boolean).length / Object.keys(checklist).length * 100;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-semibold">Compliance Checklist</h3>
          <div className="space-y-3">
            {[
              { key: 'structuralLoad', label: 'Structural Load Assessment', desc: 'Roof can support additional load' },
              { key: 'fireSetbacks', label: 'Fire Safety Setbacks', desc: '3ft setbacks from roof edges' },
              { key: 'electricalCodes', label: 'Electrical Code Compliance', desc: 'NEC and local electrical codes' },
              { key: 'gridConnection', label: 'Grid Connection Standards', desc: 'Utility interconnection requirements' },
              { key: 'permits', label: 'Building Permits', desc: 'All required permits obtained' },
              { key: 'safety', label: 'Safety Standards', desc: 'OSHA and safety protocols' }
            ].map((item) => (
              <div key={item.key} className="flex items-start gap-3 p-3 border rounded-lg">
                <Switch 
                  checked={checklist[item.key as keyof typeof checklist]} 
                  onCheckedChange={() => handleCheck(item.key)}
                />
                <div className="flex-1">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold">Compliance Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Completion Rate:</span>
              <span className="font-semibold">{completionRate.toFixed(0)}%</span>
            </div>
            <Progress value={completionRate} className="w-full" />
            
            {completionRate === 100 ? (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-900">Ready for Permit Submission</span>
                </div>
                <p className="text-sm text-green-700 mt-1">
                  All compliance requirements have been verified. The design is ready for permit submission.
                </p>
              </div>
            ) : (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <span className="font-medium text-orange-900">Compliance Pending</span>
                </div>
                <p className="text-sm text-orange-700 mt-1">
                  Please complete all compliance checks before proceeding with permits.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}