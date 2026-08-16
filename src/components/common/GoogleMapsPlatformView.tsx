import React, { useState, useEffect, useRef } from 'react';
import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  InfoWindow, 
  useMap,
  useMapsLibrary
} from '@vis.gl/react-google-maps';
import { Truck, MapPin, Navigation, Phone, Star, ShieldCheck, Layers, Compass, CheckCircle2 } from 'lucide-react';
import { DriverProfile, LocationPoint, Order } from '../../types';

// Eye-friendly Google Maps styling (soft contrast, legible roads, minimal eye strain)
const EYE_COMFORT_MAP_STYLE = [
  {
    featureType: 'all',
    elementType: 'geometry',
    stylers: [{ color: '#f5f3ee' }]
  },
  {
    featureType: 'all',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#2c3539' }]
  },
  {
    featureType: 'all',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#ffffff' }, { weight: 2 }]
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#c4e0e5' }]
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#0284c7' }]
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.fill',
    stylers: [{ color: '#fed7aa' }]
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#f97316' }, { weight: 1.2 }]
  },
  {
    featureType: 'road.arterial',
    elementType: 'geometry.fill',
    stylers: [{ color: '#ffffff' }]
  },
  {
    featureType: 'road.arterial',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#e2e8f0' }]
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{ color: '#e2e8f0' }]
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#dcfce7' }]
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#f1f5f9' }]
  }
];

interface GoogleMapsPlatformViewProps {
  apiKey: string;
  drivers?: DriverProfile[];
  activeOrder?: Order | null;
  pickup?: LocationPoint;
  dropoff?: LocationPoint;
  onSelectPickup?: (point: LocationPoint) => void;
  onSelectDropoff?: (point: LocationPoint) => void;
  interactiveSelection?: 'pickup' | 'dropoff' | null;
  onDriverClick?: (driver: DriverProfile) => void;
}

// Inner helper component to manage map bounds and polyline routes
const MapRouteAndBoundsController: React.FC<{
  pickup?: LocationPoint;
  dropoff?: LocationPoint;
  drivers?: DriverProfile[];
}> = ({ pickup, dropoff, drivers }) => {
  const map = useMap();
  const polylineRef = useRef<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map) return;

    // Clear existing polyline
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }

    // If both pickup and dropoff exist, draw custom glowing polyline
    if (pickup?.lat && pickup?.lng && dropoff?.lat && dropoff?.lng) {
      const bounds = new google.maps.LatLngBounds();
      bounds.extend({ lat: pickup.lat, lng: pickup.lng });
      bounds.extend({ lat: dropoff.lat, lng: dropoff.lng });

      drivers?.forEach(d => {
        if (d.isOnline) bounds.extend({ lat: d.lat, lng: d.lng });
      });

      map.fitBounds(bounds, { top: 60, right: 60, bottom: 60, left: 60 });

      // Draw high-visibility route line between A and B
      const line = new google.maps.Polyline({
        path: [
          { lat: pickup.lat, lng: pickup.lng },
          { lat: (pickup.lat + dropoff.lat) / 2 + 0.003, lng: (pickup.lng + dropoff.lng) / 2 - 0.003 },
          { lat: dropoff.lat, lng: dropoff.lng }
        ],
        geodesic: true,
        strokeColor: '#FF6B00',
        strokeOpacity: 0.9,
        strokeWeight: 4,
        map
      });
      polylineRef.current = line;
    } else if (pickup?.lat && pickup?.lng) {
      map.panTo({ lat: pickup.lat, lng: pickup.lng });
    }
  }, [map, pickup, dropoff, drivers]);

  return null;
};

export const GoogleMapsPlatformView: React.FC<GoogleMapsPlatformViewProps> = ({
  apiKey,
  drivers = [],
  activeOrder,
  pickup,
  dropoff,
  onSelectPickup,
  onSelectDropoff,
  interactiveSelection,
  onDriverClick,
}) => {
  const [selectedDriver, setSelectedDriver] = useState<DriverProfile | null>(null);
  const [mapTypeId, setMapTypeId] = useState<google.maps.MapTypeId | 'roadmap' | 'hybrid'>('roadmap');

  const effectivePickup = activeOrder ? activeOrder.pickup : pickup;
  const effectiveDropoff = activeOrder ? activeOrder.dropoff : dropoff;

  const defaultCenter = effectivePickup?.lat 
    ? { lat: effectivePickup.lat, lng: effectivePickup.lng }
    : { lat: 41.311081, lng: 69.279737 }; // Tashkent Amir Temur Square center

  const handleMapClick = (e: google.maps.MapMouseEvent) => {
    if (!e.latLng) return;
    const lat = e.latLng.lat();
    const lng = e.latLng.lng();

    if (interactiveSelection === 'pickup' && onSelectPickup) {
      onSelectPickup({
        address: `Tanlangan Manzil (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
        landmark: 'Google Maps nuqtasi',
        lat,
        lng,
      });
    } else if (interactiveSelection === 'dropoff' && onSelectDropoff) {
      onSelectDropoff({
        address: `Yetkazish Manzili (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
        landmark: 'Google Maps nuqtasi',
        lat,
        lng,
      });
    }
  };

  return (
    <div className="relative w-full h-full select-none">
      <APIProvider apiKey={apiKey} version="weekly">
        <Map
          defaultCenter={defaultCenter}
          defaultZoom={13}
          mapId="TEZLOAD_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
          mapTypeId={mapTypeId}
          options={{
            styles: mapTypeId === 'roadmap' ? EYE_COMFORT_MAP_STYLE : undefined,
            disableDefaultUI: false,
            zoomControl: true,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
          }}
          onClick={handleMapClick}
        >
          <MapRouteAndBoundsController 
            pickup={effectivePickup} 
            dropoff={effectiveDropoff} 
            drivers={drivers}
          />

          {/* Map Layer Switcher Button in HUD */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-white/95 backdrop-blur-xs border border-[#141414] p-1 shadow-md font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setMapTypeId('roadmap')}
              className={`px-2 py-1 font-bold rounded transition-colors ${
                mapTypeId === 'roadmap' ? 'bg-[#FF6B00] text-black' : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              Ko‘chalar
            </button>
            <button
              type="button"
              onClick={() => setMapTypeId('hybrid')}
              className={`px-2 py-1 font-bold rounded transition-colors ${
                mapTypeId === 'hybrid' ? 'bg-[#FF6B00] text-black' : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              Sun’iy yo‘ldosh
            </button>
          </div>

          {/* PICKUP MARKER (A) */}
          {effectivePickup?.lat && effectivePickup?.lng && (
            <AdvancedMarker
              position={{ lat: effectivePickup.lat, lng: effectivePickup.lng }}
              title="Olish Manzili (A)"
            >
              <div className="relative flex flex-col items-center cursor-pointer group">
                <div className="bg-emerald-600 text-white font-extrabold text-[11px] font-mono px-2 py-0.5 rounded-full border-2 border-white shadow-lg flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  A: Olish joyi
                </div>
                <div className="w-4 h-4 bg-emerald-600 rotate-45 -mt-2 border-r-2 border-b-2 border-white" />
                <div className="w-2.5 h-1 bg-black/40 rounded-full blur-[1px] mt-0.5" />
              </div>
            </AdvancedMarker>
          )}

          {/* DROPOFF MARKER (B) */}
          {effectiveDropoff?.lat && effectiveDropoff?.lng && (
            <AdvancedMarker
              position={{ lat: effectiveDropoff.lat, lng: effectiveDropoff.lng }}
              title="Yetkazish Manzili (B)"
            >
              <div className="relative flex flex-col items-center cursor-pointer group">
                <div className="bg-[#FF6B00] text-black font-extrabold text-[11px] font-mono px-2 py-0.5 rounded-full border-2 border-white shadow-lg flex items-center gap-1">
                  <MapPin className="w-3 h-3 fill-black text-[#FF6B00]" />
                  B: Yetkazish
                </div>
                <div className="w-4 h-4 bg-[#FF6B00] rotate-45 -mt-2 border-r-2 border-b-2 border-white" />
                <div className="w-2.5 h-1 bg-black/40 rounded-full blur-[1px] mt-0.5" />
              </div>
            </AdvancedMarker>
          )}

          {/* DRIVERS MARKERS */}
          {drivers.map((driver) => {
            const isAssigned = activeOrder?.driverId === driver.id;
            const isOnline = driver.isOnline;

            return (
              <AdvancedMarker
                key={driver.id}
                position={{ lat: driver.lat, lng: driver.lng }}
                title={`${driver.fullName} (${driver.vehicleType})`}
                onClick={() => {
                  setSelectedDriver(driver);
                  if (onDriverClick) onDriverClick(driver);
                }}
              >
                <div className="relative flex flex-col items-center cursor-pointer transition-transform hover:scale-110">
                  {/* Vehicle Tag Badge */}
                  <div className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border shadow-md flex items-center gap-1 ${
                    isAssigned 
                      ? 'bg-[#FF6B00] text-black border-black ring-2 ring-[#FF6B00]/50'
                      : isOnline 
                      ? 'bg-[#0E1726] text-white border-white/80' 
                      : 'bg-slate-400 text-white border-slate-600'
                  }`}>
                    <Truck className="w-2.5 h-2.5" />
                    <span>{driver.plateNumber || driver.vehicleId}</span>
                  </div>

                  {/* Pulsing Dot */}
                  <div className={`w-3.5 h-3.5 rounded-full border-2 border-white mt-0.5 shadow flex items-center justify-center ${
                    isAssigned ? 'bg-[#FF6B00]' : isOnline ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}>
                    {isOnline && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                    )}
                  </div>
                </div>
              </AdvancedMarker>
            );
          })}

          {/* Driver Detail InfoWindow */}
          {selectedDriver && (
            <InfoWindow
              position={{ lat: selectedDriver.lat, lng: selectedDriver.lng }}
              onCloseClick={() => setSelectedDriver(null)}
            >
              <div className="p-1 max-w-[220px] font-sans text-slate-900 space-y-1.5">
                <div className="flex items-center gap-2">
                  <img 
                    src={selectedDriver.avatar} 
                    alt={selectedDriver.fullName} 
                    className="w-9 h-9 rounded-full object-cover border border-slate-300"
                  />
                  <div>
                    <h4 className="font-bold text-xs leading-tight">{selectedDriver.fullName}</h4>
                    <p className="text-[10px] text-slate-500 font-mono">{selectedDriver.vehicleType}</p>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-amber-600">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{selectedDriver.rating}</span>
                      <span className="text-slate-400 font-normal">({selectedDriver.totalTrips} reys)</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-100 p-1.5 rounded text-[10px] font-mono flex items-center justify-between">
                  <span className="text-slate-500">Davlat Raqami:</span>
                  <span className="font-bold">{selectedDriver.plateNumber}</span>
                </div>

                <a
                  href={`tel:${selectedDriver.phone}`}
                  className="w-full py-1 bg-[#0E1726] text-white text-[10px] font-bold flex items-center justify-center gap-1 rounded hover:bg-[#FF6B00] hover:text-black transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  Qo‘ng‘iroq qilish
                </a>
              </div>
            </InfoWindow>
          )}

        </Map>
      </APIProvider>
    </div>
  );
};
