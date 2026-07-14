'use client';

import React, { useState, useEffect } from 'react';
import { Bus, Navigation, Phone, ShieldCheck, Video, MapPin, AlertCircle, Compass } from 'lucide-react';
import { schoolData } from '@/data/schoolData';

// Coordinates for stops on each route to draw paths and animate the bus
const routeCoordinates: Record<string, { x: number; y: number; name: string }[]> = {
  'route-1': [
    { x: 50, y: 80, name: 'Sector 63 Depo' },
    { x: 140, y: 100, name: 'Chhajarsi Main Chowk' },
    { x: 200, y: 220, name: 'B-Block Market' },
    { x: 340, y: 150, name: 'Sector 62 Metro Stn' },
    { x: 440, y: 250, name: 'N.S. Academy Campus' },
  ],
  'route-2': [
    { x: 50, y: 250, name: 'Shipra Sun City' },
    { x: 160, y: 200, name: 'Kala Patthar Stn' },
    { x: 260, y: 80, name: 'CISF Camp Chowk' },
    { x: 380, y: 180, name: 'Sector 63 Border' },
    { x: 440, y: 250, name: 'N.S. Academy Campus' },
  ],
  'route-3': [
    { x: 100, y: 320, name: 'Sector 70 Crossing' },
    { x: 180, y: 260, name: 'Sector 71 Roundabout' },
    { x: 280, y: 280, name: 'Mamura Market' },
    { x: 370, y: 310, name: 'Sector 63 Corner' },
    { x: 440, y: 250, name: 'N.S. Academy Campus' },
  ],
};

export default function InteractiveBusTracker() {
  const [selectedRouteId, setSelectedRouteId] = useState('route-1');
  const [busPosition, setBusPosition] = useState({ x: 0, y: 0 });
  const [currentStopIndex, setCurrentStopIndex] = useState(1);
  const [eta, setEta] = useState(8); // mock minutes

  const selectedRoute = schoolData.busRoutes.find((r) => r.id === selectedRouteId) || schoolData.busRoutes[0];
  const coordinates = routeCoordinates[selectedRouteId];

  // Animate the bus along stops periodically
  useEffect(() => {
    // Initial position
    setBusPosition({
      x: coordinates[currentStopIndex].x,
      y: coordinates[currentStopIndex].y,
    });
  }, [selectedRouteId, coordinates, currentStopIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStopIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= coordinates.length) {
          setEta(0);
          return coordinates.length - 1; // Arrived
        }
        setEta(Math.floor(Math.random() * 6) + 3); // Random ETA update
        return nextIndex;
      });
    }, 8000); // Shift stop every 8 seconds

    return () => clearInterval(timer);
  }, [coordinates]);

  // Reset stop index when switching routes
  const handleRouteChange = (id: string) => {
    setSelectedRouteId(id);
    setCurrentStopIndex(0);
    setEta(12);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'On Route': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'Completed': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    }
  };

  return (
    <section id="tracking" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900/40">
      {/* Decorative vectors */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-0" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-primary bg-primary/10 uppercase">
            Live GPS Tracking
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary tracking-tight leading-tight">
            School Transport Status Dashboard
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-muted-text font-sans leading-relaxed">
            Verify route progress in real-time. Select a transport line below to see GPS locations, driver contacts, and expected arrivals.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Map Showcase */}
          <div className="lg:col-span-8 p-6 rounded-school-lg border border-card-border bg-card-bg backdrop-blur-md shadow-premium flex flex-col justify-between min-h-[400px]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Compass className="text-primary animate-spin-slow" size={20} />
                <h3 className="font-display font-bold text-sm sm:text-base text-foreground">
                  Live Dispatch Grid (Noida Sector-63)
                </h3>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-muted-text font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
                <span>GPS Signal Active</span>
              </div>
            </div>

            {/* Interactive SVG Canvas */}
            <div className="relative w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 p-4 aspect-[4/3] sm:aspect-[16/9] flex-grow flex items-center justify-center">
              <svg
                viewBox="0 0 500 350"
                className="w-full h-full text-slate-800"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Grid Overlay */}
                <defs>
                  <pattern id="mapGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#mapGrid)" rx="16" />

                {/* Roads Network / Decorative Paths */}
                <path d="M 0 100 Q 150 150 250 100 T 500 200" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="20" strokeLinecap="round" />
                <path d="M 100 0 L 100 350" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="12" />
                <path d="M 300 0 L 300 350" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="12" />

                {/* Active Route Path */}
                <path
                  d={`M ${coordinates.map(c => `${c.x} ${c.y}`).join(' L ')}`}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  className="animate-dash"
                  strokeLinecap="round"
                />

                {/* Stop Nodes */}
                {coordinates.map((coord, idx) => {
                  const isReached = idx <= currentStopIndex;
                  const isSchool = idx === coordinates.length - 1;
                  return (
                    <g key={idx}>
                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r={isSchool ? '8' : '5'}
                        fill={isSchool ? '#fbbf24' : isReached ? '#2563eb' : '#1e293b'}
                        stroke="#0f172a"
                        strokeWidth="1.5"
                      />
                      {/* Label tooltip */}
                      <text
                        x={coord.x}
                        y={coord.y - 12}
                        textAnchor="middle"
                        fill={isSchool ? '#fbbf24' : isReached ? '#f8fafc' : '#64748b'}
                        fontSize="8"
                        fontFamily="sans-serif"
                        fontWeight="bold"
                      >
                        {coord.name}
                      </text>
                    </g>
                  );
                })}

                {/* Animated Bus Icon */}
                <g
                  style={{
                    transform: `translate(${busPosition.x}px, ${busPosition.y}px)`,
                    transition: 'transform 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                  className="cursor-pointer"
                >
                  {/* Bus Beacon Glow */}
                  <circle cx="0" cy="0" r="14" fill="rgba(251,191,36,0.25)" className="animate-ping" />
                  
                  {/* Bus Icon */}
                  <circle cx="0" cy="0" r="8" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
                  <rect x="-4" y="-3" width="8" height="6" fill="#1e293b" rx="1" />
                  <circle cx="-2" cy="4" r="1.5" fill="#000" />
                  <circle cx="2" cy="4" r="1.5" fill="#000" />
                </g>
              </svg>
            </div>
            
            <p className="text-[10px] text-muted-text mt-3 font-sans italic text-center sm:text-left">
              *Simulation active. The bus icon progresses automatically along the route map nodes.
            </p>
          </div>

          {/* Right: Dispatch Details Controls */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            
            {/* Route Selector List */}
            <div className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md space-y-4">
              <h4 className="font-display font-bold text-sm text-foreground">
                Select Active Route
              </h4>
              <div className="space-y-2">
                {schoolData.busRoutes.map((route) => (
                  <button
                    key={route.id}
                    onClick={() => handleRouteChange(route.id)}
                    className={`w-full text-left p-3.5 rounded-xl border font-sans text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-between ${
                      selectedRouteId === route.id
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-card-border bg-background hover:bg-primary/5 text-muted-text hover:text-foreground'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Bus size={18} />
                      <span className="truncate max-w-[150px]">{route.name}</span>
                    </div>
                    <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded border ${getStatusColor(route.status)}`}>
                      {route.id === selectedRouteId && currentStopIndex === coordinates.length - 1 ? 'Completed' : route.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Stats Card */}
            <div className="p-5 rounded-school border border-card-border bg-card-bg backdrop-blur-md space-y-4 flex-grow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-card-border pb-3">
                  <span className="text-xs text-muted-text font-sans">Active Driver</span>
                  <span className="font-display text-sm font-bold text-foreground flex items-center space-x-1">
                    <span>{selectedRoute.driverName}</span>
                  </span>
                </div>

                <div className="space-y-3 font-sans text-xs sm:text-sm">
                  <div className="flex justify-between items-center text-muted-text">
                    <span className="flex items-center space-x-1.5">
                      <MapPin size={16} className="text-primary" />
                      <span>Next Stop</span>
                    </span>
                    <span className="font-bold text-foreground text-right">
                      {currentStopIndex === coordinates.length - 1 ? 'School Campus' : coordinates[currentStopIndex].name}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-muted-text">
                    <span className="flex items-center space-x-1.5">
                      <Navigation size={16} className="text-primary animate-pulse" />
                      <span>Est. Arrival</span>
                    </span>
                    <span className="font-bold text-foreground">
                      {currentStopIndex === coordinates.length - 1 ? 'Arrived' : `${eta} mins`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Call driver */}
              <div className="pt-4 border-t border-card-border/60">
                <a
                  href={`tel:${selectedRoute.driverPhone}`}
                  className="w-full py-2.5 rounded-xl border border-primary text-primary hover:bg-primary hover:text-white flex items-center justify-center space-x-2 text-xs font-bold font-sans transition-all duration-200"
                >
                  <Phone size={14} />
                  <span>Call Driver ({selectedRoute.driverName})</span>
                </a>
              </div>
            </div>

            {/* Safety Badges Block */}
            <div className="p-5 rounded-school border border-card-border bg-slate-900 text-slate-300 space-y-4">
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">
                Transport Safety Features
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center space-x-2 p-2 rounded-lg bg-slate-800/50">
                  <ShieldCheck className="text-secondary flex-shrink-0" size={16} />
                  <span>GPS Tracked</span>
                </div>
                <div className="flex items-center space-x-2 p-2 rounded-lg bg-slate-800/50">
                  <Video className="text-secondary flex-shrink-0" size={16} />
                  <span>Onboard CCTV</span>
                </div>
                <div className="flex items-center space-x-2 p-2 rounded-lg bg-slate-800/50">
                  <AlertCircle className="text-secondary flex-shrink-0" size={16} />
                  <span>Speed Limit</span>
                </div>
                <div className="flex items-center space-x-2 p-2 rounded-lg bg-slate-800/50">
                  <ShieldCheck className="text-secondary flex-shrink-0" size={16} />
                  <span>Verified Drivers</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
