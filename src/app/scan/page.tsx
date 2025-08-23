
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { BrowserMultiFormatReader, NotFoundException } from '@zxing/library';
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

  useEffect(() => {
    codeReaderRef.current = new BrowserMultiFormatReader();
    let stream: MediaStream | null = null;
    let timeoutId: NodeJS.Timeout | null = null;

    const getCameraPermission = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setIsScanning(true);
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
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (codeReaderRef.current) {
        codeReaderRef.current.reset();
      }
    };
  }, [toast]);
  
  const decodeBarcode = useCallback(async () => {
    if (!videoRef.current || !codeReaderRef.current || videoRef.current.readyState < 2) return;

    try {
      const result = await codeReaderRef.current.decodeFromVideoElement(videoRef.current);
      if (result) {
        console.log(`Barcode detected: ${result.getText()}`);
        setIsScanning(false);
        if (codeReaderRef.current) {
            codeReaderRef.current.reset();
        }
        router.push(`/search?q=${result.getText()}`);
      }
    } catch (err) {
      if (err instanceof NotFoundException) {
        // This is normal, just means no barcode was found in the frame
      } else {
        console.error('Barcode decoding error:', err);
      }
    }
  }, [router]);

  useEffect(() => {
    if (isScanning) {
      const intervalId = setInterval(() => {
        decodeBarcode();
      }, 500); // Attempt to decode every 500ms

      return () => clearInterval(intervalId);
    }
  }, [isScanning, decodeBarcode]);


  return (
    <>
    <SimpleHeader title="Scan Barcode" />
    <div className="flex flex-col items-center justify-center p-4 h-[calc(100dvh-132px)]">
      <div className="relative w-full max-w-md aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
        <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
        {/* Scanner Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-10 pointer-events-none">
          <div className="w-3/4 h-1/2 border-4 border-primary/50 rounded-lg" />
          {isScanning && <div className="absolute top-0 left-0 w-full h-1 bg-red-500/70 animate-scan" />}
        </div>
        <div className="absolute bottom-4 left-4 right-4 bg-black/50 p-3 rounded-lg text-white text-center text-sm">
            {hasCameraPermission === null && "Initializing camera..."}
            {hasCameraPermission === true && (isScanning ? "Point your camera at a barcode" : "Detecting...")}
            {hasCameraPermission === false && "Camera permission denied."}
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

