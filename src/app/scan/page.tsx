'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { BrowserMultiFormatReader, NotFoundException, DecodeHintType } from '@zxing/library';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Videotape } from 'lucide-react';
import SimpleHeader from '@/components/simple-header';

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);

  const startScan = useCallback(async (videoElement: HTMLVideoElement) => {
    if (videoElement && hasCameraPermission && !isScanning) {
      codeReaderRef.current = new BrowserMultiFormatReader();
      try {
        setIsScanning(true);
        await codeReaderRef.current.decodeFromVideoElement(videoElement, (result, error) => {
          if (result) {
            console.log(`Barcode detected: ${result.getText()}`);
            router.push(`/search?q=${result.getText()}`);
            if (codeReaderRef.current) {
                codeReaderRef.current.reset();
            }
            setIsScanning(false);
          }
          if (error && !(error instanceof NotFoundException)) {
            console.error('Barcode decoding error:', error);
          }
        });
      } catch (err) {
        console.error('Failed to start scanner:', err);
        toast({
            variant: 'destructive',
            title: 'Scanner Error',
            description: 'Could not start the barcode scanner.',
        });
        setIsScanning(false);
      }
    }
  }, [hasCameraPermission, isScanning, router, toast]);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    if (codeReaderRef.current) {
        codeReaderRef.current.reset();
        codeReaderRef.current = null;
    }
    setIsScanning(false);
  }, []);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().then(() => {
            if (videoRef.current) {
              startScan(videoRef.current);
            }
          }).catch(err => {
             console.error("Video play failed:", err)
             toast({
                variant: 'destructive',
                title: 'Playback Error',
                description: 'Could not play video stream.',
             });
          });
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
      stopCamera();
    };
  }, [toast, stopCamera, startScan]);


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
