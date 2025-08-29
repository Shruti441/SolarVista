import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Camera, Upload, X, MapPin, Video, RotateCcw, FlashOff, Flash } from 'lucide-react';

interface PhotoData {
  id: string;
  url: string;
  description: string;
  timestamp: Date;
  location?: { lat: number; lng: number };
  workOrderId?: string;
}

interface PhotoCaptureProps {
  workOrderId?: string;
  onPhotoCaptured?: (photo: PhotoData) => void;
  onClose?: () => void;
}

export function PhotoCapture({ workOrderId, onPhotoCaptured, onClose }: PhotoCaptureProps) {
  const [description, setDescription] = useState('');
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [hasFlash, setHasFlash] = useState(false);
  const [flashMode, setFlashMode] = useState(false);
  const [gpsAccuracy, setGpsAccuracy] = useState<number | null>(null);
  const [gpsError, setGpsError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Initialize camera stream
  const initializeCamera = async () => {
    try {
      const constraints = {
        video: {
          facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          focusMode: 'continuous',
          exposureMode: 'continuous'
        },
        audio: false
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      
      // Check for flash support
      const track = stream.getVideoTracks()[0];
      const capabilities = track.getCapabilities();
      setHasFlash(!!capabilities.torch);
      
      setIsCameraActive(true);
    } catch (error) {
      console.error('Failed to initialize camera:', error);
      // Fallback to file upload
      setIsCameraActive(false);
    }
  };
  
  // Stop camera stream
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };
  
  // Get high-accuracy GPS location
  const getHighAccuracyLocation = () => {
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported');
      return;
    }
    
    const options = {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    };
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setGpsAccuracy(position.coords.accuracy);
        setGpsError(null);
      },
      (error) => {
        setGpsError(`GPS Error: ${error.message}`);
      },
      options
    );
  };
  
  // Toggle flash
  const toggleFlash = async () => {
    if (!streamRef.current || !hasFlash) return;
    
    try {
      const track = streamRef.current.getVideoTracks()[0];
      await track.applyConstraints({
        advanced: [{ torch: !flashMode }]
      });
      setFlashMode(!flashMode);
    } catch (error) {
      console.error('Failed to toggle flash:', error);
    }
  };
  
  // Flip camera
  const flipCamera = () => {
    stopCamera();
    setFacingMode(facingMode === 'user' ? 'environment' : 'user');
  };
  
  // Real camera capture
  const handleCapture = async () => {
    setIsCapturing(true);
    
    try {
      // Get high-accuracy location first
      getHighAccuracyLocation();
      
      if (isCameraActive && videoRef.current && canvasRef.current) {
        // Capture from camera
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        
        if (context) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          context.drawImage(video, 0, 0);
          
          // Add timestamp and GPS overlay
          context.fillStyle = 'rgba(0, 0, 0, 0.7)';
          context.fillRect(0, canvas.height - 80, canvas.width, 80);
          
          context.fillStyle = 'white';
          context.font = '16px Arial';
          context.fillText(
            `${new Date().toLocaleString()}`,
            10,
            canvas.height - 50
          );
          
          if (location) {
            context.fillText(
              `GPS: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`,
              10,
              canvas.height - 25
            );
          }
          
          const imageDataUrl = canvas.toDataURL('image/jpeg', 0.85);
          setCapturedPhoto(imageDataUrl);
          stopCamera();
        }
      } else {
        // Fallback: simulate capture for demo
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCapturedPhoto('/api/placeholder/400/300');
      }
      
    } catch (error) {
      console.error('Failed to capture photo:', error);
    } finally {
      setIsCapturing(false);
    }
  };
  
  // Initialize camera when component mounts
  useEffect(() => {
    initializeCamera();
    getHighAccuracyLocation();
    
    return () => {
      stopCamera();
    };
  }, [facingMode]);

  const handleSave = () => {
    if (capturedPhoto) {
      const photoData: PhotoData = {
        id: `photo-${Date.now()}`,
        url: capturedPhoto,
        description,
        timestamp: new Date(),
        location: location || undefined,
        workOrderId
      };
      
      onPhotoCaptured?.(photoData);
      
      // Reset form
      setCapturedPhoto(null);
      setDescription('');
      setLocation(null);
      onClose?.();
    }
  };

  const handleRetake = () => {
    setCapturedPhoto(null);
    setLocation(null);
    setGpsAccuracy(null);
    setGpsError(null);
    initializeCamera();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Capture Photo</CardTitle>
          <Button size="sm" variant="ghost" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {!capturedPhoto ? (
            <div className="space-y-4">
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                {isCameraActive ? (
                  <>
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      autoPlay
                      playsInline
                      muted
                    />
                    <canvas ref={canvasRef} className="hidden" />
                    
                    {/* Camera controls overlay */}
                    <div className="absolute top-2 right-2 flex space-x-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-black/50 text-white border-none"
                        onClick={flipCamera}
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                      
                      {hasFlash && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="bg-black/50 text-white border-none"
                          onClick={toggleFlash}
                        >
                          {flashMode ? (
                            <Flash className="w-4 h-4" />
                          ) : (
                            <FlashOff className="w-4 h-4" />
                          )}
                        </Button>
                      )}
                    </div>
                    
                    {/* GPS status overlay */}
                    {location && (
                      <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                        GPS: {gpsAccuracy ? `±${gpsAccuracy.toFixed(0)}m` : 'Located'}
                      </div>
                    )}
                    
                    {gpsError && (
                      <div className="absolute bottom-2 left-2 bg-red-500/50 text-white text-xs px-2 py-1 rounded">
                        {gpsError}
                      </div>
                    )}
                  </>
                ) : isCapturing ? (
                  <div className="text-center">
                    <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-sm text-gray-600">Capturing...</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Camera not available</p>
                    <p className="text-xs text-gray-500">Use upload instead</p>
                  </div>
                )}
              </div>
              
              <Button 
                className="w-full" 
                onClick={handleCapture}
                disabled={isCapturing}
              >
                <Camera className="w-4 h-4 mr-2" />
                {isCapturing ? 'Capturing...' : 'Take Photo'}
              </Button>
              
              <div className="text-center">
                <label htmlFor="photo-upload" className="cursor-pointer">
                  <Button variant="outline" className="w-full" asChild>
                    <span>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload from Gallery
                    </span>
                  </Button>
                </label>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (e) => {
                        setCapturedPhoto(e.target?.result as string);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="aspect-video rounded-lg overflow-hidden">
                <img 
                  src={capturedPhoto} 
                  alt="Captured" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <Textarea
                placeholder="Add description or notes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
              
              {location && (
                <div className="space-y-1">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    Location: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                  </div>
                  {gpsAccuracy && (
                    <div className="text-xs text-gray-500">
                      Accuracy: ±{gpsAccuracy.toFixed(0)} meters
                    </div>
                  )}
                </div>
              )}
              
              {gpsError && (
                <div className="flex items-center text-sm text-red-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  {gpsError}
                </div>
              )}
              
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  className="flex-1" 
                  onClick={handleRetake}
                >
                  Retake
                </Button>
                <Button 
                  className="flex-1" 
                  onClick={handleSave}
                >
                  Save Photo
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}