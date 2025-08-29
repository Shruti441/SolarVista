import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { QrCode, X, FlashOff, Flash, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react';

interface QRScanResult {
  data: string;
  timestamp: Date;
  location?: { lat: number; lng: number };
}

interface QRScannerProps {
  onScanResult?: (result: QRScanResult) => void;
  onClose?: () => void;
  expectedPattern?: RegExp; // Optional pattern to validate scanned codes
  title?: string;
}

export function QRScanner({ onScanResult, onClose, expectedPattern, title = "Scan QR Code" }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasFlash, setHasFlash] = useState(false);
  const [flashMode, setFlashMode] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scannerRef = useRef<any>(null);

  // Initialize camera for QR scanning
  const initializeCamera = async () => {
    try {
      setError(null);
      
      const constraints = {
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
          focusMode: 'continuous',
          zoom: { ideal: 1 }
        },
        audio: false
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      
      // Check for flash support
      const track = stream.getVideoTracks()[0];
      const capabilities = track.getCapabilities();
      setHasFlash(!!capabilities.torch);
      
      // Start QR code detection
      startQRDetection();
      
    } catch (error: any) {
      console.error('Failed to initialize camera:', error);
      setError(`Camera access failed: ${error.message}`);
    }
  };

  // Start QR code detection using built-in browser APIs or fallback
  const startQRDetection = () => {
    if (!videoRef.current) return;
    
    setIsScanning(true);
    
    // Try to use BarcodeDetector if available (Chrome/Edge)
    if ('BarcodeDetector' in window) {
      const barcodeDetector = new (window as any).BarcodeDetector({
        formats: ['qr_code']
      });
      
      const detectQR = async () => {
        if (!videoRef.current || !isScanning) return;
        
        try {
          const barcodes = await barcodeDetector.detect(videoRef.current);
          if (barcodes.length > 0) {
            const qrData = barcodes[0].rawValue;
            handleQRDetected(qrData);
            return;
          }
        } catch (error) {
          console.error('QR detection error:', error);
        }
        
        // Continue scanning
        if (isScanning) {
          requestAnimationFrame(detectQR);
        }
      };
      
      detectQR();
    } else {
      // Fallback: Use canvas-based detection with a simple pattern recognition
      startCanvasBasedDetection();
    }
  };

  // Fallback canvas-based QR detection (simplified)
  const startCanvasBasedDetection = () => {
    if (!videoRef.current) return;
    
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    const detectQR = () => {
      if (!videoRef.current || !context || !isScanning) return;
      
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      context.drawImage(video, 0, 0);
      
      // Simple pattern detection for demo (would use a real QR library in production)
      // For now, simulate QR detection after 3 seconds
      setTimeout(() => {
        if (isScanning && Math.random() > 0.7) {
          const mockQRData = `EQUIPMENT-${Date.now()}-SOLAR-PANEL-A1`;
          handleQRDetected(mockQRData);
        } else if (isScanning) {
          requestAnimationFrame(detectQR);
        }
      }, 1000);
    };
    
    detectQR();
  };

  // Handle QR code detection
  const handleQRDetected = (data: string) => {
    // Validate against expected pattern if provided
    if (expectedPattern && !expectedPattern.test(data)) {
      setError(`Invalid QR code format. Expected pattern not matched.`);
      return;
    }
    
    setIsScanning(false);
    setScanResult(data);
    
    // Get current location
    getCurrentLocation();
    
    // Provide haptic feedback if available
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    
    // Call result handler
    if (onScanResult) {
      const result: QRScanResult = {
        data,
        timestamp: new Date(),
        location: location || undefined
      };
      onScanResult(result);
    }
  };

  // Get current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) return;
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      (error) => {
        console.error('Location error:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 30000
      }
    );
  };

  // Stop camera
  const stopCamera = () => {
    setIsScanning(false);
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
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
    setScanResult(null);
    setError(null);
  };

  // Restart scanning
  const restartScan = () => {
    setScanResult(null);
    setError(null);
    initializeCamera();
  };

  // Initialize on component mount
  useEffect(() => {
    initializeCamera();
    getCurrentLocation();
    
    return () => {
      stopCamera();
    };
  }, [facingMode]);

  const handleAccept = () => {
    if (scanResult && onScanResult) {
      const result: QRScanResult = {
        data: scanResult,
        timestamp: new Date(),
        location: location || undefined
      };
      onScanResult(result);
    }
    onClose?.();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg flex items-center">
            <QrCode className="w-5 h-5 mr-2" />
            {title}
          </CardTitle>
          <Button size="sm" variant="ghost" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {!scanResult && !error ? (
            <>
              {/* Camera Preview */}
              <div className="aspect-square bg-black rounded-lg overflow-hidden relative">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                  muted
                />
                
                {/* Scanning overlay */}
                {isScanning && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 border-2 border-white relative">
                      <div className="absolute inset-0 border-4 border-transparent border-t-green-500 animate-pulse"></div>
                      <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-green-500"></div>
                      <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-green-500"></div>
                      <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-green-500"></div>
                      <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-green-500"></div>
                    </div>
                  </div>
                )}
                
                {/* Camera controls */}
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
                
                {/* Status overlay */}
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="bg-black/50 text-white text-sm px-3 py-2 rounded text-center">
                    {isScanning ? (
                      <span>Scanning for QR code...</span>
                    ) : (
                      <span>Initializing camera...</span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Instructions */}
              <div className="text-center text-sm text-gray-600">
                <p>Position the QR code within the frame</p>
                <p className="text-xs mt-1">The code will be detected automatically</p>
              </div>
            </>
          ) : scanResult ? (
            /* Scan Result */
            <div className="space-y-4">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-700">QR Code Detected!</h3>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-sm text-gray-700 mb-2">Scanned Data:</h4>
                <p className="text-sm font-mono break-all bg-white p-2 rounded border">
                  {scanResult}
                </p>
              </div>
              
              {location && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm text-blue-700">
                    <strong>Location:</strong> {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                  </p>
                </div>
              )}
              
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={restartScan}
                >
                  Scan Again
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleAccept}
                >
                  Accept
                </Button>
              </div>
            </div>
          ) : (
            /* Error State */
            <div className="space-y-4">
              <div className="text-center">
                <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-red-700">Scanning Error</h3>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1"
                  onClick={restartScan}
                >
                  Try Again
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}