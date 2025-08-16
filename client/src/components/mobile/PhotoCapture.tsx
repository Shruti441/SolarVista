import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Camera, Upload, X, MapPin } from 'lucide-react';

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

  const handleCapture = async () => {
    setIsCapturing(true);
    
    try {
      // Simulate camera capture - in a real app this would use the device camera
      // For demo purposes, we'll simulate with a placeholder
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get location if available
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        });
      }
      
      // Simulate captured photo
      setCapturedPhoto('/api/placeholder/400/300');
      
    } catch (error) {
      console.error('Failed to capture photo:', error);
    } finally {
      setIsCapturing(false);
    }
  };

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
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                {isCapturing ? (
                  <div className="text-center">
                    <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-sm text-gray-600">Capturing...</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Ready to capture</p>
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
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  Location: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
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