import React, { useState } from 'react';
import { 
  Radio, 
  Truck, 
  Navigation, 
  Activity, 
  MapPin, 
  Filter, 
  Phone, 
  ShieldCheck, 
  Zap, 
  Play, 
  Pause,
  AlertCircle
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { InteractiveMap } from '../common/InteractiveMap';
import { DriverProfile } from '../../types';

export const LiveFleetMap: React.FC = () => {
  const { 
    drivers, 
    orders, 
    appConfig, 
    isSimulationRunning, 
    setIsSimulationRunning 
  } = useTezload();

  const [selectedVehicleType, setSelectedVehicleType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [inspectedDriver, setInspectedDriver] = useState<DriverProfile | null>(null);

  const filteredDrivers = drivers.filter(d => {
    if (selectedVehicleType !== 'all' && d.vehicleId !== selectedVehicleType) return false;
    if (selectedStatus === 'online' && !d.isOnline) return false;
    if (selectedStatus === 'in_transit' && d.currentStatus !== 'in_transit') return false;
    if (selectedStatus === 'idle' && (d.currentStatus !== 'idle' || !d.isOnline)) return false;
    if (selectedStatus === 'offline' && d.isOnline) return false;
    return true;
  });

  const activeDeliveries = orders.filter(o => ['driver_assigned', 'arrived_pickup', 'cargo_loaded', 'in_transit', 'arrived_dropoff'].includes(o.status));

  return (
    <div className="space-y-4 font-sans">
      {/* Header Bar */}
      <div className="bg-white border border-[#141414] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F27D26] border border-[#141414] text-black font-bold">
              <Radio className="w-4 h-4 animate-pulse" />
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-tight text-[#141414]">
              Live Operations & Telemetry Map
            </h2>
          </div>
          <p className="text-xs text-[#141414]/70 mt-1 max-w-2xl font-mono">
            Synchronizing live driver coordinates across Tashkent via Firebase Realtime Database socket heartbeats.
          </p>
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[#EAE8E4] px-2.5 py-1 border border-[#141414] text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 border border-[#141414] animate-pulse" />
            <span className="font-bold">RTDB: ONLINE</span>
          </div>

          <button
            type="button"
            onClick={() => setIsSimulationRunning(!isSimulationRunning)}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold uppercase transition-colors border border-black ${
              isSimulationRunning ? 'bg-[#EAE8E4] text-black hover:bg-white' : 'bg-[#141414] text-white hover:bg-[#F27D26] hover:text-black'
            }`}
          >
            {isSimulationRunning ? (
              <>
                <Pause className="w-3 h-3 text-[#F27D26]" />
                PAUSE GPS
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-emerald-400" />
                RESUME GPS
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-[#141414] p-2.5">
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-700 flex items-center gap-1 px-1">
            <Filter className="w-3 h-3" />
            Filter:
          </span>

          {['all', 'online', 'idle', 'in_transit', 'offline'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setSelectedStatus(st)}
              className={`px-2.5 py-0.5 text-xs font-mono uppercase font-bold border transition-colors ${
                selectedStatus === st
                  ? 'bg-[#141414] text-white border-[#141414]'
                  : 'bg-[#EAE8E4] text-[#141414] hover:bg-white border-[#141414]'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Vehicle filter */}
        <select
          value={selectedVehicleType}
          onChange={(e) => setSelectedVehicleType(e.target.value)}
          className="bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono font-bold focus:outline-none focus:bg-white"
        >
          <option value="all">ALL VEHICLES (Labo, Damas, Porter...)</option>
          <option value="labo">Chevrolet Labo</option>
          <option value="damas">Damas Van</option>
          <option value="porter">Hyundai Porter</option>
          <option value="isuzu">Isuzu 4t</option>
        </select>
      </div>

      {/* Map & Fleet Operations Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left 2 Cols: Interactive Map */}
        <div className="lg:col-span-2 space-y-3">
          <InteractiveMap
            drivers={filteredDrivers}
            activeOrder={activeDeliveries[0] || null}
            heightClass="h-[480px]"
            showRadarSweep={true}
            onDriverClick={(d) => setInspectedDriver(d)}
          />

          {/* Telemetry quick stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white border border-[#141414] p-3 text-center">
              <span className="text-[10px] uppercase font-mono font-bold opacity-60">Total Registered Fleet</span>
              <p className="text-xl font-bold font-mono text-[#141414] mt-0.5">{drivers.length} Units</p>
            </div>
            <div className="bg-white border border-[#141414] p-3 text-center">
              <span className="text-[10px] uppercase font-mono font-bold opacity-60">Active On-Trip</span>
              <p className="text-xl font-bold font-mono text-[#F27D26] mt-0.5">{drivers.filter(d => d.currentStatus === 'in_transit').length} In Transit</p>
            </div>
            <div className="bg-white border border-[#141414] p-3 text-center">
              <span className="text-[10px] uppercase font-mono font-bold opacity-60">Idle Drivers</span>
              <p className="text-xl font-bold font-mono text-emerald-700 mt-0.5">{drivers.filter(d => d.isOnline && d.currentStatus === 'idle').length} Idle</p>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Active Deliveries & Driver Inspector Drawer */}
        <div className="space-y-3">
          {/* Driver details card if inspected */}
          {inspectedDriver ? (
            <div className="bg-white border border-[#141414] p-4 space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
                <span className="text-xs font-mono font-bold uppercase text-[#F27D26]">Driver Telemetry HUD</span>
                <button
                  type="button"
                  onClick={() => setInspectedDriver(null)}
                  className="text-xs font-mono font-bold hover:underline"
                >
                  [CLOSE]
                </button>
              </div>

              <div className="flex items-center gap-3">
                <img src={inspectedDriver.avatar} alt={inspectedDriver.fullName} className="w-12 h-12 object-cover border border-[#141414]" />
                <div>
                  <h4 className="font-bold text-xs uppercase">{inspectedDriver.fullName}</h4>
                  <p className="text-[10px] font-mono text-slate-600">{inspectedDriver.vehicleType}</p>
                  <span className="text-[9px] font-mono font-bold bg-[#EAE8E4] px-1.5 py-0.2 border border-[#141414] mt-0.5 inline-block">
                    {inspectedDriver.plateNumber}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="bg-[#EAE8E4] p-2 border border-[#141414]">
                  <span className="opacity-60 block">COORDINATES</span>
                  <p className="font-bold truncate">{inspectedDriver.lat.toFixed(4)}, {inspectedDriver.lng.toFixed(4)}</p>
                </div>
                <div className="bg-[#EAE8E4] p-2 border border-[#141414]">
                  <span className="opacity-60 block">LIVE HEADING</span>
                  <p className="font-bold">{inspectedDriver.heading}° NNE</p>
                </div>
              </div>

              <div className="space-y-1 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="opacity-70">Rating / Trips:</span>
                  <span className="font-bold">⭐ {inspectedDriver.rating} ({inspectedDriver.totalTrips})</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Today's Earnings:</span>
                  <span className="font-bold text-[#F27D26]">{inspectedDriver.todayEarnings.toLocaleString()} {appConfig.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Status:</span>
                  <span className="uppercase font-bold">{inspectedDriver.currentStatus.replace('_', ' ')}</span>
                </div>
              </div>

              <a
                href={`tel:${inspectedDriver.phone}`}
                className="w-full py-2 bg-[#141414] text-white text-[10px] font-mono uppercase font-bold flex items-center justify-center gap-1.5 border border-black hover:bg-[#F27D26] hover:text-black transition-colors"
              >
                <Phone className="w-3 h-3" />
                Call Driver ({inspectedDriver.phone})
              </a>
            </div>
          ) : (
            <div className="bg-white border border-[#141414] p-3 space-y-2">
              <h4 className="font-bold text-xs uppercase font-mono flex items-center gap-1.5 border-b border-[#141414] pb-2">
                <Activity className="w-3.5 h-3.5 text-[#F27D26]" />
                Live Ongoing Deliveries ({activeDeliveries.length})
              </h4>

              {activeDeliveries.length === 0 ? (
                <div className="p-4 text-center text-slate-500 text-xs font-mono">
                  No active loads in transit.
                </div>
              ) : (
                <div className="space-y-2">
                  {activeDeliveries.map((ord) => (
                    <div key={ord.id} className="bg-[#EAE8E4] border border-[#141414] p-2.5 space-y-1.5 text-xs font-mono">
                      <div className="flex items-center justify-between">
                        <span className="font-bold">{ord.orderNumber}</span>
                        <span className="text-[9px] font-bold bg-white px-1 border border-black uppercase">
                          {ord.status.replace('_', ' ')}
                        </span>
                      </div>
                      
                      <div className="text-[10px] text-slate-700 space-y-0.5">
                        <div className="truncate">Pickup: {ord.pickup.address}</div>
                        <div className="truncate">Dropoff: {ord.dropoff.address}</div>
                      </div>

                      <div className="pt-1.5 border-t border-black/20 flex items-center justify-between text-[10px]">
                        <span>Driver: <strong>{ord.driverName || 'Assigning...'}</strong></span>
                        <span className="font-bold text-[#F27D26]">{ord.pricing.totalAmount.toLocaleString()} {appConfig.currency}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Quick Fleet List */}
          <div className="bg-white border border-[#141414] p-3 space-y-2">
            <h4 className="font-bold text-xs uppercase font-mono border-b border-[#141414] pb-1.5">
              Fleet Radar Overview
            </h4>
            <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
              {filteredDrivers.map(d => (
                <div 
                  key={d.id}
                  onClick={() => setInspectedDriver(d)}
                  className="flex items-center justify-between p-2 bg-[#EAE8E4] hover:bg-white border border-[#141414] cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full border border-black ${d.isOnline ? 'bg-[#F27D26] animate-pulse' : 'bg-gray-400'}`} />
                    <div>
                      <div className="font-bold text-xs">{d.fullName}</div>
                      <div className="text-[9px] font-mono text-slate-600">{d.vehicleType} • {d.plateNumber}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold">
                    ⭐ {d.rating}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
