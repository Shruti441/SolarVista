import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Eye, 
  Camera, 
  Plane, 
  Satellite, 
  AlertTriangle, 
  CheckCircle,
  Upload,
  Download,
  Scan,
  Target,
  Brain,
  Zap,
  Settings,
  BarChart3,
  TrendingUp,
  Clock
} from 'lucide-react';

export default function ComputerVision() {
  const [activeInspection, setActiveInspection] = useState<string>('drone');
  const [location, navigate] = useLocation();

  const inspectionStats = {
    totalInspections: 156,
    anomaliesDetected: 23,
    accuracyRate: 98.7,
    timesSaved: 47
  };

  const detectedAnomalies = [
    {
      id: '1',
      type: 'Hot Spot',
      severity: 'high',
      location: 'Panel Array A-12',
      confidence: 97.3,
      timestamp: '2 hours ago',
      status: 'under_review'
    },
    {
      id: '2', 
      type: 'Soiling',
      severity: 'medium',
      location: 'Panel Array B-8',
      confidence: 94.1,
      timestamp: '4 hours ago',
      status: 'maintenance_scheduled'
    },
    {
      id: '3',
      type: 'Physical Damage',
      severity: 'high',
      location: 'Panel Array C-15',
      confidence: 99.2,
      timestamp: '6 hours ago',
      status: 'resolved'
    },
    {
      id: '4',
      type: 'Shading',
      severity: 'low',
      location: 'Panel Array D-3',
      confidence: 91.8,
      timestamp: '8 hours ago',
      status: 'monitoring'
    }
  ];

  const inspectionTypes = [
    {
      id: 'drone',
      name: 'Drone Inspection',
      icon: Plane,
      description: 'Autonomous drone patrols with thermal imaging',
      frequency: 'Daily',
      coverage: '100%',
      accuracy: 98.7
    },
    {
      id: 'satellite',
      name: 'Satellite Monitoring',
      icon: Satellite,
      description: 'High-resolution satellite imagery analysis',
      frequency: 'Weekly',
      coverage: '100%',
      accuracy: 95.2
    },
    {
      id: 'fixed-camera',
      name: 'Fixed Cameras',
      icon: Camera,
      description: 'Permanent installation monitoring systems',
      frequency: 'Continuous',
      coverage: '75%',
      accuracy: 96.8
    }
  ];

  const visionMetrics = {
    panelsInspected: 12580,
    defectsIdentified: 234,
    falsePositiveRate: 1.3,
    processingSpeed: 145
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Eye className="w-8 h-8 text-purple-600" />
            Computer Vision AI
          </h2>
          <p className="text-muted-foreground">AI-powered visual inspection and anomaly detection for solar installations</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="w-4 h-4 mr-1" />
            System Active
          </Badge>
          <Button variant="outline" onClick={() => navigate('/dashboard/ai-automation')}>
            ← Back to AI Hub
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configure Vision
          </Button>
        </div>
      </div>

      {/* Inspection Stats */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Total Inspections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{inspectionStats.totalInspections}</div>
            <div className="flex items-center text-xs text-purple-600 mt-1">
              <Eye className="w-3 h-3 mr-1" />
              This Month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-800">Anomalies Detected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">{inspectionStats.anomaliesDetected}</div>
            <div className="flex items-center text-xs text-red-600 mt-1">
              <AlertTriangle className="w-3 h-3 mr-1" />
              Requires Attention
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Accuracy Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{inspectionStats.accuracyRate}%</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <Target className="w-3 h-3 mr-1" />
              Detection Accuracy
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Time Saved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{inspectionStats.timesSaved}h</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <Clock className="w-3 h-3 mr-1" />
              vs Manual Inspection
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="anomalies" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="anomalies">Anomaly Detection</TabsTrigger>
          <TabsTrigger value="inspection">Live Inspection</TabsTrigger>
          <TabsTrigger value="analytics">Vision Analytics</TabsTrigger>
          <TabsTrigger value="settings">AI Models</TabsTrigger>
        </TabsList>

        <TabsContent value="anomalies" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Detected Anomalies
                </CardTitle>
                <CardDescription>AI-identified issues requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {detectedAnomalies.map((anomaly) => (
                    <div key={anomaly.id} className="p-4 rounded-lg border bg-gray-50/50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <Badge variant={
                            anomaly.severity === 'high' ? 'destructive' :
                            anomaly.severity === 'medium' ? 'default' : 'secondary'
                          }>
                            {anomaly.type}
                          </Badge>
                          <span className="font-medium">{anomaly.location}</span>
                        </div>
                        <Badge variant="outline" className={
                          anomaly.status === 'resolved' ? 'text-green-600 border-green-200' :
                          anomaly.status === 'under_review' ? 'text-orange-600 border-orange-200' :
                          anomaly.status === 'maintenance_scheduled' ? 'text-blue-600 border-blue-200' :
                          'text-gray-600 border-gray-200'
                        }>
                          {anomaly.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Confidence: {anomaly.confidence}%</span>
                        <span className="text-muted-foreground">{anomaly.timestamp}</span>
                      </div>
                      <Progress value={anomaly.confidence} className="mt-2 h-1" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Detection Summary
                </CardTitle>
                <CardDescription>Anomaly breakdown by type</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Hot Spots</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">8</span>
                      <div className="w-16 h-2 bg-red-100 rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-red-500"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Soiling</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">12</span>
                      <div className="w-16 h-2 bg-yellow-100 rounded-full overflow-hidden">
                        <div className="w-4/5 h-full bg-yellow-500"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Physical Damage</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">2</span>
                      <div className="w-16 h-2 bg-red-100 rounded-full overflow-hidden">
                        <div className="w-1/4 h-full bg-red-500"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Shading</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">1</span>
                      <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="w-1/8 h-full bg-gray-500"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t">
                  <Button className="w-full" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="inspection" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            {inspectionTypes.map((type) => {
              const IconComponent = type.icon;
              return (
                <Card key={type.id} className={`cursor-pointer transition-all duration-200 ${
                  activeInspection === type.id ? 'ring-2 ring-purple-500 bg-purple-50' : 'hover:shadow-md'
                }`} onClick={() => setActiveInspection(type.id)}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-purple-100">
                        <IconComponent className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{type.name}</CardTitle>
                        <CardDescription>{type.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground">Frequency</div>
                          <div className="font-semibold">{type.frequency}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Coverage</div>
                          <div className="font-semibold">{type.coverage}</div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Accuracy</span>
                          <span>{type.accuracy}%</span>
                        </div>
                        <Progress value={type.accuracy} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scan className="w-5 h-5 text-green-600" />
                Live Inspection Feed
              </CardTitle>
              <CardDescription>Real-time computer vision analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 mb-3">Live inspection feed would appear here</p>
                  <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Images for Analysis
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Computer Vision Analytics</CardTitle>
              <CardDescription>Performance metrics and processing statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-4">
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <Eye className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">{visionMetrics.panelsInspected.toLocaleString()}</div>
                  <div className="text-sm text-blue-600">Panels Inspected</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-red-50 to-red-100">
                  <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-red-900">{visionMetrics.defectsIdentified}</div>
                  <div className="text-sm text-red-600">Defects Identified</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
                  <Target className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-900">{visionMetrics.falsePositiveRate}%</div>
                  <div className="text-sm text-green-600">False Positive Rate</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
                  <Zap className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-purple-900">{visionMetrics.processingSpeed}</div>
                  <div className="text-sm text-purple-600">Images/Minute</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-indigo-600" />
                AI Vision Models
              </CardTitle>
              <CardDescription>Computer vision model configuration and training</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold">Defect Detection Model</h4>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Version:</span>
                      <span>v2.3.1</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Accuracy:</span>
                      <span>98.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Training:</span>
                      <span>2 days ago</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold">Thermal Analysis Model</h4>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Version:</span>
                      <span>v1.8.4</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Accuracy:</span>
                      <span>96.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Training:</span>
                      <span>1 week ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}