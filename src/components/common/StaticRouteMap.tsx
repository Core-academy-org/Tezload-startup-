import React, { useState, useRef, useEffect } from 'react';
import { 
  MapPin, 
  Navigation, 
  Compass, 
  Flag, 
  ShieldCheck, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Move,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { LocationPoint } from '../../types';

interface StaticRouteMapProps {
  pickup: LocationPoint;
  dropoff: LocationPoint;
  distanceKm?: number;
  heightClass?: string;
  className?: string;
  orderNumber?: string;
}

export const StaticRouteMap: React.FC<StaticRouteMapProps> = ({
  pickup,
  dropoff,
  distanceKm,
  heightClass = 'h-56',
  className = '',
  orderNumber,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const pLat = pickup.lat || 41.2858;
  const pLng = pickup.lng || 69.2035;
  const dLat = dropoff.lat || 41.3111;
  const dLng = dropoff.lng || 69.2797;

  // Compute bounding box with padding to dynamically center both points in a 440x200 SVG viewport
  const minLat = Math.min(pLat, dLat);
  const maxLat = Math.max(pLat, dLat);
  const minLng = Math.min(pLng, dLng);
  const maxLng = Math.max(pLng, dLng);

  // Add padding around coordinates
  const latDelta = Math.max(maxLat - minLat, 0.02);
  const lngDelta = Math.max(maxLng - minLng, 0.025);

  const padLatMin = minLat - latDelta * 0.32;
  const padLatMax = maxLat + latDelta * 0.32;
  const padLngMin = minLng - lngDelta * 0.32;
  const padLngMax = maxLng + lngDelta * 0.32;

  const svgWidth = 440;
  const svgHeight = 200;

  const project = (lat: number, lng: number) => {
    const x = ((lng - padLngMin) / (padLngMax - padLngMin)) * (svgWidth - 90) + 45;
    const y = svgHeight - (((lat - padLatMin) / (padLatMax - padLatMin)) * (svgHeight - 80) + 40);
    return {
      x: Math.max(40, Math.min(svgWidth - 40, x)),
      y: Math.max(35, Math.min(svgHeight - 35, y)),
    };
  };

  const pCoord = project(pLat, pLng);
  const dCoord = project(dLat, dLng);

  // Compute curved midpoint for realistic road routing arc
  const midX = (pCoord.x + dCoord.x) / 2 + (dCoord.y - pCoord.y) * 0.16;
  const midY = (pCoord.y + dCoord.y) / 2 - (dCoord.x - pCoord.x) * 0.16;
  const pathD = `M ${pCoord.x} ${pCoord.y} Q ${midX} ${midY} ${dCoord.x} ${dCoord.y}`;

  // Zoom & Pan Handlers
  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3.0));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.75));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePanDelta = (dx: number, dy: number) => {
    setPan(prev => ({ x: prev.x + dx, y: prev.y + dy }));
  };

  // Focus on Point A
  const handleFocusA = () => {
    setZoom(1.8);
    // Center point A (svgWidth / 2 - pCoord.x, svgHeight / 2 - pCoord.y)
    setPan({
      x: (svgWidth / 2 - pCoord.x) * 0.9,
      y: (svgHeight / 2 - pCoord.y) * 0.9,
    });
  };

  // Focus on Point B
  const handleFocusB = () => {
    setZoom(1.8);
    setPan({
      x: (svgWidth / 2 - dCoord.x) * 0.9,
      y: (svgHeight / 2 - dCoord.y) * 0.9,
    });
  };

  // Mouse Drag Panning
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Wheel Zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    if (e.deltaY < 0) {
      setZoom(prev => Math.min(prev + 0.15, 3.0));
    } else {
      setZoom(prev => Math.max(prev - 0.15, 0.75));
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`static-route-map-container relative w-full ${heightClass} bg-[#0A0F1D] border-2 border-[#141414] rounded-xl overflow-hidden select-none font-sans shadow-md group ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${className}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
      onWheel={handleWheel}
    >
      
      {/* Background Cartography, Radar Grid & Subtle Ambient Glow */}
      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-transparent to-[#0A0F1D]/80 pointer-events-none" />

      {/* Top Map HUD Bar */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 bg-[#0B132B]/95 backdrop-blur-xs border border-white/15 px-2.5 py-1 rounded-md text-[10px] text-slate-200 font-mono shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
          <span className="font-extrabold uppercase tracking-wider text-white">TEZLOAD MARSHRUT</span>
          {orderNumber && <span className="text-[#FF6B00] font-bold">#{orderNumber}</span>}
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          {distanceKm !== undefined && (
            <div className="bg-[#FF6B00] text-black font-extrabold text-[10px] font-mono px-2.5 py-1 rounded-md shadow-md flex items-center gap-1 border border-black">
              <span>MASOFA:</span>
              <span>{distanceKm} KM</span>
            </div>
          )}
        </div>
      </div>

      {/* FLOATING ZOOM & PAN CONTROLS (Right Side HUD) */}
      <div className="absolute right-2.5 top-12 z-30 flex flex-col items-center gap-1 bg-[#0B132B]/90 backdrop-blur-md border border-white/20 p-1.5 rounded-lg shadow-xl pointer-events-auto">
        
        {/* Zoom In (+) */}
        <button
          type="button"
          onClick={handleZoomIn}
          className="w-7 h-7 flex items-center justify-center bg-white/10 hover:bg-[#FF6B00] text-white hover:text-black rounded transition-colors"
          title="Yaqinlashtirish (Zoom In)"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>

        {/* Current Zoom Percent */}
        <span className="text-[9px] font-mono font-bold text-[#FF6B00] py-0.5">
          {Math.round(zoom * 100)}%
        </span>

        {/* Zoom Out (-) */}
        <button
          type="button"
          onClick={handleZoomOut}
          className="w-7 h-7 flex items-center justify-center bg-white/10 hover:bg-[#FF6B00] text-white hover:text-black rounded transition-colors"
          title="Uzoqlashtirish (Zoom Out)"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>

        <div className="w-5 h-px bg-white/20 my-0.5" />

        {/* Reset View */}
        <button
          type="button"
          onClick={handleReset}
          className="w-7 h-7 flex items-center justify-center bg-white/10 hover:bg-emerald-500 text-white rounded transition-colors"
          title="Xaritani asl holatiga qaytarish"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        <div className="w-5 h-px bg-white/20 my-0.5" />

        {/* Quick Focus A (Pickup) */}
        <button
          type="button"
          onClick={handleFocusA}
          className="w-7 h-7 flex items-center justify-center bg-emerald-950/80 border border-emerald-500/50 hover:bg-emerald-500 text-emerald-300 hover:text-white font-mono text-[10px] font-extrabold rounded transition-colors"
          title="A nuqtaga (Olish joyiga) qaratish"
        >
          A
        </button>

        {/* Quick Focus B (Dropoff) */}
        <button
          type="button"
          onClick={handleFocusB}
          className="w-7 h-7 flex items-center justify-center bg-amber-950/80 border border-[#FF6B00]/50 hover:bg-[#FF6B00] text-[#FF6B00] hover:text-black font-mono text-[10px] font-extrabold rounded transition-colors"
          title="B nuqtaga (Yetkazish manziliga) qaratish"
        >
          B
        </button>
      </div>

      {/* Pan Directional D-Pad (Left Bottom Overlay) */}
      <div className="absolute left-2.5 bottom-12 z-20 flex flex-col items-center gap-0.5 bg-[#0B132B]/80 backdrop-blur-xs border border-white/15 p-1 rounded-lg pointer-events-auto opacity-70 hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => handlePanDelta(0, 30)}
          className="p-1 hover:bg-white/20 rounded text-slate-300 hover:text-white"
          title="Yuqoriga surish"
        >
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handlePanDelta(30, 0)}
            className="p-1 hover:bg-white/20 rounded text-slate-300 hover:text-white"
            title="Chapga surish"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1 hover:bg-white/20 rounded text-slate-300 hover:text-white"
            title="Markazlashtirish"
          >
            <Move className="w-3 h-3 text-[#FF6B00]" />
          </button>
          <button
            type="button"
            onClick={() => handlePanDelta(-30, 0)}
            className="p-1 hover:bg-white/20 rounded text-slate-300 hover:text-white"
            title="O‘ngga surish"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => handlePanDelta(0, -30)}
          className="p-1 hover:bg-white/20 rounded text-slate-300 hover:text-white"
          title="Pastga surish"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Interactive Transform Canvas Container for Zoom & Pan */}
      <div 
        className="w-full h-full absolute inset-0 transition-transform duration-150 ease-out origin-center"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
        }}
      >
        {/* Decorative City Grid Arteries */}
        <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none">
          <line x1="0" y1="50" x2="440" y2="50" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="140" x2="440" y2="140" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="140" y1="0" x2="140" y2="200" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="300" y1="0" x2="300" y2="200" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 4" />
        </svg>

        {/* SVG Canvas with Connected Line & High-Contrast Custom Tezload Markers */}
        <svg 
          viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
          className="w-full h-full absolute inset-0 z-0"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="tezloadRouteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FF6B00" />
            </linearGradient>

            <filter id="markerShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.6" />
            </filter>

            <filter id="routeGlow">
              <feGaussianBlur stdDeviation="3" result="glowBlur"/>
              <feMerge>
                <feMergeNode in="glowBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Route Outer Shadow/Glow Path */}
          <path
            d={pathD}
            fill="none"
            stroke="#FF6B00"
            strokeWidth="8"
            strokeOpacity="0.25"
            strokeLinecap="round"
          />

          {/* Route Connecting Line with Gradient */}
          <path
            d={pathD}
            fill="none"
            stroke="url(#tezloadRouteGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />

          {/* Animated Directional Beacon Dot on Route */}
          <circle cx={midX} cy={midY} r="4" fill="#FFFFFF" filter="url(#routeGlow)">
            <animate 
              attributeName="r" 
              values="3;5.5;3" 
              dur="2s" 
              repeatCount="indefinite" 
            />
          </circle>

          {/* ========================================================================= */}
          {/* CUSTOM HIGH-CONTRAST PICKUP MARKER [A] (TEZLOAD EMERALD GREEN BRANDING) */}
          {/* ========================================================================= */}
          <g transform={`translate(${pCoord.x}, ${pCoord.y})`} className="cursor-pointer" filter="url(#markerShadow)">
            {/* Outer Pulsing Beacon Waves */}
            <circle r="18" fill="#10B981" fillOpacity="0.25">
              <animate attributeName="r" values="12;24;12" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="fillOpacity" values="0.35;0.05;0.35" dur="2.4s" repeatCount="indefinite" />
            </circle>

            {/* Anchor Pin Pointer */}
            <path
              d="M 0 0 L -5 -10 L 5 -10 Z"
              fill="#10B981"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />

            {/* Ground Dot */}
            <circle cx="0" cy="0" r="3" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* High-Contrast Badge Container */}
            <g transform="translate(0, -22)">
              {/* Background pill */}
              <rect 
                x="-42" 
                y="-12" 
                width="84" 
                height="24" 
                rx="12" 
                fill="#064E3B" 
                stroke="#34D399" 
                strokeWidth="2"
              />
              {/* A Letter Badge Circle */}
              <circle cx="-28" cy="0" r="8" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
              <text 
                x="-28" 
                y="3.5" 
                textAnchor="middle" 
                fill="#FFFFFF" 
                fontSize="10" 
                fontWeight="900"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                A
              </text>

              {/* Label Text */}
              <text 
                x="8" 
                y="3.5" 
                textAnchor="middle" 
                fill="#ECFDF5" 
                fontSize="9" 
                fontWeight="800"
                fontFamily="'JetBrains Mono', monospace"
                letterSpacing="0.5"
              >
                OLISH JOYI
              </text>
            </g>
          </g>

          {/* ========================================================================= */}
          {/* CUSTOM HIGH-CONTRAST DROPOFF MARKER [B] (TEZLOAD ORANGE BRANDING)       */}
          {/* ========================================================================= */}
          <g transform={`translate(${dCoord.x}, ${dCoord.y})`} className="cursor-pointer" filter="url(#markerShadow)">
            {/* Outer Pulsing Beacon Waves */}
            <circle r="18" fill="#FF6B00" fillOpacity="0.25">
              <animate attributeName="r" values="12;24;12" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="fillOpacity" values="0.35;0.05;0.35" dur="2.4s" repeatCount="indefinite" />
            </circle>

            {/* Anchor Pin Pointer */}
            <path
              d="M 0 0 L -5 -10 L 5 -10 Z"
              fill="#FF6B00"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />

            {/* Ground Dot */}
            <circle cx="0" cy="0" r="3" fill="#FF6B00" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* High-Contrast Badge Container */}
            <g transform="translate(0, -22)">
              {/* Background pill */}
              <rect 
                x="-46" 
                y="-12" 
                width="92" 
                height="24" 
                rx="12" 
                fill="#FF6B00" 
                stroke="#FFFFFF" 
                strokeWidth="2"
              />
              {/* B Letter Badge Circle */}
              <circle cx="-32" cy="0" r="8" fill="#000000" stroke="#FFFFFF" strokeWidth="1.5" />
              <text 
                x="-32" 
                y="3.5" 
                textAnchor="middle" 
                fill="#FF6B00" 
                fontSize="10" 
                fontWeight="900"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                B
              </text>

              {/* Label Text */}
              <text 
                x="8" 
                y="3.5" 
                textAnchor="middle" 
                fill="#000000" 
                fontSize="9" 
                fontWeight="900"
                fontFamily="'JetBrains Mono', monospace"
                letterSpacing="0.5"
              >
                YETKAZISH
              </text>
            </g>
          </g>

        </svg>
      </div>

      {/* Bottom Coordinates & Location Labels Footer */}
      <div className="absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between text-[9px] text-slate-300 bg-[#0B132B]/90 backdrop-blur-xs px-2.5 py-1.5 rounded-md border border-white/15">
        <div className="truncate max-w-[48%] flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0 shadow-xs" />
          <span className="truncate text-slate-100 font-medium">
            <strong className="text-emerald-400 font-mono">A:</strong> {pickup.address || `${pLat.toFixed(4)}, ${pLng.toFixed(4)}`}
          </span>
        </div>
        <div className="text-[#FF6B00] font-bold px-1 text-xs">➔</div>
        <div className="truncate max-w-[48%] flex items-center gap-1.5 justify-end">
          <span className="truncate text-slate-100 font-medium">
            <strong className="text-[#FF6B00] font-mono">B:</strong> {dropoff.address || `${dLat.toFixed(4)}, ${dLng.toFixed(4)}`}
          </span>
          <span className="w-2 h-2 rounded-full bg-[#FF6B00] shrink-0 shadow-xs" />
        </div>
      </div>

    </div>
  );
};
