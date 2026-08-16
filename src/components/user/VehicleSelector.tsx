import React from 'react';
import { Truck, Check, Package, Layers, Info } from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';

interface VehicleSelectorProps {
  selectedVehicleId: string;
  onSelectVehicle: (id: string) => void;
  estimatedDistanceKm: number;
  loadersCount: number;
  floorPickup: number;
  floorDropoff: number;
}

export const VehicleSelector: React.FC<VehicleSelectorProps> = ({
  selectedVehicleId,
  onSelectVehicle,
  estimatedDistanceKm,
  loadersCount,
  floorPickup,
  floorDropoff,
}) => {
  const { vehicles, calculateEstimate, appConfig } = useTezload();

  return (
    <div className="space-y-2.5 font-sans">
      <div className="flex items-center justify-between">
        <label className="text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 text-[#141414]">
          <Truck className="w-3.5 h-3.5 text-[#E88024]" />
          Yuk Transportini Tanlang
        </label>
        <span className="text-[10px] font-mono font-bold text-[#141414]/70 bg-white border border-[#141414] px-2 py-0.5">
          {estimatedDistanceKm > 0 ? `Masofa: ~${estimatedDistanceKm} km` : 'Marshrutni belgilang'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {vehicles.map((veh) => {
          const isSelected = selectedVehicleId === veh.id;
          const fare = calculateEstimate(
            veh.id,
            estimatedDistanceKm || 5,
            loadersCount,
            floorPickup,
            floorDropoff
          );

          return (
            <div
              key={veh.id}
              onClick={() => onSelectVehicle(veh.id)}
              className={`relative p-3 cursor-pointer transition-all duration-150 border text-left ${
                isSelected
                  ? 'bg-white border-2 border-[#141414] shadow-[3px_3px_0px_0px_#141414]'
                  : 'bg-white border border-[#141414] hover:bg-[#EAE8E4]'
              }`}
            >
              {isSelected && (
                <div 
                  className="absolute top-2 right-2 px-1.5 py-0.5 bg-[#E88024] border border-[#141414] text-black font-mono font-bold text-[9px] uppercase flex items-center gap-0.5"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                  TANLANGAN
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <img
                  src={veh.image}
                  alt={veh.name}
                  className="w-14 h-12 object-cover border border-[#141414] shrink-0 bg-[#EAE8E4]"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-xs uppercase text-[#141414] truncate">{veh.name}</h4>
                  <p className="text-[10px] text-[#141414]/70 line-clamp-1 font-mono">{veh.popularFor}</p>

                  <div className="flex items-center gap-1.5 mt-1.5 text-[9px] font-mono font-bold">
                    <span className="bg-[#EAE8E4] px-1.5 py-0.5 border border-[#141414]">
                      {veh.capacityKg} kg
                    </span>
                    <span className="bg-[#EAE8E4] px-1.5 py-0.5 border border-[#141414]">
                      {veh.volumeM3} m³
                    </span>
                    <span className="bg-[#EAE8E4] px-1.5 py-0.5 border border-[#141414] text-slate-700 hidden sm:inline">
                      {veh.dimensions}
                    </span>
                  </div>

                  <div className="mt-2 pt-1.5 border-t border-[#141414]/20 flex items-center justify-between font-mono">
                    <span className="text-[9px] uppercase font-bold text-[#141414]/60">Hisoblangan narx:</span>
                    <span className="font-bold text-xs text-[#141414]">
                      {fare.totalAmount.toLocaleString()} <span className="text-[9px] text-[#E88024]">{appConfig.currency}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
