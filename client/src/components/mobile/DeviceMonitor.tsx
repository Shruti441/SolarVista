import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Battery, 
  Signal, 
  Wifi, 
  WifiOff, 
  Smartphone, 
  Camera, 
  MapPin, 
  Compass,
  Thermometer,
  Gauge,
  HardDrive,
  Cpu,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface DeviceStatus {
  battery: {
    level: number;
    charging: boolean;
    chargingTime?: number;
    dischargingTime?: number;
  };
  network: {
    online: boolean;
    type: string;
    effectiveType: string;
    downlink: number;
    rtt: number;
  };
  location: {
    available: boolean;
    accuracy?: number;
    lat?: number;
    lng?: number;
    heading?: number;
    speed?: number;
  };
  camera: {
    available: boolean;
    permissions: 'granted' | 'denied' | 'prompt';
  };
  sensors: {
    accelerometer: boolean;
    gyroscope: boolean;
    magnetometer: boolean;
    ambientLight: boolean;
    proximity: boolean;
  };
  performance: {
    memoryUsage: number;
    cpuUsage: number;
    temperature?: number;
  };
  storage: {
    used: number;
    total: number;
    available: number;
  };
}

interface DeviceMonitorProps {
  onStatusChange?: (status: DeviceStatus) => void;
  showDetailedView?: boolean;
}

export function DeviceMonitor({ onStatusChange, showDetailedView = false }: DeviceMonitorProps) {
  const [deviceStatus, setDeviceStatus] = useState<DeviceStatus | null>(null);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  // Initialize device monitoring
  const initializeMonitoring = async () => {
    try {
      setIsMonitoring(true);
      const status = await gatherDeviceStatus();
      setDeviceStatus(status);
      setLastUpdate(new Date());
      onStatusChange?.(status);
    } catch (error) {
      console.error('Failed to initialize device monitoring:', error);
    }
  };

  // Gather comprehensive device status
  const gatherDeviceStatus = async (): Promise<DeviceStatus> => {
    const status: DeviceStatus = {
      battery: await getBatteryStatus(),
      network: getNetworkStatus(),
      location: await getLocationStatus(),
      camera: await getCameraStatus(),
      sensors: await getSensorStatus(),
      performance: await getPerformanceStatus(),
      storage: await getStorageStatus()
    };

    return status;
  };

  // Get battery status
  const getBatteryStatus = async () => {
    try {
      if ('getBattery' in navigator) {
        const battery = await (navigator as any).getBattery();
        return {
          level: Math.round(battery.level * 100),
          charging: battery.charging,
          chargingTime: battery.chargingTime === Infinity ? undefined : battery.chargingTime,
          dischargingTime: battery.dischargingTime === Infinity ? undefined : battery.dischargingTime
        };
      }
    } catch (error) {
      console.error('Battery API not available:', error);
    }
    
    // Fallback: simulate battery status
    return {
      level: 85,
      charging: false
    };
  };

  // Get network status
  const getNetworkStatus = () => {
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    
    return {
      online: navigator.onLine,
      type: connection?.type || 'unknown',
      effectiveType: connection?.effectiveType || '4g',
      downlink: connection?.downlink || 10,
      rtt: connection?.rtt || 100
    };
  };

  // Get location status
  const getLocationStatus = async () => {
    return new Promise<any>((resolve) => {
      if (!navigator.geolocation) {
        resolve({ available: false });
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            available: true,
            accuracy: position.coords.accuracy,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            heading: position.coords.heading,
            speed: position.coords.speed
          });
        },
        () => {
          resolve({ available: false });
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 30000
        }
      );
    });
  };

  // Get camera status
  const getCameraStatus = async () => {
    try {
      const permission = await navigator.permissions.query({ name: 'camera' as PermissionName });
      
      // Test camera availability
      const devices = await navigator.mediaDevices.enumerateDevices();
      const hasCamera = devices.some(device => device.kind === 'videoinput');
      
      return {
        available: hasCamera,
        permissions: permission.state as 'granted' | 'denied' | 'prompt'
      };
    } catch (error) {
      return {
        available: false,
        permissions: 'denied' as const
      };
    }
  };

  // Get sensor status
  const getSensorStatus = async () => {
    const sensors = {
      accelerometer: false,
      gyroscope: false,
      magnetometer: false,
      ambientLight: false,
      proximity: false
    };

    try {
      // Check for accelerometer
      if ('DeviceMotionEvent' in window) {
        sensors.accelerometer = true;
      }

      // Check for gyroscope
      if ('DeviceOrientationEvent' in window) {
        sensors.gyroscope = true;
      }

      // Check for magnetometer (compass)
      if ('DeviceOrientationEvent' in window && 'webkitCompassHeading' in DeviceOrientationEvent.prototype) {
        sensors.magnetometer = true;
      }

      // Check for ambient light sensor
      if ('AmbientLightSensor' in window) {
        sensors.ambientLight = true;
      }

      // Check for proximity sensor
      if ('ProximitySensor' in window) {
        sensors.proximity = true;
      }
    } catch (error) {
      console.error('Error checking sensors:', error);
    }

    return sensors;
  };

  // Get performance status
  const getPerformanceStatus = async () => {
    try {
      const memory = (performance as any).memory;
      const memoryUsage = memory ? (memory.usedJSHeapSize / memory.totalJSHeapSize) * 100 : 0;
      
      // Estimate CPU usage (simplified)
      const startTime = performance.now();
      const iterations = 100000;
      for (let i = 0; i < iterations; i++) {
        Math.random();
      }
      const endTime = performance.now();
      const executionTime = endTime - startTime;
      const cpuUsage = Math.min(100, (executionTime / 10) * 100); // Normalized estimate

      return {
        memoryUsage: Math.round(memoryUsage),
        cpuUsage: Math.round(cpuUsage),
        temperature: undefined // Not available in web browsers
      };
    } catch (error) {
      return {
        memoryUsage: 0,
        cpuUsage: 0
      };
    }
  };

  // Get storage status
  const getStorageStatus = async () => {
    try {
      if ('storage' in navigator && 'estimate' in navigator.storage) {
        const estimate = await navigator.storage.estimate();
        const used = estimate.usage || 0;
        const total = estimate.quota || 0;
        const available = total - used;

        return {
          used: Math.round(used / (1024 * 1024)), // Convert to MB
          total: Math.round(total / (1024 * 1024)),
          available: Math.round(available / (1024 * 1024))
        };
      }
    } catch (error) {
      console.error('Storage API not available:', error);
    }

    // Fallback values
    return {
      used: 512,
      total: 2048,
      available: 1536
    };
  };

  // Update monitoring data
  useEffect(() => {
    initializeMonitoring();
    
    // Set up periodic updates
    const interval = setInterval(() => {
      initializeMonitoring();
    }, 30000); // Update every 30 seconds

    // Listen for online/offline events
    const handleOnline = () => initializeMonitoring();
    const handleOffline = () => initializeMonitoring();
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const getBatteryIcon = (level: number, charging: boolean) => {
    if (charging) return <Battery className="w-4 h-4 text-green-500" />;
    if (level > 20) return <Battery className="w-4 h-4 text-green-500" />;
    if (level > 10) return <Battery className="w-4 h-4 text-yellow-500" />;
    return <Battery className="w-4 h-4 text-red-500" />;
  };

  const getSignalIcon = (online: boolean, type: string) => {
    if (!online) return <WifiOff className="w-4 h-4 text-red-500" />;
    if (type.includes('wifi')) return <Wifi className="w-4 h-4 text-green-500" />;
    return <Signal className="w-4 h-4 text-green-500" />;
  };

  const getStatusBadge = (condition: boolean, label: string) => {
    return (
      <Badge variant={condition ? "default" : "destructive"} className="text-xs">
        {condition ? <CheckCircle className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
        {label}
      </Badge>
    );
  };

  if (!deviceStatus) {
    return (
      <Card>
        <CardContent className="p-4">
          <div className="text-center">
            <Smartphone className="w-8 h-8 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-600">Initializing device monitoring...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!showDetailedView) {
    // Compact view
    return (
      <div className="flex items-center space-x-4 p-2 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-1">
          {getBatteryIcon(deviceStatus.battery.level, deviceStatus.battery.charging)}
          <span className="text-sm font-medium">{deviceStatus.battery.level}%</span>
        </div>
        
        <div className="flex items-center space-x-1">
          {getSignalIcon(deviceStatus.network.online, deviceStatus.network.type)}
          <span className="text-sm">{deviceStatus.network.effectiveType}</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <MapPin className={`w-4 h-4 ${deviceStatus.location.available ? 'text-green-500' : 'text-red-500'}`} />
          <span className="text-xs">GPS</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <Camera className={`w-4 h-4 ${deviceStatus.camera.available ? 'text-green-500' : 'text-red-500'}`} />
          <span className="text-xs">CAM</span>
        </div>
      </div>
    );
  }

  // Detailed view
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Smartphone className="w-5 h-5 mr-2" />
            Device Status
          </CardTitle>
          {lastUpdate && (
            <p className="text-xs text-gray-500">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Battery Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getBatteryIcon(deviceStatus.battery.level, deviceStatus.battery.charging)}
                <span className="font-medium">Battery</span>
              </div>
              <span className="text-sm font-medium">
                {deviceStatus.battery.level}%
                {deviceStatus.battery.charging && " (Charging)"}
              </span>
            </div>
            <Progress value={deviceStatus.battery.level} className="h-2" />
          </div>

          {/* Network Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getSignalIcon(deviceStatus.network.online, deviceStatus.network.type)}
                <span className="font-medium">Network</span>
              </div>
              <div className="flex space-x-2">
                {getStatusBadge(deviceStatus.network.online, "Online")}
                <Badge variant="outline" className="text-xs">
                  {deviceStatus.network.effectiveType}
                </Badge>
              </div>
            </div>
            {deviceStatus.network.online && (
              <div className="text-xs text-gray-600">
                Speed: {deviceStatus.network.downlink} Mbps | Latency: {deviceStatus.network.rtt}ms
              </div>
            )}
          </div>

          {/* Location Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MapPin className={`w-4 h-4 ${deviceStatus.location.available ? 'text-green-500' : 'text-red-500'}`} />
                <span className="font-medium">Location</span>
              </div>
              {getStatusBadge(deviceStatus.location.available, "GPS")}
            </div>
            {deviceStatus.location.available && deviceStatus.location.accuracy && (
              <div className="text-xs text-gray-600">
                Accuracy: ±{deviceStatus.location.accuracy.toFixed(0)}m
                {deviceStatus.location.speed && ` | Speed: ${(deviceStatus.location.speed * 3.6).toFixed(1)} km/h`}
              </div>
            )}
          </div>

          {/* Camera Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Camera className={`w-4 h-4 ${deviceStatus.camera.available ? 'text-green-500' : 'text-red-500'}`} />
                <span className="font-medium">Camera</span>
              </div>
              <div className="flex space-x-2">
                {getStatusBadge(deviceStatus.camera.available, "Available")}
                <Badge variant={deviceStatus.camera.permissions === 'granted' ? 'default' : 'destructive'} className="text-xs">
                  {deviceStatus.camera.permissions}
                </Badge>
              </div>
            </div>
          </div>

          {/* Performance Status */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Gauge className="w-4 h-4" />
              <span className="font-medium">Performance</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-sm">
                  <span>Memory</span>
                  <span>{deviceStatus.performance.memoryUsage}%</span>
                </div>
                <Progress value={deviceStatus.performance.memoryUsage} className="h-1" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span>CPU</span>
                  <span>{deviceStatus.performance.cpuUsage}%</span>
                </div>
                <Progress value={deviceStatus.performance.cpuUsage} className="h-1" />
              </div>
            </div>
          </div>

          {/* Storage Status */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <HardDrive className="w-4 h-4" />
              <span className="font-medium">Storage</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Used: {deviceStatus.storage.used} MB</span>
              <span>Available: {deviceStatus.storage.available} MB</span>
            </div>
            <Progress 
              value={(deviceStatus.storage.used / deviceStatus.storage.total) * 100} 
              className="h-2" 
            />
          </div>

          {/* Sensor Status */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4" />
              <span className="font-medium">Sensors</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(deviceStatus.sensors).map(([sensor, available]) => (
                <Badge
                  key={sensor}
                  variant={available ? "default" : "outline"}
                  className="text-xs capitalize"
                >
                  {sensor}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}