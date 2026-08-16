import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Truck, MapPin, Navigation, Phone, Star, Layers, Compass, Eye, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { DriverProfile, LocationPoint, Order } from '../../types';

interface LeafletMapViewProps {
  drivers?: DriverProfile[];
  activeOrder?: Order | null;
  pickup?: LocationPoint;
  dropoff?: LocationPoint;
  onSelectPickup?: (point: LocationPoint) => void;
  onSelectDropoff?: (point: LocationPoint) => void;
  interactiveSelection?: 'pickup' | 'dropoff' | null;
  onDriverClick?: (driver: DriverProfile) => void;
}

export const LeafletMapView: React.FC<LeafletMapViewProps> = ({
  drivers = [],
  activeOrder,
  pickup,
  dropoff,
  onSelectPickup,
  onSelectDropoff,
  interactiveSelection,
  onDriverClick,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routePolylineRef = useRef<L.Polyline | null>(null);

  const [activeTileLayer, setActiveTileLayer] = useState<'carto_soft' | 'osm_standard' | 'satellite'>('carto_soft');
  const [selectedDriver, setSelectedDriver] = useState<DriverProfile | null>(null);

  const effectivePickup = activeOrder ? activeOrder.pickup : pickup;
  const effectiveDropoff = activeOrder ? activeOrder.dropoff : dropoff;

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const defaultLat = effectivePickup?.lat || 41.311081;
      const defaultLng = effectivePickup?.lng || 69.279737;

      const map = L.map(mapContainerRef.current, {
        center: [defaultLat, defaultLng],
        zoom: 13,
        zoomControl: false,
        attributionControl: false,
      });

      // Add custom zoom control in bottom right
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Create separate layer for markers
      const markersLayer = L.layerGroup().addTo(map);
      markersLayerRef.current = markersLayer;

      mapInstanceRef.current = map;
    }

    return () => {
      // Keep instance or destroy on unmount
    };
  }, []);

  // Update Base Tile Layer
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing tile layers
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    let tileUrl = '';
    let maxZoom = 19;

    if (activeTileLayer === 'carto_soft') {
      // Soft eye-comfort CartoDB Positron layer (perfect for logistics & navigation)
      tileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
      maxZoom = 20;
    } else if (activeTileLayer === 'osm_standard') {
      // Standard OpenStreetMap with detailed building numbers
      tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      maxZoom = 19;
    } else if (activeTileLayer === 'satellite') {
      // Real satellite imagery (Esri World Imagery)
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      maxZoom = 19;
    }

    L.tileLayer(tileUrl, {
      maxZoom,
      subdomains: 'abcd',
    }).addTo(map);
  }, [activeTileLayer]);

  // Handle map click for selecting A / B locations
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const handleMapClick = (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      if (interactiveSelection === 'pickup' && onSelectPickup) {
        onSelectPickup({
          address: `Tanlangan nuqta (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
          landmark: 'Xaritada belgilangan joy',
          lat,
          lng,
        });
      } else if (interactiveSelection === 'dropoff' && onSelectDropoff) {
        onSelectDropoff({
          address: `Yetkazish manzili (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
          landmark: 'Xaritada belgilangan joy',
          lat,
          lng,
        });
      }
    };

    map.on('click', handleMapClick);
    return () => {
      map.off('click', handleMapClick);
    };
  }, [interactiveSelection, onSelectPickup, onSelectDropoff]);

  // Render Markers (Pickup A, Dropoff B, Drivers) and Route Polyline
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    // Clear previous markers
    markersLayer.clearLayers();

    // Clear route polyline
    if (routePolylineRef.current) {
      map.removeLayer(routePolylineRef.current);
      routePolylineRef.current = null;
    }

    const bounds = L.latLngBounds([]);

    // 1. PICKUP MARKER (A)
    if (effectivePickup?.lat && effectivePickup?.lng) {
      bounds.extend([effectivePickup.lat, effectivePickup.lng]);

      const pickupIcon = L.divIcon({
        className: 'custom-leaflet-pin',
        html: `
          <div style="display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -100%);">
            <div style="background:#10B981; color:#ffffff; font-weight:800; font-size:11px; font-family:'Plus Jakarta Sans',sans-serif; padding:3px 8px; border-radius:999px; border:2px solid #ffffff; box-shadow:0 4px 12px rgba(0,0,0,0.25); display:flex; align-items:center; gap:4px; white-space:nowrap;">
              <span style="width:6px; height:6px; background:#ffffff; border-radius:50%; display:inline-block;"></span>
              A: Olish joyi
            </div>
            <div style="width:12px; height:12px; background:#10B981; transform:rotate(45deg); margin-top:-6px; border-right:2px solid #ffffff; border-bottom:2px solid #ffffff;"></div>
          </div>
        `,
        iconSize: [0, 0],
      });

      L.marker([effectivePickup.lat, effectivePickup.lng], { icon: pickupIcon }).addTo(markersLayer);
    }

    // 2. DROPOFF MARKER (B)
    if (effectiveDropoff?.lat && effectiveDropoff?.lng) {
      bounds.extend([effectiveDropoff.lat, effectiveDropoff.lng]);

      const dropoffIcon = L.divIcon({
        className: 'custom-leaflet-pin',
        html: `
          <div style="display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -100%);">
            <div style="background:#FF6B00; color:#000000; font-weight:800; font-size:11px; font-family:'Plus Jakarta Sans',sans-serif; padding:3px 8px; border-radius:999px; border:2px solid #ffffff; box-shadow:0 4px 12px rgba(0,0,0,0.25); display:flex; align-items:center; gap:4px; white-space:nowrap;">
              <span style="width:6px; height:6px; background:#000000; border-radius:50%; display:inline-block;"></span>
              B: Yetkazish
            </div>
            <div style="width:12px; height:12px; background:#FF6B00; transform:rotate(45deg); margin-top:-6px; border-right:2px solid #ffffff; border-bottom:2px solid #ffffff;"></div>
          </div>
        `,
        iconSize: [0, 0],
      });

      L.marker([effectiveDropoff.lat, effectiveDropoff.lng], { icon: dropoffIcon }).addTo(markersLayer);
    }

    // 3. ROUTE POLYLINE (Between A and B)
    if (effectivePickup?.lat && effectivePickup?.lng && effectiveDropoff?.lat && effectiveDropoff?.lng) {
      const midLat = (effectivePickup.lat + effectiveDropoff.lat) / 2 + 0.004;
      const midLng = (effectivePickup.lng + effectiveDropoff.lng) / 2 - 0.004;

      const pathPoints: [number, number][] = [
        [effectivePickup.lat, effectivePickup.lng],
        [midLat, midLng],
        [effectiveDropoff.lat, effectiveDropoff.lng],
      ];

      // Route polyline with high visibility orange line
      const polyline = L.polyline(pathPoints, {
        color: '#FF6B00',
        weight: 5,
        opacity: 0.9,
        dashArray: '8, 6',
        lineCap: 'round',
      }).addTo(map);

      routePolylineRef.current = polyline;
    }

    // 4. DRIVER MARKERS (Car plates, vehicles, live status)
    drivers.forEach((driver) => {
      const isAssigned = activeOrder?.driverId === driver.id;
      const isOnline = driver.isOnline;

      if (isOnline) {
        bounds.extend([driver.lat, driver.lng]);
      }

      const bgColor = isAssigned ? '#FF6B00' : isOnline ? '#0E1726' : '#94A3B8';
      const textColor = isAssigned ? '#000000' : '#FFFFFF';
      const pulseHtml = isOnline ? `<span style="position:absolute; width:28px; height:28px; background:#10B981; opacity:0.3; border-radius:50%; animation:ping 2s cubic-bezier(0,0,0.2,1) infinite;"></span>` : '';

      const driverIcon = L.divIcon({
        className: 'custom-driver-pin',
        html: `
          <div style="position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; transform:translate(-50%, -50%); cursor:pointer;">
            ${pulseHtml}
            <div style="background:${bgColor}; color:${textColor}; border:1.5px solid #ffffff; font-size:9px; font-weight:800; font-family:'JetBrains Mono',monospace; padding:2px 6px; border-radius:4px; box-shadow:0 2px 8px rgba(0,0,0,0.3); white-space:nowrap; display:flex; align-items:center; gap:3px;">
              <span>🚚</span>
              <span>${driver.plateNumber || driver.vehicleId}</span>
            </div>
            <div style="width:8px; height:8px; background:${isAssigned ? '#FF6B00' : isOnline ? '#10B981' : '#94A3B8'}; border-radius:50%; border:1.5px solid #ffffff; margin-top:2px; box-shadow:0 1px 4px rgba(0,0,0,0.3);"></div>
          </div>
        `,
        iconSize: [0, 0],
      });

      const marker = L.marker([driver.lat, driver.lng], { icon: driverIcon }).addTo(markersLayer);
      marker.on('click', () => {
        setSelectedDriver(driver);
        if (onDriverClick) onDriverClick(driver);
      });
    });

    // Fit map bounds smoothly if multiple points exist
    if (bounds.isValid() && bounds.getNorthEast().lat !== bounds.getSouthWest().lat) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [effectivePickup, effectiveDropoff, drivers, activeOrder, onDriverClick]);

  return (
    <div className="relative w-full h-full select-none overflow-hidden rounded-lg">
      
      {/* Map DOM Canvas */}
      <div ref={mapContainerRef} className="w-full h-full z-0 bg-[#f5f3ee]" />

      {/* Layer Switcher (Streets, Eye-Comfort Voyager, Satellite) */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-white/95 backdrop-blur-xs border border-[#141414] p-1 rounded-md shadow-md font-mono text-[10px]">
        <button
          type="button"
          onClick={() => setActiveTileLayer('carto_soft')}
          className={`px-2 py-1 font-bold rounded transition-colors ${
            activeTileLayer === 'carto_soft' ? 'bg-[#FF6B00] text-black font-extrabold' : 'hover:bg-slate-100 text-slate-700'
          }`}
          title="Ko‘zni toliqtirmaydigan qulay shahar xaritasi"
        >
          Voyager HD
        </button>

        <button
          type="button"
          onClick={() => setActiveTileLayer('osm_standard')}
          className={`px-2 py-1 font-bold rounded transition-colors ${
            activeTileLayer === 'osm_standard' ? 'bg-[#FF6B00] text-black font-extrabold' : 'hover:bg-slate-100 text-slate-700'
          }`}
          title="Ko‘chalar va uylar raqami xaritasi (OpenStreetMap)"
        >
          Uylar & Ko‘chalar
        </button>

        <button
          type="button"
          onClick={() => setActiveTileLayer('satellite')}
          className={`px-2 py-1 font-bold rounded transition-colors ${
            activeTileLayer === 'satellite' ? 'bg-[#FF6B00] text-black font-extrabold' : 'hover:bg-slate-100 text-slate-700'
          }`}
          title="Sun’iy yo‘ldosh tasviri (Real Satellite)"
        >
          Sun’iy yo‘ldosh
        </button>
      </div>

      {/* Selected Driver Inspection Card */}
      {selectedDriver && (
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs border-2 border-[#141414] p-3 z-20 flex items-start gap-3 rounded-lg shadow-2xl font-sans animate-fadeIn">
          <img 
            src={selectedDriver.avatar} 
            alt={selectedDriver.fullName} 
            className="w-12 h-12 rounded-lg object-cover border border-[#141414]" 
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
            <a
              href={`tel:${selectedDriver.phone}`}
              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#0E1726] text-white text-[10px] font-bold rounded hover:bg-[#FF6B00] hover:text-black transition-colors"
            >
              <Phone className="w-3 h-3" />
              Qo‘ng‘iroq: {selectedDriver.phone}
            </a>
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

    </div>
  );
};
