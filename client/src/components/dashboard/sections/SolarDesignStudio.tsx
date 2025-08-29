import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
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
  Map as MapIcon
} from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';

interface DesignProject {
  id: string;
  name: string;
  client: string;
  status: 'draft' | 'in_review' | 'approved' | 'completed';
  capacity: number;
  estimatedCost: number;
  createdAt: Date;
  updatedAt: Date;
}

interface SiteData {
  address: string;
  coordinates: { lat: number; lng: number };
  roofArea: number;
  roofType: string;
  orientation: string;
  tilt: number;
  shadingFactors: string[];
  utilityRate: number;
  averageConsumption: number;
}

export default function SolarDesignStudio() {
  const [location, navigate] = useLocation();
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [designStep, setDesignStep] = useState(1);
  const [siteData, setSiteData] = useState<Partial<SiteData>>({});
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Sample design projects
  const designProjects: DesignProject[] = [
    {
      id: '1',
      name: 'Residential Solar - Sharma Residence',
      client: 'Mr. Rajesh Sharma',
      status: 'in_review',
      capacity: 5.5,
      estimatedCost: 275000,
      createdAt: new Date(Date.now() - 86400000 * 3),
      updatedAt: new Date(Date.now() - 86400000 * 1)
    },
    {
      id: '2',
      name: 'Commercial Solar - Tech Park Delhi',
      client: 'Delhi Tech Solutions Pvt Ltd',
      status: 'approved',
      capacity: 250,
      estimatedCost: 12500000,
      createdAt: new Date(Date.now() - 86400000 * 7),
      updatedAt: new Date(Date.now() - 86400000 * 2)
    },
    {
      id: '3',
      name: 'Industrial Solar - Manufacturing Unit',
      client: 'Industrial Manufacturing Co.',
      status: 'draft',
      capacity: 500,
      estimatedCost: 25000000,
      createdAt: new Date(Date.now() - 86400000 * 14),
      updatedAt: new Date(Date.now() - 86400000 * 5)
    }
  ];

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

  const handleNewDesign = () => {
    setActiveProject(null);
    setDesignStep(1);
    setSiteData({});
  };

  const calculateSystemMetrics = () => {
    const panelCount = Math.floor((siteData.roofArea || 0) / 2.2); // ~2.2 sq.m per panel
    const systemCapacity = panelCount * 0.44; // 440W panels
    const annualGeneration = systemCapacity * 1400; // ~1400 kWh/kW in India
    const annualSavings = annualGeneration * (siteData.utilityRate || 7); // ₹7 per kWh
    const systemCost = systemCapacity * 45000; // ₹45/W system cost
    const paybackPeriod = systemCost / annualSavings;

    return {
      panelCount,
      systemCapacity: systemCapacity.toFixed(2),
      annualGeneration: annualGeneration.toFixed(0),
      annualSavings: annualSavings.toFixed(0),
      systemCost: systemCost.toFixed(0),
      paybackPeriod: paybackPeriod.toFixed(1)
    };
  };

  const metrics = calculateSystemMetrics();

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
          <Button variant="outline" onClick={handleNewDesign}>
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
                Recent Design Projects
              </CardTitle>
              <CardDescription>Manage and track your solar design projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {designProjects.map((project) => (
                  <div key={project.id} className="p-4 rounded-lg border bg-gray-50/50 hover:bg-gray-100/50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-lg">{project.name}</h4>
                        <p className="text-sm text-muted-foreground">Client: {project.client}</p>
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
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Capacity:</span>
                        <div className="font-semibold">{project.capacity} kW</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Estimated Cost:</span>
                        <div className="font-semibold">₹{(project.estimatedCost / 100000).toFixed(1)}L</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Created:</span>
                        <div className="font-semibold">{project.createdAt.toLocaleDateString()}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Updated:</span>
                        <div className="font-semibold">{project.updatedAt.toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="new-design" className="space-y-6">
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
                features: ['3D Modeling', 'Shadow Simulation', 'Irradiance Maps']
              },
              {
                name: 'Electrical Design',
                description: 'Design DC/AC electrical systems and layouts',
                icon: Zap,
                color: 'blue',
                features: ['String Design', 'Conduit Routing', 'Protection Systems']
              },
              {
                name: 'Performance Modeling',
                description: 'Simulate energy production and performance',
                icon: TrendingUp,
                color: 'green',
                features: ['Weather Data', 'Degradation', 'Loss Analysis']
              },
              {
                name: 'Cost Calculator',
                description: 'Calculate system costs and ROI analysis',
                icon: Calculator,
                color: 'purple',
                features: ['Component Pricing', 'Installation Costs', 'Financial Modeling']
              },
              {
                name: 'Site Survey',
                description: 'Digital site assessment and documentation',
                icon: Camera,
                color: 'indigo',
                features: ['Photo Annotation', 'Measurements', 'Condition Assessment']
              },
              {
                name: 'Compliance Check',
                description: 'Verify design against local codes and standards',
                icon: Shield,
                color: 'red',
                features: ['Code Compliance', 'Safety Standards', 'Permit Requirements']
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
                  <Button className="w-full mt-4" variant="outline">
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
    </div>
  );
}