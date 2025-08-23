'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BrowserMultiFormatReader, NotFoundException } from '@zxing/library';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { QrCode, Videotape } from 'lucide-react';
import SimpleHeader from '@/components/simple-header';

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();

    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          // Set isScanning to true only after the camera is ready
          videoRef.current.onloadedmetadata = () => {
             setIsScanning(true);
          }
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use the scanner.',
        });
      }
    };

    getCameraPermission();

    return () => {
      codeReader.reset();
    };
  }, [toast]);
  
  useEffect(() => {
    if (!isScanning || !videoRef.current) return;
    
    const codeReader = new BrowserMultiFormatReader();
    const controls = codeReader.decodeFromVideoElement(videoRef.current, (result, err) => {
      if (result) {
        console.log(`Barcode detected: ${result.getText()}`);
        router.push(`/search?q=${result.getText()}`);
        setIsScanning(false); // Stop scanning after a successful read
      }
      if (err && !(err instanceof NotFoundException)) {
        console.error('Barcode decoding error:', err);
        toast({
          variant: 'destructive',
          title: 'Scanning Error',
          description: 'Could not decode barcode. Please try again.',
        });
      }
    });

    return () => {
        // Correctly clean up the video stream and controls
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
        controls.stop();
    }

  }, [isScanning, router, toast]);

  return (
    <>
    <SimpleHeader title="Scan Barcode" />
    <div className="flex flex-col items-center justify-center p-4 h-[calc(100dvh-132px)]">
      <div className="relative w-full max-w-md aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
        <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
        {/* Scanner Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-10">
          <div className="w-3/4 h-1/2 border-4 border-primary/50 rounded-lg" />
          <div className="absolute top-1/2 left-0 w-full h-1 bg-red-500/70 animate-scan" />
        </div>
        <div className="absolute bottom-4 left-4 right-4 bg-black/50 p-3 rounded-lg text-white text-center">
            {isScanning ? "Point your camera at a barcode" : "Initializing camera..."}
        </div>
      </div>
      
      {hasCameraPermission === false && (
        <Alert variant="destructive" className="mt-4 max-w-md">
          <Videotape className="h-4 w-4" />
          <AlertTitle>Camera Access Required</AlertTitle>
          <AlertDescription>
            Please grant camera permissions to enable barcode scanning.
          </AlertDescription>
        </Alert>
      )}

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
    </>
  );
}