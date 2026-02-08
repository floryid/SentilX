"use client";

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Globe as GlobeIcon } from 'lucide-react';

// Dynamically import Globe to avoid SSR issues
const Globe = dynamic(() => import('react-globe.gl'), { 
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full w-full bg-slate-950/50">
      <GlobeIcon className="w-8 h-8 text-slate-700 animate-pulse" />
    </div>
  )
});

const CITIES = [
  { name: 'New York', lat: 40.7128, lng: -74.0060 },
  { name: 'London', lat: 51.5074, lng: -0.1278 },
  { name: 'Beijing', lat: 39.9042, lng: 116.4074 },
  { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
  { name: 'Brasilia', lat: -15.8267, lng: -47.9218 },
  { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
  { name: 'Cape Town', lat: -33.9249, lng: 18.4241 },
];

export default function MiniGlobe() {
  const globeEl = useRef<any>(undefined);
  const [mounted, setMounted] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 300, height: 300 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [arcs, setArcs] = useState<any[]>([]);

  // Handle Resize
  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };

    window.addEventListener('resize', handleResize);
    // Slight delay to ensure parent container has sized correctly
    setTimeout(handleResize, 100);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Simple Arc Generation
  useEffect(() => {
    if (!mounted) return;
    
    const interval = setInterval(() => {
      const source = CITIES[Math.floor(Math.random() * CITIES.length)];
      let target = CITIES[Math.floor(Math.random() * CITIES.length)];
      while (target.name === source.name) {
        target = CITIES[Math.floor(Math.random() * CITIES.length)];
      }

      const newArc = {
        startLat: source.lat,
        startLng: source.lng,
        endLat: target.lat,
        endLng: target.lng,
        color: ['rgba(59, 130, 246, 0.5)', 'rgba(239, 68, 68, 0.5)'],
      };

      setArcs(prev => [...prev, newArc].slice(-5));
    }, 1500);

    return () => clearInterval(interval);
  }, [mounted]);

  // Auto-rotate
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 1.5;
      globeEl.current.controls().enableZoom = false;
      globeEl.current.pointOfView({ altitude: 2.5 });
    }
  }, [mounted]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden rounded-xl bg-slate-950">
      {mounted && (
        <Globe
          ref={globeEl}
          width={dimensions.width}
          height={dimensions.height}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
          backgroundColor="rgba(0,0,0,0)"
          
          arcsData={arcs}
          arcColor="color"
          arcDashLength={0.5}
          arcDashGap={0.5}
          arcDashAnimateTime={2000}
          arcStroke={0.5}

          pointsData={CITIES}
          pointColor={() => '#ffffff'}
          pointAltitude={0.01}
          pointRadius={0.5}
        />
      )}
      
      {/* Overlay Gradient for better text readability if needed */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent pointer-events-none" />
    </div>
  );
}
