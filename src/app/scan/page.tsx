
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
  const streamRef = useRef<MediaStream | null>(null);

  const startScan = useCallback(async () => {
    if (videoRef.current && hasCameraPermission) {
      try {
        const hints = new Map();
        const formats = [10, 11, 1, 2, 4, 7, 8, 9]; // EAN_13, EAN_8, UPC_A, UPC_E, CODE_39, CODE_128, ITF, QR_CODE
        hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);

        codeReaderRef.current = new BrowserMultiFormatReader(hints);
        
        const controls = await codeReaderRef.current.decodeFromVideoDevice(
          undefined,
          videoRef.current,
          (result, error) => {
            if (result) {
              console.log(`Barcode detected: ${result.getText()}`);
              router.push(`/search?q=${result.getText()}`);
            }
            if (error && !(error instanceof NotFoundException)) {
              console.error('Barcode decoding error:', error);
            }
          }
        );

        // Store the stream to stop it later
        if (videoRef.current?.srcObject) {
            streamRef.current = videoRef.current.srcObject as MediaStream;
        }

        setIsScanning(true);
      } catch (err) {
        console.error('Failed to start scanner:', err);
      }
    }
  }, [hasCameraPermission, router]);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        // Just request permission, but let zxing handle the stream
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);
        // Stop the initial stream immediately, zxing will manage its own.
        stream.getTracks().forEach(track => track.stop());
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

    // Cleanup on component unmount
    return () => {
      if (codeReaderRef.current) {
        codeReaderRef.current.reset();
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  useEffect(() => {
    if (hasCameraPermission) {
      startScan();
    }
  }, [hasCameraPermission, startScan]);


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
            {hasCameraEpermission === false && "Camera permission was not granted."}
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
