import React, { useState, useEffect } from 'react';
import { 
  Truck, 
  Navigation, 
  MapPin, 
  Compass, 
  Eye, 
  Maximize2, 
  ShieldCheck, 
  Zap, 
  Globe, 
  Key, 
  Sparkles,
  Info,
  CheckCircle2,
  X,
  Layers,
  Map as MapIcon
} from 'lucide-react';
import { DriverProfile, LocationPoint, Order } from '../../types';
import { sampleLandmarks } from '../../data/mockData';
import { GoogleMapsPlatformView } from './GoogleMapsPlatformView';
import { LeafletMapView } from './LeafletMapView';

interface InteractiveMapProps {
  drivers?: DriverProfile[];
  activeOrder?: Order | null;
  pickup?: LocationPoint;
  dropoff?: LocationPoint;
  onSelectPickup?: (point: LocationPoint) => void;
  onSelectDropoff?: (point: LocationPoint) => void;
  heightClass?: string;
  showRadarSweep?: boolean;
  interactiveSelection?: 'pickup' | 'dropoff' | null;
  onDriverClick?: (driver: DriverProfile) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  drivers = [],
  activeOrder,
  pickup,
  dropoff,
  onSelectPickup,
  onSelectDropoff,
  heightClass = 'h-96',
  showRadarSweep = false,
  interactiveSelection = null,
  onDriverClick,
}) => {
  // Get API key from Vite define or local storage override
  const envKey = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
  const [userCustomKey, setUserCustomKey] = useState<string>(() => {
    return localStorage.getItem('tezload_gmp_key') || '';
  });

  // Default to 100% Free Real Streets Map (Leaflet / OSM / Yandex Tiles)
  const [mapEngine, setMapEngine] = useState<'free_streets' | 'google' | 'vector'>('free_streets');

  const [showKeyModal, setShowKeyModal] = useState<boolean>(false);
  const [tempKeyInput, setTempKeyInput] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedDriver, setSelectedDriver] = useState<DriverProfile | null>(null);

  const activeApiKey = userCustomKey || envKey;
  const hasValidApiKey = Boolean(activeApiKey && activeApiKey.length > 10 && activeApiKey !== 'YOUR_API_KEY');

  // Map coordinate conversion for SVG viewport (Tashkent bounds approx lat 41.20 - 41.36, lng 69.15 - 69.35)
  const minLat = 41.20;
  const maxLat = 41.36;
  const minLng = 69.15;
  const maxLng = 69.35;

  const project = (lat: number, lng: number) => {
    const x = ((lng - minLng) / (maxLng - minLng)) * 1000;
    const y = 600 - ((lat - minLat) / (maxLat - minLat)) * 600;
    return { x: Math.max(30, Math.min(970, x)), y: Math.max(30, Math.min(570, y)) };
  };

  const effectivePickup = activeOrder ? activeOrder.pickup : pickup;
  const effectiveDropoff = activeOrder ? activeOrder.dropoff : dropoff;

  const pickupCoord = effectivePickup ? project(effectivePickup.lat, effectivePickup.lng) : null;
  const dropoffCoord = effectiveDropoff ? project(effectiveDropoff.lat, effectiveDropoff.lng) : null;

  const handleSaveApiKey = () => {
    if (tempKeyInput.trim()) {
      localStorage.setItem('tezload_gmp_key', tempKeyInput.trim());
      setUserCustomKey(tempKeyInput.trim());
      setMapEngine('google');
      setShowKeyModal(false);
    }
  };

  return (
    <div 
      id="interactive-map-container" 
      className={`relative w-full ${heightClass} bg-[#F0EDE6] border-2 border-[#141414] select-none shadow-sm rounded-lg overflow-hidden group font-sans`}
    >
      {/* Top Map Engine Switcher & HUD Bar */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between pointer-events-none gap-2">
        
        {/* Left Status Tag */}
        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-xs border border-[#141414] px-2.5 py-1 rounded shadow-xs pointer-events-auto text-[11px] font-mono font-bold">
          <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
          <span className="text-[#0E1726]">
            {activeOrder 
              ? `BUYURTMA: #${activeOrder.orderNumber}` 
              : `RADAR: ${drivers.filter(d => d.isOnline).length} TA HAYDOVCHI`
            }
          </span>
        </div>

        {/* Right Engine Toggle */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          
          {/* Map Engine Toggle */}
          <div className="bg-white/95 backdrop-blur-xs border border-[#141414] p-0.5 rounded shadow-xs flex items-center">
            
            {/* 1. Real Streets Map (100% Free - Yandex / OSM) */}
            <button
              type="button"
              onClick={() => setMapEngine('free_streets')}
              className={`flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded transition-colors ${
                mapEngine === 'free_streets' 
                  ? 'bg-[#FF6B00] text-black font-extrabold shadow-xs' 
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
              title="100% Bepul Real Ko‘chalar Xaritasi (Yandex / OSM)"
            >
              <MapIcon className="w-3 h-3" />
              <span>Real Xarita (Bepul)</span>
            </button>

            {/* 2. Google Maps */}
            <button
              type="button"
              onClick={() => {
                if (!hasValidApiKey) {
                  setShowKeyModal(true);
                } else {
                  setMapEngine('google');
                }
              }}
              className={`flex items-center gap-1 px-2 py-1 text-[10px] font-bold rounded transition-colors ${
                mapEngine === 'google' && hasValidApiKey
                  ? 'bg-[#0E1726] text-white font-extrabold' 
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
              title="Google Maps Platform (API kalit talab qiladi)"
            >
              <Globe className="w-3 h-3" />
              <span>Google Maps</span>
            </button>

            {/* 3. Vektor HD */}
            <button
              type="button"
              onClick={() => setMapEngine('vector')}
              className={`flex items-center gap-1 px-2 py-1 text-[10px] font-bold rounded transition-colors ${
                mapEngine === 'vector' 
                  ? 'bg-[#0E1726] text-white font-extrabold' 
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
              title="Tezload Yengil Vektor Xarita"
            >
              <Compass className="w-3 h-3" />
              <span>Vektor</span>
            </button>
          </div>

          {/* Zoom controls (For Vector Mode) */}
          {mapEngine === 'vector' && (
            <div className="flex items-center gap-0.5 bg-white/95 backdrop-blur-xs border border-[#141414] p-0.5 rounded shadow-xs">
              <button 
                type="button"
                onClick={() => setZoomLevel(prev => Math.min(prev + 0.15, 1.6))}
                className="w-6 h-6 flex items-center justify-center text-xs font-bold font-mono hover:bg-[#0E1726] hover:text-white rounded transition-colors"
                title="Yaqinlashtirish"
              >
                +
              </button>
              <button 
                type="button"
                onClick={() => setZoomLevel(prev => Math.max(prev - 0.15, 0.8))}
                className="w-6 h-6 flex items-center justify-center text-xs font-bold font-mono hover:bg-[#0E1726] hover:text-white rounded transition-colors"
                title="Uzoqlashtirish"
              >
                -
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Interactive Selection Helper Banner */}
      {interactiveSelection && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-20 bg-[#FF6B00] text-black px-3.5 py-1.5 font-bold text-[11px] uppercase font-sans border-2 border-[#141414] shadow-lg flex items-center gap-2 rounded-full animate-bounce">
          <MapPin className="w-4 h-4" />
          <span>Xaritada nuqtani bosing: {interactiveSelection === 'pickup' ? 'A (Olish joyi)' : 'B (Yetkazish manzili)'}</span>
        </div>
      )}

      {/* 1. REAL STREETS FREE MAP ENGINE (100% BEPUL, YANDEX / OSM / CARTO TILES) */}
      {mapEngine === 'free_streets' && (
        <div className="w-full h-full">
          <LeafletMapView
            drivers={drivers}
            activeOrder={activeOrder}
            pickup={effectivePickup}
            dropoff={effectiveDropoff}
            onSelectPickup={onSelectPickup}
            onSelectDropoff={onSelectDropoff}
            interactiveSelection={interactiveSelection}
            onDriverClick={(d) => {
              setSelectedDriver(d);
              if (onDriverClick) onDriverClick(d);
            }}
          />
        </div>
      )}

      {/* 2. GOOGLE MAPS PLATFORM LIVE VIEW */}
      {mapEngine === 'google' && hasValidApiKey && (
        <div className="w-full h-full">
          <GoogleMapsPlatformView
            apiKey={activeApiKey}
            drivers={drivers}
            activeOrder={activeOrder}
            pickup={effectivePickup}
            dropoff={effectiveDropoff}
            onSelectPickup={onSelectPickup}
            onSelectDropoff={onSelectDropoff}
            interactiveSelection={interactiveSelection}
            onDriverClick={(d) => {
              setSelectedDriver(d);
              if (onDriverClick) onDriverClick(d);
            }}
          />
        </div>
      )}

      {/* 3. EYE-COMFORT VECTOR MAP VIEW */}
      {mapEngine === 'vector' && (
        <div 
          className="w-full h-full transition-transform duration-300 ease-out relative"
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
        >
          {/* Subtle Canvas Dot Grid */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#0E1726_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />

          <svg viewBox="0 0 1000 600" className="w-full h-full">
            <defs>
              <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.18" />
              </filter>
              <linearGradient id="routeGradientSoft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FF6B00" />
              </linearGradient>
            </defs>

            {/* City Parks and Green Areas */}
            <path
              d="M 680 180 Q 730 160 760 210 T 710 260 Z"
              fill="#D1FAE5"
              stroke="#A7F3D0"
              strokeWidth="1.5"
              opacity="0.8"
            />
            <path
              d="M 380 340 Q 420 320 450 370 T 400 420 Z"
              fill="#D1FAE5"
              stroke="#A7F3D0"
              strokeWidth="1.5"
              opacity="0.8"
            />

            {/* Waterway */}
            <path
              d="M 60 110 Q 260 190 490 280 T 820 460 T 960 570"
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 60 110 Q 260 190 490 280 T 820 460 T 960 570"
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Tashkent Ring Road (MKAD) */}
            <ellipse cx="500" cy="300" rx="390" ry="235" fill="none" stroke="#CBD5E1" strokeWidth="6" />
            <ellipse cx="500" cy="300" rx="390" ry="235" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="8 6" />

            {/* Little Ring Road */}
            <ellipse cx="500" cy="300" rx="230" ry="145" fill="none" stroke="#E2E8F0" strokeWidth="4" />
            <ellipse cx="500" cy="300" rx="230" ry="145" fill="none" stroke="#94A3B8" strokeWidth="1.5" />

            {/* Main Radial Avenues */}
            <line x1="500" y1="300" x2="200" y2="150" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="500" y1="300" x2="520" y2="35" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="500" y1="300" x2="210" y2="490" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="500" y1="300" x2="890" y2="200" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="500" y1="300" x2="440" y2="575" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />

            {/* Landmarks / Hub Points */}
            {sampleLandmarks.map((lm, idx) => {
              const coord = project(lm.lat, lm.lng);
              return (
                <g 
                  key={idx} 
                  className="cursor-pointer transition-all duration-200 group/lm"
                  onClick={() => {
                    if (interactiveSelection === 'pickup' && onSelectPickup) {
                      onSelectPickup({ address: lm.name, landmark: lm.district, lat: lm.lat, lng: lm.lng });
                    } else if (interactiveSelection === 'dropoff' && onSelectDropoff) {
                      onSelectDropoff({ address: lm.name, landmark: lm.district, lat: lm.lat, lng: lm.lng });
                    }
                  }}
                >
                  <circle cx={coord.x} cy={coord.y} r="3" fill="#64748B" className="group-hover/lm:fill-[#FF6B00] transition-colors" />
                  <rect 
                    x={coord.x - 40} 
                    y={coord.y - 18} 
                    width="80" 
                    height="14" 
                    rx="3" 
                    fill="white" 
                    stroke="#CBD5E1" 
                    strokeWidth="1" 
                    filter="url(#softShadow)"
                    className="group-hover/lm:stroke-[#FF6B00] group-hover/lm:fill-[#FFF7ED] transition-colors"
                  />
                  <text 
                    x={coord.x} 
                    y={coord.y - 8} 
                    textAnchor="middle" 
                    className="fill-[#1E293B] text-[8.5px] font-sans font-bold uppercase pointer-events-none group-hover/lm:fill-[#FF6B00]"
                  >
                    {lm.name.split(',')[0]}
                  </text>
                </g>
              );
            })}

            {/* Active Order Route Polyline */}
            {pickupCoord && dropoffCoord && (
              <g>
                <path
                  d={`M ${pickupCoord.x} ${pickupCoord.y} Q ${(pickupCoord.x + dropoffCoord.x) / 2 + 25} ${(pickupCoord.y + dropoffCoord.y) / 2 - 25} ${dropoffCoord.x} ${dropoffCoord.y}`}
                  fill="none"
                  stroke="#FF6B00"
                  strokeWidth="8"
                  strokeOpacity="0.2"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${pickupCoord.x} ${pickupCoord.y} Q ${(pickupCoord.x + dropoffCoord.x) / 2 + 25} ${(pickupCoord.y + dropoffCoord.y) / 2 - 25} ${dropoffCoord.x} ${dropoffCoord.y}`}
                  fill="none"
                  stroke="url(#routeGradientSoft)"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Radar Sweep Effect */}
            {showRadarSweep && (
              <g transform="translate(500, 300)">
                <circle r="150" fill="none" stroke="#FF6B00" strokeWidth="1" opacity="0.35" strokeDasharray="4 4" />
                <circle r="240" fill="none" stroke="#FF6B00" strokeWidth="1" opacity="0.2" />
                <line x1="0" y1="0" x2="300" y2="0" stroke="#FF6B00" strokeWidth="2.5" opacity="0.7">
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0"
                    to="360"
                    dur="3.5s"
                    repeatCount="indefinite"
                  />
                </line>
              </g>
            )}

            {/* Driver Markers */}
            {drivers.map((driver) => {
              const coord = project(driver.lat, driver.lng);
              const isAssigned = activeOrder?.driverId === driver.id;
              const isOffline = !driver.isOnline;

              return (
                <g 
                  key={driver.id} 
                  className="cursor-pointer transition-transform hover:scale-110"
                  onClick={() => {
                    setSelectedDriver(driver);
                    if (onDriverClick) onDriverClick(driver);
                  }}
                >
                  {driver.isOnline && (
                    <circle cx={coord.x} cy={coord.y} r="16" fill="#10B981" fillOpacity="0.18">
                      <animate attributeName="r" values="10;20;10" dur="2.5s" repeatCount="indefinite" />
                      <animate attributeName="fillOpacity" values="0.25;0.05;0.25" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                  )}

                  <rect 
                    x={coord.x - 12} 
                    y={coord.y - 12} 
                    width="24" 
                    height="24" 
                    rx="6"
                    fill={isAssigned ? '#FF6B00' : isOffline ? '#94A3B8' : '#0E1726'} 
                    stroke="white" 
                    strokeWidth="2"
                    filter="url(#softShadow)"
                  />
                  
                  <g transform={`translate(${coord.x - 6}, ${coord.y - 6})`}>
                    <path
                      d="M1 3h10v6H1z M11 6h3l2 3h-5z"
                      fill={isAssigned ? '#000000' : '#FFFFFF'}
                    />
                  </g>

                  <rect 
                    x={coord.x - 26} 
                    y={coord.y + 14} 
                    width="52" 
                    height="14" 
                    rx="3"
                    fill="white" 
                    stroke="#0E1726" 
                    strokeWidth="1.2" 
                    filter="url(#softShadow)"
                  />
                  <text 
                    x={coord.x} 
                    y={coord.y + 24} 
                    textAnchor="middle" 
                    className="fill-[#0E1726] text-[8px] font-mono font-bold uppercase tracking-tight"
                  >
                    {driver.plateNumber || driver.vehicleId}
                  </text>
                </g>
              );
            })}

            {/* Pickup Pin [A] */}
            {pickupCoord && (
              <g className="cursor-pointer">
                <circle cx={pickupCoord.x} cy={pickupCoord.y} r="18" fill="#10B981" fillOpacity="0.2" />
                <rect 
                  x={pickupCoord.x - 12} 
                  y={pickupCoord.y - 12} 
                  width="24" 
                  height="24" 
                  rx="6"
                  fill="#10B981" 
                  stroke="white" 
                  strokeWidth="2" 
                  filter="url(#softShadow)"
                />
                <text 
                  x={pickupCoord.x} 
                  y={pickupCoord.y + 5} 
                  textAnchor="middle" 
                  className="fill-white text-[12px] font-extrabold font-mono"
                >
                  A
                </text>
              </g>
            )}

            {/* Dropoff Pin [B] */}
            {dropoffCoord && (
              <g className="cursor-pointer">
                <circle cx={dropoffCoord.x} cy={dropoffCoord.y} r="18" fill="#FF6B00" fillOpacity="0.2" />
                <rect 
                  x={dropoffCoord.x - 12} 
                  y={dropoffCoord.y - 12} 
                  width="24" 
                  height="24" 
                  rx="6"
                  fill="#FF6B00" 
                  stroke="white" 
                  strokeWidth="2" 
                  filter="url(#softShadow)"
                />
                <text 
                  x={dropoffCoord.x} 
                  y={dropoffCoord.y + 5} 
                  textAnchor="middle" 
                  className="fill-black text-[12px] font-extrabold font-mono"
                >
                  B
                </text>
              </g>
            )}
          </svg>
        </div>
      )}

      {/* Selected Driver Inspection Card */}
      {selectedDriver && (
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs border-2 border-[#141414] p-3 z-30 flex items-start gap-3 rounded-lg shadow-xl animate-fadeIn font-sans">
          <img 
            src={selectedDriver.avatar} 
            alt={selectedDriver.fullName} 
            className="w-11 h-11 rounded-lg object-cover border border-[#141414]" 
          />
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-bold text-xs text-[#0E1726]">{selectedDriver.fullName}</h4>
              <span className="text-[9px] font-mono px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded font-bold">
                TASDIQLANGAN
              </span>
            </div>
            <p className="text-[11px] text-slate-600 font-mono mt-0.5">
              {selectedDriver.vehicleType} • <strong className="text-black">{selectedDriver.plateNumber}</strong>
            </p>
            <div className="text-[10px] font-mono mt-1 text-slate-700 flex items-center gap-2">
              <span>⭐ {selectedDriver.rating} ({selectedDriver.totalTrips} reys)</span>
              <span>•</span>
              <span className={selectedDriver.isOnline ? 'text-emerald-600 font-bold' : 'text-slate-400'}>
                {selectedDriver.isOnline ? 'ONLINE' : 'OFFLINE'}
              </span>
            </div>
          </div>
          <button 
            type="button" 
            onClick={() => setSelectedDriver(null)}
            className="text-black font-bold text-xs px-1.5 py-0.5 rounded hover:bg-[#141414] hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>
      )}

      {/* GOOGLE MAPS API KEY CONFIGURATION MODAL */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#141414] rounded-xl p-5 max-w-lg w-full shadow-2xl space-y-4 font-sans animate-fadeIn">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#FF6B00]/10 rounded-lg text-[#FF6B00]">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-[#0E1726] uppercase">Xarita Rejimlari & Integratsiya</h3>
                  <p className="text-xs text-slate-500">Google Maps yoki Bepul Ochiq Xaritadan foydalanish</p>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => setShowKeyModal(false)}
                className="p-1 text-slate-400 hover:text-black rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-emerald-900">100% Bepul Real Ko‘chalar Xaritasi allaqachon ulangan!</p>
                  <p className="text-[11px] text-emerald-800 mt-0.5">
                    <strong>"Real Xarita (Bepul)"</strong> tugmasi orqali Toshkent va O‘zbekistonning barcha ko‘chalari, uylar raqami va sun’iy yo‘ldosh tasvirlarini hech qanday to‘lovsiz, karta ulamasdan ishlatishingiz mumkin.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-2 text-[11px]">
                <p className="font-bold text-slate-900">Agar Google Maps API kalitini kiritmoqchi bo‘lsangiz:</p>
                <div className="flex gap-2 mt-1">
                  <input
                    type="text"
                    value={tempKeyInput}
                    onChange={(e) => setTempKeyInput(e.target.value)}
                    placeholder="AIzaSy..."
                    className="flex-1 px-3 py-2 border-2 border-slate-300 rounded-lg text-xs font-mono focus:border-[#FF6B00] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveApiKey}
                    className="px-4 py-2 bg-[#FF6B00] hover:bg-[#e05e00] text-black font-bold rounded-lg text-xs transition-colors"
                  >
                    Saqlash
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setMapEngine('free_streets');
                    setShowKeyModal(false);
                  }}
                  className="px-3 py-1.5 bg-[#0E1726] hover:bg-[#FF6B00] hover:text-black text-white font-bold rounded transition-colors"
                >
                  Bepul Real Xaritani Ochish
                </button>
                <button
                  type="button"
                  onClick={() => setShowKeyModal(false)}
                  className="px-3 py-1.5 text-slate-500 hover:text-black font-semibold"
                >
                  Yopish
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
