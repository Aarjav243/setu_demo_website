import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  
  const totalFrames = 96;
  const frameIndices = Array.from({ length: totalFrames }, (_, i) => i + 1)
    .filter(i => !(i >= 62 && i <= 66)); // Skip missing frames if they really are missing
    
  useEffect(() => {
    // Preload images
    const loadedImages: HTMLImageElement[] = [];
    let count = 0;

    frameIndices.forEach((frame) => {
      const img = new Image();
      const frameStr = frame.toString().padStart(3, '0');
      img.src = `/opening-animation/ezgif-frame-${frameStr}.png`;
      img.onload = () => {
        count++;
        setLoadedCount(count);
        if (count === frameIndices.length) {
          setImages(loadedImages);
        }
      };
      loadedImages[frame] = img; // Keep index consistent
    });
  }, []);

  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    const animationState = { frame: frameIndices[0] };
    
    // Create GSAP timeline for the animation
    const tl = gsap.timeline({
      onUpdate: () => {
        const currentFrame = Math.round(animationState.frame);
        const img = images[currentFrame];
        if (img && img.complete) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          
          // Draw image centered and scaled (cover)
          const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
          const x = (canvas.width / 2) - (img.width / 2) * scale;
          const y = (canvas.height / 2) - (img.height / 2) * scale;
          ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        }
      },
      onComplete: () => {
        // Fade out the container and then call onComplete
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: onComplete
        });
      }
    });

    // Animate through frame indices
    tl.to(animationState, {
      frame: frameIndices[frameIndices.length - 1],
      duration: 3.5, // Total duration of the animation
      ease: 'none',
    });

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      tl.kill();
    };
  }, [images]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full object-cover" />
      {loadedCount < frameIndices.length && (
        <div className="absolute bottom-10 left-10 text-white font-mono text-sm uppercase tracking-widest opacity-50">
          Loading {Math.round((loadedCount / frameIndices.length) * 100)}%
        </div>
      )}
    </div>
  );
};

export default Preloader;
