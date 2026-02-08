"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Shield, Activity, Crosshair, Zap, Globe as GlobeIcon, AlertTriangle, Maximize2, Minimize2 } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

// Dynamically import Globe to avoid SSR issues
const Globe = dynamic(() => import('react-globe.gl'), { 
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full w-full bg-slate-950 text-slate-500 animate-pulse">
      <div className="flex flex-col items-center gap-2">
        <GlobeIcon className="w-10 h-10 animate-spin" />
        <span>Initializing Cyber Command 3D Engine...</span>
      </div>
    </div>
  )
});

// Cyber-themed colors
const COLORS = {
  ddos: ['#ef4444', '#b91c1c'], // Red
  malware: ['#eab308', '#a16207'], // Yellow
  phishing: ['#3b82f6', '#1d4ed8'], // Blue
  injection: ['#a855f7', '#7e22ce'], // Purple
  botnet: ['#22c55e', '#15803d'], // Green
};

const ATTACK_TYPES = [
  { type: 'DDoS', color: COLORS.ddos },
  { type: 'Malware', color: COLORS.malware },
  { type: 'Phishing', color: COLORS.phishing },
  { type: 'SQL Injection', color: COLORS.injection },
  { type: 'Botnet', color: COLORS.botnet },
];

const CITIES = [
  { name: 'New York', lat: 40.7128, lng: -74.0060 },
  { name: 'San Francisco', lat: 37.7749, lng: -122.4194 },
  { name: 'London', lat: 51.5074, lng: -0.1278 },
  { name: 'Beijing', lat: 39.9042, lng: 116.4074 },
  { name: 'Moscow', lat: 55.7558, lng: 37.6173 },
  { name: 'Brasilia', lat: -15.8267, lng: -47.9218 },
  { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
  { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
  { name: 'Paris', lat: 48.8566, lng: 2.3522 },
  { name: 'Berlin', lat: 52.5200, lng: 13.4050 },
  { name: 'New Delhi', lat: 28.6139, lng: 77.2090 },
  { name: 'Cairo', lat: 30.0444, lng: 31.2357 },
  { name: 'Cape Town', lat: -33.9249, lng: 18.4241 },
  { name: 'Singapore', lat: 1.3521, lng: 103.8198 },
  { name: 'Dubai', lat: 25.2048, lng: 55.2708 },
  { name: 'Seoul', lat: 37.5665, lng: 126.9780 },
];

interface Attack {
  id: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: string[];
  name: string;
  source: string;
  target: string;
}

export default function ThreatMapPage() {
  const globeEl = useRef<any>(undefined);
  const [attacks, setAttacks] = useState<Attack[]>([]);
  const [stats, setStats] = useState({ active: 0, blocked: 0, bandwidth: 0 });
  const [mounted, setMounted] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle Resize with ResizeObserver
  useEffect(() => {
    setMounted(true);
    
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        });
      }
    });

    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // Generate Attacks
  useEffect(() => {
    const interval = setInterval(() => {
      const source = CITIES[Math.floor(Math.random() * CITIES.length)];
      let target = CITIES[Math.floor(Math.random() * CITIES.length)];
      while (target.name === source.name) {
        target = CITIES[Math.floor(Math.random() * CITIES.length)];
      }

      const attackType = ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)];
      
      const newAttack: Attack = {
        id: Date.now(),
        startLat: source.lat,
        startLng: source.lng,
        endLat: target.lat,
        endLng: target.lng,
        color: attackType.color,
        name: attackType.type,
        source: source.name,
        target: target.name,
      };

      setAttacks(prev => [...prev, newAttack].slice(-30)); // Keep last 30
      
      // Update stats
      setStats(prev => ({
        active: prev.active + 1,
        blocked: prev.blocked + (Math.random() > 0.3 ? 1 : 0),
        bandwidth: prev.bandwidth + Math.floor(Math.random() * 100)
      }));

    }, 800); // New attack every 800ms

    return () => clearInterval(interval);
  }, []);

  // Auto-rotate
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.6;
      globeEl.current.pointOfView({ altitude: 2.5 });
    }
  }, [mounted]);

  return (
    <div className="space-y-4 h-[calc(100vh-6rem)] flex flex-col relative overflow-hidden">
      {/* Header Overlay */}
      <ScrollReveal direction="down" className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-slate-950/80 to-transparent pointer-events-none flex justify-between items-start">
        <div className="pointer-events-auto">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <GlobeIcon className="w-6 h-6 text-blue-500 animate-pulse" />
            Global Cyber Warfare Map
          </h2>
          <p className="text-slate-400 text-sm">Real-time threat intelligence visualization</p>
        </div>
        
        {/* Live Stats */}
        <div className="flex gap-4 pointer-events-auto">
          <div className="bg-slate-900/80 backdrop-blur border border-slate-700 p-3 rounded-lg min-w-[120px]">
            <div className="text-slate-400 text-xs uppercase tracking-wider">Active Threats</div>
            <div className="text-2xl font-mono font-bold text-red-500">{stats.active}</div>
          </div>
          <div className="bg-slate-900/80 backdrop-blur border border-slate-700 p-3 rounded-lg min-w-[120px]">
            <div className="text-slate-400 text-xs uppercase tracking-wider">Blocked</div>
            <div className="text-2xl font-mono font-bold text-green-500">{stats.blocked}</div>
          </div>
          <div className="bg-slate-900/80 backdrop-blur border border-slate-700 p-3 rounded-lg min-w-[120px]">
            <div className="text-slate-400 text-xs uppercase tracking-wider">Bandwidth</div>
            <div className="text-2xl font-mono font-bold text-blue-500">{Math.floor(stats.bandwidth / 1024)} Gbps</div>
          </div>
        </div>
      </ScrollReveal>

      {/* Main 3D Globe Container */}
      <ScrollReveal direction="up" delay={0.2} className="flex-1 w-full flex flex-col">
        <div ref={containerRef} className="flex-1 bg-slate-950 border border-slate-800 rounded-lg relative overflow-hidden shadow-2xl shadow-blue-900/20 w-full h-full">
          {mounted && (
            <Globe
              ref={globeEl}
              width={dimensions.width}
              height={dimensions.height}
              globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
              bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
              backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
              
              // Arcs (Attacks)
              arcsData={attacks}
              arcColor={(d: any) => d.color}
              arcDashLength={0.4}
              arcDashGap={0.2}
              arcDashAnimateTime={1500}
              arcStroke={0.5}
              arcAltitude={0.3}
              
              // Points (Cities)
              pointsData={CITIES}
              pointColor={() => '#ffffff'}
              pointAltitude={0.01}
              pointRadius={0.5}
              
              // Rings (Impact)
              ringsData={attacks}
              ringColor={(d: any) => d.color}
              ringMaxRadius={5}
              ringPropagationSpeed={5}
              ringRepeatPeriod={800}

              // Labels
              labelsData={CITIES}
              labelLat={(d: any) => d.lat}
              labelLng={(d: any) => d.lng}
              labelText={(d: any) => d.name}
              labelSize={1}
              labelDotRadius={0.5}
              labelColor={() => 'rgba(255, 255, 255, 0.75)'}
              labelResolution={2}
            />
          )}
          
          {/* HUD Overlay - Bottom Left */}
          <ScrollReveal direction="right" delay={0.4} className="absolute bottom-4 left-4 z-10 w-80 pointer-events-none">
            <div className="bg-slate-900/80 backdrop-blur border border-slate-800 p-4 rounded-lg pointer-events-auto">
              <h3 className="text-white font-medium mb-3 flex items-center border-b border-slate-700 pb-2">
                <Activity className="w-4 h-4 mr-2 text-blue-400" /> Live Attack Feed
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700">
                {attacks.slice().reverse().map((attack) => (
                  <div key={attack.id} className="flex items-center justify-between text-xs animate-in fade-in slide-in-from-left-4 duration-300">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: attack.color[0] }}></span>
                      <span className="text-slate-300">{attack.name}</span>
                    </div>
                    <div className="text-slate-500 font-mono">
                      {attack.source.substring(0, 3).toUpperCase()} <span className="text-slate-700">➔</span> {attack.target.substring(0, 3).toUpperCase()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* HUD Overlay - Bottom Right (Legend) */}
          <ScrollReveal direction="left" delay={0.4} className="absolute bottom-4 right-4 z-10 pointer-events-none">
            <div className="bg-slate-900/80 backdrop-blur border border-slate-800 p-4 rounded-lg pointer-events-auto">
              <h3 className="text-white font-medium mb-2 text-xs uppercase tracking-wider text-right">Threat Types</h3>
              <div className="flex flex-col gap-2 items-end">
                {ATTACK_TYPES.map((type) => (
                  <div key={type.type} className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{type.type}</span>
                    <div className="w-16 h-1 rounded-full bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${type.color[0]}, ${type.color[1]})` }}></div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </ScrollReveal>
    </div>
  );
}
