import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  Bell, 
  Database, 
  Shield, 
  Zap, 
  Mail, 
  MessageSquare,
  Save,
  RefreshCw
} from 'lucide-react';

export default function Settings() {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      sms: false,
      criticalOnly: false,
      dailyReports: true,
      weeklyReports: true,
    },
    dataLogger: {
      pollingInterval: '5',
      dataRetention: '2',
      autoBackup: true,
      compressionEnabled: true,
    },
    security: {
      sessionTimeout: '24',
      passwordExpiry: '90',
      twoFactorAuth: false,
      loginAttempts: '5',
    },
    system: {
      timezone: 'Asia/Kolkata',
      language: 'en',
      dateFormat: 'DD/MM/YYYY',
      temperatureUnit: 'celsius',
    }
  });

  const handleSaveSettings = () => {
    // In a real implementation, this would save to the backend
    toast({
      title: "Settings saved",
      description: "Your settings have been updated successfully.",
    });
  };

  const handleResetSettings = () => {
    // Reset to default values
    toast({
      title: "Settings reset",
      description: "All settings have been reset to default values.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">System Settings</h2>
        <p className="text-gray-600">Configure system parameters and preferences</p>
      </div>

      <Tabs defaultValue="notifications" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="datalogger">Data Logger</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="solar-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="mr-2" size={20} />
                Alert Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Email Notifications</Label>
                  <p className="text-sm text-gray-600">Receive alerts via email</p>
                </div>
                <Switch 
                  checked={settings.notifications.email}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, email: checked }
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">SMS Alerts</Label>
                  <p className="text-sm text-gray-600">Receive critical alerts via SMS</p>
                </div>
                <Switch 
                  checked={settings.notifications.sms}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, sms: checked }
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Critical Alerts Only</Label>
                  <p className="text-sm text-gray-600">Only receive high priority alerts</p>
                </div>
                <Switch 
                  checked={settings.notifications.criticalOnly}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, criticalOnly: checked }
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Daily Reports</Label>
                  <p className="text-sm text-gray-600">Receive daily performance summaries</p>
                </div>
                <Switch 
                  checked={settings.notifications.dailyReports}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, dailyReports: checked }
                    }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Email Recipients</Label>
                <Textarea 
                  placeholder="Enter email addresses separated by commas"
                  className="min-h-[80px]"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="datalogger" className="space-y-6">
          <Card className="solar-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="mr-2" size={20} />
                Data Logger Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Polling Interval</Label>
                  <Select 
                    value={settings.dataLogger.pollingInterval}
                    onValueChange={(value) => 
                      setSettings(prev => ({
                        ...prev,
                        dataLogger: { ...prev.dataLogger, pollingInterval: value }
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 minute</SelectItem>
                      <SelectItem value="5">5 minutes</SelectItem>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Data Retention Period</Label>
                  <Select 
                    value={settings.dataLogger.dataRetention}
                    onValueChange={(value) => 
                      setSettings(prev => ({
                        ...prev,
                        dataLogger: { ...prev.dataLogger, dataRetention: value }
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 year</SelectItem>
                      <SelectItem value="2">2 years</SelectItem>
                      <SelectItem value="5">5 years</SelectItem>
                      <SelectItem value="10">10 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Automatic Backup</Label>
                  <p className="text-sm text-gray-600">Enable automatic data backup</p>
                </div>
                <Switch 
                  checked={settings.dataLogger.autoBackup}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({
                      ...prev,
                      dataLogger: { ...prev.dataLogger, autoBackup: checked }
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Data Compression</Label>
                  <p className="text-sm text-gray-600">Compress historical data to save storage</p>
                </div>
                <Switch 
                  checked={settings.dataLogger.compressionEnabled}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({
                      ...prev,
                      dataLogger: { ...prev.dataLogger, compressionEnabled: checked }
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="solar-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2" size={20} />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Session Timeout (hours)</Label>
                  <Input 
                    type="number" 
                    value={settings.security.sessionTimeout}
                    onChange={(e) => 
                      setSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, sessionTimeout: e.target.value }
                      }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Password Expiry (days)</Label>
                  <Input 
                    type="number" 
                    value={settings.security.passwordExpiry}
                    onChange={(e) => 
                      setSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, passwordExpiry: e.target.value }
                      }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Max Login Attempts</Label>
                  <Input 
                    type="number" 
                    value={settings.security.loginAttempts}
                    onChange={(e) => 
                      setSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, loginAttempts: e.target.value }
                      }))
                    }
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Two-Factor Authentication</Label>
                  <p className="text-sm text-gray-600">Require 2FA for all users</p>
                </div>
                <Switch 
                  checked={settings.security.twoFactorAuth}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({
                      ...prev,
                      security: { ...prev.security, twoFactorAuth: checked }
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <Card className="solar-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="mr-2" size={20} />
                System Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Timezone</Label>
                  <Select 
                    value={settings.system.timezone}
                    onValueChange={(value) => 
                      setSettings(prev => ({
                        ...prev,
                        system: { ...prev.system, timezone: value }
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                      <SelectItem value="Europe/London">Europe/London (GMT)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Language</Label>
                  <Select 
                    value={settings.system.language}
                    onValueChange={(value) => 
                      setSettings(prev => ({
                        ...prev,
                        system: { ...prev.system, language: value }
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="hi">Hindi</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Date Format</Label>
                  <Select 
                    value={settings.system.dateFormat}
                    onValueChange={(value) => 
                      setSettings(prev => ({
                        ...prev,
                        system: { ...prev.system, dateFormat: value }
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Temperature Unit</Label>
                  <Select 
                    value={settings.system.temperatureUnit}
                    onValueChange={(value) => 
                      setSettings(prev => ({
                        ...prev,
                        system: { ...prev.system, temperatureUnit: value }
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="celsius">Celsius (°C)</SelectItem>
                      <SelectItem value="fahrenheit">Fahrenheit (°F)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline" onClick={handleResetSettings}>
          <RefreshCw className="mr-2" size={16} />
          Reset to Defaults
        </Button>
        <Button onClick={handleSaveSettings} className="hover:bg-blue-700" style={{ backgroundColor: 'hsl(var(--volttera-blue))' }}>
          <Save className="mr-2" size={16} />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
