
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

  // Use a ref to hold the reader instance to prevent it from being re-created on every render
  const codeReaderRef = useRef(new BrowserMultiFormatReader());

  const cleanup = useCallback(() => {
      // Reset the reader
      codeReaderRef.current.reset();
      // Stop all video tracks
      if (videoRef.current?.srcObject) {
          const stream = videoRef.current.srcObject as MediaStream;
          stream.getTracks().forEach((track) => track.stop());
          videoRef.current.srcObject = null;
      }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const startScanner = async () => {
      if (!videoRef.current) return;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (!isMounted) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }

        setHasCameraPermission(true);
        videoRef.current.srcObject = stream;
        
        // This event listener ensures we only start decoding after the video is ready to play
        videoRef.current.onloadedmetadata = async () => {
          if (!videoRef.current || !isMounted) return;
          try {
            await videoRef.current.play();
            if (!isMounted) return;

            setIsScanning(true);
            
            // Start decoding from the video element
            await codeReaderRef.current.decodeFromVideoElement(videoRef.current, (result, error) => {
              if (!isMounted) return;
              if (result) {
                // A barcode was found!
                cleanup();
                router.push(`/search?q=${result.getText()}`);
              }
              if (error && !(error instanceof NotFoundException)) {
                console.error('Barcode decoding error:', error);
                // Optionally show a non-intrusive error to the user
              }
            });
          } catch (playError) {
              // Ignore play interruption errors, as they are common during navigation or re-renders
              if ((playError as DOMException).name !== 'AbortError') {
                  console.error("Error playing video:", playError);
              }
          }
        };

      } catch (error) {
        if (!isMounted) return;
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use the scanner.',
        });
      }
    };

    startScanner();

    // The cleanup function will run when the component unmounts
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
