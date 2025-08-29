import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  FileCheck, 
  Leaf, 
  Globe, 
  TrendingUp, 
  Download,
  Shield,
  Users,
  BarChart3,
  Target,
  Award,
  Calendar,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function ESGReporting() {
  const [reportPeriod, setReportPeriod] = useState<string>('annual');

  const esgMetrics = {
    esgScore: 87.3,
    environmentalScore: 92.1,
    socialScore: 84.7,
    governanceScore: 85.2,
    carbonOffsetTons: 15847,
    communityImpact: 95.2,
    complianceRate: 98.7
  };

  const sustainabilityData = [
    { quarter: 'Q1 2024', environmental: 89, social: 82, governance: 84, overall: 85 },
    { quarter: 'Q2 2024', environmental: 90, social: 83, governance: 85, overall: 86 },
    { quarter: 'Q3 2024', environmental: 91, social: 84, governance: 85, overall: 87 },
    { quarter: 'Q4 2024', environmental: 92, social: 85, governance: 85, overall: 87 }
  ];

  const impactCategories = [
    { name: 'Carbon Reduction', value: 35, color: '#10b981' },
    { name: 'Energy Access', value: 25, color: '#3b82f6' },
    { name: 'Job Creation', value: 20, color: '#f59e0b' },
    { name: 'Community Development', value: 20, color: '#8b5cf6' }
  ];

  const certifications = [
    {
      name: 'UN Global Compact',
      status: 'active',
      validUntil: '2025-12-31',
      score: 95.2
    },
    {
      name: 'GRI Standards',
      status: 'active', 
      validUntil: '2025-06-30',
      score: 92.8
    },
    {
      name: 'SASB Framework',
      status: 'active',
      validUntil: '2025-09-15',
      score: 89.7
    },
    {
      name: 'TCFD Recommendations',
      status: 'pending',
      validUntil: '2024-03-31',
      score: 87.3
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <FileCheck className="w-8 h-8 text-green-600" />
            ESG Reporting Suite
          </h2>
          <p className="text-muted-foreground">Automated sustainability reports for enterprise compliance and investor relations</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <Award className="w-4 h-4 mr-1" />
            ESG Score: {esgMetrics.esgScore}/100
          </Badge>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* ESG Overview Cards */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800 flex items-center gap-2">
              <Leaf className="w-4 h-4" />
              Environmental
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{esgMetrics.environmentalScore}</div>
            <Progress value={esgMetrics.environmentalScore} className="mt-2 h-2" />
            <div className="text-xs text-green-600 mt-1">Carbon Neutral Operations</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Social
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{esgMetrics.socialScore}</div>
            <Progress value={esgMetrics.socialScore} className="mt-2 h-2" />
            <div className="text-xs text-blue-600 mt-1">Community Impact</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Governance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{esgMetrics.governanceScore}</div>
            <Progress value={esgMetrics.governanceScore} className="mt-2 h-2" />
            <div className="text-xs text-purple-600 mt-1">Compliance & Ethics</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Overall ESG
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{esgMetrics.esgScore}</div>
            <Progress value={esgMetrics.esgScore} className="mt-2 h-2" />
            <div className="text-xs text-orange-600 mt-1">Industry Leading</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dashboard">ESG Dashboard</TabsTrigger>
          <TabsTrigger value="reports">Report Generation</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  ESG Performance Trends
                </CardTitle>
                <CardDescription>Quarterly sustainability metrics over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={sustainabilityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="quarter" />
                    <YAxis domain={[70, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="environmental" stroke="#10b981" strokeWidth={2} name="Environmental" />
                    <Line type="monotone" dataKey="social" stroke="#3b82f6" strokeWidth={2} name="Social" />
                    <Line type="monotone" dataKey="governance" stroke="#8b5cf6" strokeWidth={2} name="Governance" />
                    <Line type="monotone" dataKey="overall" stroke="#f59e0b" strokeWidth={3} name="Overall ESG" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-600" />
                  Impact Distribution
                </CardTitle>
                <CardDescription>Areas of social and environmental impact</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={impactCategories}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {impactCategories.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {impactCategories.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Metrics */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-emerald-900">
                      {esgMetrics.carbonOffsetTons.toLocaleString()}
                    </div>
                    <div className="text-sm text-emerald-600">Tons CO₂ Offset</div>
                  </div>
                  <Leaf className="w-8 h-8 text-emerald-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-blue-900">{esgMetrics.communityImpact}%</div>
                    <div className="text-sm text-blue-600">Community Impact Score</div>
                  </div>
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-purple-900">{esgMetrics.complianceRate}%</div>
                    <div className="text-sm text-purple-600">Compliance Rate</div>
                  </div>
                  <Shield className="w-8 h-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="certifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-gold-600" />
                ESG Certifications & Standards
              </CardTitle>
              <CardDescription>Current certifications and compliance status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {certifications.map((cert, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">{cert.name}</h4>
                        <Badge variant={cert.status === 'active' ? 'default' : 'secondary'}>
                          {cert.status === 'active' ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <AlertCircle className="w-3 h-3 mr-1" />
                          )}
                          {cert.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Score</span>
                          <span className="font-medium">{cert.score}%</span>
                        </div>
                        <Progress value={cert.score} className="h-2" />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Valid until</span>
                          <span>{cert.validUntil}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-blue-600" />
                Automated Report Generation
              </CardTitle>
              <CardDescription>Generate comprehensive ESG reports for stakeholders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <Button className="h-auto p-6 flex flex-col items-center gap-3" variant="outline">
                  <FileCheck className="w-8 h-8 text-green-600" />
                  <div className="text-center">
                    <div className="font-semibold">Sustainability Report</div>
                    <div className="text-sm text-muted-foreground">Annual comprehensive report</div>
                  </div>
                </Button>
                
                <Button className="h-auto p-6 flex flex-col items-center gap-3" variant="outline">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                  <div className="text-center">
                    <div className="font-semibold">Impact Assessment</div>
                    <div className="text-sm text-muted-foreground">Environmental & social impact</div>
                  </div>
                </Button>
                
                <Button className="h-auto p-6 flex flex-col items-center gap-3" variant="outline">
                  <Shield className="w-8 h-8 text-purple-600" />
                  <div className="text-center">
                    <div className="font-semibold">Compliance Report</div>
                    <div className="text-sm text-muted-foreground">Regulatory compliance status</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-600" />
                Compliance Tracking
              </CardTitle>
              <CardDescription>Monitor adherence to ESG standards and regulations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-900">98.7%</div>
                  <div className="text-sm text-green-600">Overall Compliance</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-900">12</div>
                  <div className="text-sm text-blue-600">Active Standards</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
                  <Award className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-purple-900">8</div>
                  <div className="text-sm text-purple-600">Certifications</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100">
                  <Target className="w-8 h-8 text-orange-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-orange-900">0</div>
                  <div className="text-sm text-orange-600">Violations</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}