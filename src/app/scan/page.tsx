'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { BrowserMultiFormatReader, NotFoundException } from '@zxing/library';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Videotape } from 'lucide-react';
import SimpleHeader from '@/components/simple-header';
import { supplements } from '@/lib/mock-data';

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);

  const cleanup = useCallback(() => {
    if (codeReaderRef.current) {
      codeReaderRef.current.reset();
    }
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsScanning(false);
  }, []);

  useEffect(() => {
    let isMounted = true;
    codeReaderRef.current = new BrowserMultiFormatReader();

    const startScanner = async () => {
      if (!isMounted || !videoRef.current) {
        return;
      }
      
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        
        if (!isMounted || !videoRef.current) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }

        setHasCameraPermission(true);
        videoRef.current.srcObject = stream;
        
        // Ensure video is playing before we try to decode
        await videoRef.current.play();

        if (!isMounted) {
            cleanup();
            return;
        }

        setIsScanning(true);

        await codeReaderRef.current.decodeFromVideoElement(videoRef.current, (result, error) => {
          if (!isMounted) return;

          if (result) {
            cleanup();
            const scannedCode = result.getText();
            const foundSupplement = supplements.find(s => s.barcode === scannedCode);
            if (foundSupplement) {
              router.push(`/product/${foundSupplement.id}`);
            } else {
              toast({
                variant: 'destructive',
                title: 'Product Not Found',
                description: `No supplement found with barcode: ${scannedCode}`,
              });
              // restart scanner
              startScanner();
            }
          }

          if (error && !(error instanceof NotFoundException)) {
            console.error('Barcode decoding error:', error);
          }
        });

      } catch (err) {
        if (!isMounted) return;
        
        console.error('Error in scanner setup:', err);
        const error = err as Error;

        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
           setHasCameraPermission(false);
           toast({
             variant: 'destructive',
             title: 'Camera Access Denied',
             description: 'Please enable camera permissions in your browser settings to use the scanner.',
           });
        } else if (error.name !== 'AbortError') { 
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Error',
            description: 'Could not initialize the camera. Please ensure it is not in use by another application and try again.',
          });
        }
      }
    };

    startScanner();

    return () => {
      isMounted = false;
      cleanup();
    };
  }, [router, toast, cleanup]);


  return (
    <>
      <SimpleHeader title="Scan Barcode" />
      <div className="flex flex-col items-center justify-center p-4 h-[calc(100dvh-132px)]">
        <div className="relative w-full max-w-md aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
          <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
          <div className="absolute inset-0 flex flex-col justify-center items-center z-10 pointer-events-none">
            <div className="w-3/4 h-1/2 border-4 border-primary/50 rounded-lg" />
            {isScanning && <div className="absolute top-0 left-0 w-full h-1 bg-red-500/70 animate-scan" />}
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-black/50 p-3 rounded-lg text-white text-center text-sm">
            {hasCameraPermission === null && "Requesting camera access..."}
            {hasCameraPermission === true && (isScanning ? "Point your camera at a barcode" : "Initializing scanner...")}
            {hasCameraPermission === false && "Camera permission was not granted."}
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
            0% { top: 25%; }
            100% { top: 75%; }
          }
          .animate-scan {
            animation: scan 2s ease-in-out infinite alternate;
          }
        `}</style>
      </div>
    </>
  );
}
