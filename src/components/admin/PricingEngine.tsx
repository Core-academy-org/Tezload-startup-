import React, { useState } from 'react';
import { 
  Calculator, 
  DollarSign, 
  Truck, 
  Save, 
  Check, 
  Percent, 
  Users, 
  Clock, 
  ArrowUpRight, 
  ShieldAlert,
  Info,
  Layers
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { VehicleTypeConfig, PricingSettings } from '../../types';

export const PricingEngine: React.FC = () => {
  const { 
    vehicles, 
    pricingSettings, 
    updateVehicle, 
    updatePricingSettings, 
    calculateEstimate, 
    appConfig 
  } = useTezload();

  const [settings, setSettings] = useState<PricingSettings>(pricingSettings);
  const [vehicleList, setVehicleList] = useState<VehicleTypeConfig[]>(vehicles);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sandbox calculation tester state
  const [testVehicleId, setTestVehicleId] = useState<string>('labo');
  const [testDistance, setTestDistance] = useState<number>(10);
  const [testLoaders, setTestLoaders] = useState<number>(2);
  const [testFloorPickup, setTestFloorPickup] = useState<number>(1);
  const [testFloorDropoff, setTestFloorDropoff] = useState<number>(4);
  const [testIsRushHour, setTestIsRushHour] = useState<boolean>(false);

  const handleVehicleChange = (id: string, field: keyof VehicleTypeConfig, value: any) => {
    setVehicleList(prev => prev.map(v => v.id === id ? { ...v, [field]: value } : v));
  };

  const handleSettingsChange = (field: keyof PricingSettings, value: number) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveAll = () => {
    vehicleList.forEach(v => updateVehicle(v.id, v));
    updatePricingSettings(settings);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  // Live estimate calculation
  const estimate = calculateEstimate(
    testVehicleId,
    testDistance,
    testLoaders,
    testFloorPickup,
    testFloorDropoff,
    testIsRushHour
  );

  return (
    <div className="space-y-4 font-sans">
      {/* Header Banner */}
      <div className="bg-white border border-[#141414] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F27D26] border border-[#141414] text-black font-bold">
              <Calculator className="w-4 h-4" />
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-tight text-[#141414]">
              Dynamic Pricing Engine & Fare Matrix
            </h2>
          </div>
          <p className="text-xs text-[#141414]/70 mt-1 max-w-2xl font-mono">
            Define base tariffs, kilometer distance rates, Yukchi (loader) fees, rush-hour multipliers, and platform commission splits.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveAll}
          className="flex items-center gap-2 px-5 py-2 font-mono font-bold text-xs uppercase text-white shadow-none transition-all duration-150 border border-black bg-[#141414] hover:bg-[#F27D26] hover:text-black active:scale-95"
        >
          {saveSuccess ? (
            <>
              <Check className="w-4 h-4 stroke-[3]" />
              TARIFFS SAVED!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              SAVE TARIFF MATRIX
            </>
          )}
        </button>
      </div>

      {/* Global Surcharges & Multipliers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Platform Commission */}
        <div className="bg-white border border-[#141414] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono uppercase font-bold">
            <span className="flex items-center gap-1">
              <Percent className="w-3 h-3 text-[#F27D26]" />
              Platform Cut
            </span>
            <span className="text-black font-mono font-bold">{settings.platformCommissionPercent}%</span>
          </div>
          <input
            type="range"
            min="5"
            max="25"
            step="1"
            value={settings.platformCommissionPercent}
            onChange={(e) => handleSettingsChange('platformCommissionPercent', Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <p className="text-[9px] text-slate-500 font-mono">Deducted from driver payout on job finish.</p>
        </div>

        {/* Loader Fee */}
        <div className="bg-white border border-[#141414] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono uppercase font-bold">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3 text-[#F27D26]" />
              Loader Rate
            </span>
            <span className="text-black font-mono font-bold">{settings.loaderFeePerPerson.toLocaleString()} {appConfig.currency}</span>
          </div>
          <input
            type="number"
            step="5000"
            value={settings.loaderFeePerPerson}
            onChange={(e) => handleSettingsChange('loaderFeePerPerson', Number(e.target.value))}
            className="w-full bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono font-bold focus:outline-none focus:bg-white"
          />
          <p className="text-[9px] text-slate-500 font-mono">Flat per-person loading & unloading rate.</p>
        </div>

        {/* Floor stairs fee */}
        <div className="bg-white border border-[#141414] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono uppercase font-bold">
            <span className="flex items-center gap-1">
              <Layers className="w-3 h-3 text-[#F27D26]" />
              Stairs Per Floor
            </span>
            <span className="text-black font-mono font-bold">{settings.floorStairsFee.toLocaleString()} {appConfig.currency}</span>
          </div>
          <input
            type="number"
            step="2000"
            value={settings.floorStairsFee}
            onChange={(e) => handleSettingsChange('floorStairsFee', Number(e.target.value))}
            className="w-full bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono font-bold focus:outline-none focus:bg-white"
          />
          <p className="text-[9px] text-slate-500 font-mono">Applied per floor above 1st when lifting.</p>
        </div>

        {/* Rush Hour Multiplier */}
        <div className="bg-white border border-[#141414] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono uppercase font-bold">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#F27D26]" />
              Rush Hour Surge
            </span>
            <span className="text-black font-mono font-bold">{settings.rushHourMultiplier}x</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="2.0"
            step="0.05"
            value={settings.rushHourMultiplier}
            onChange={(e) => handleSettingsChange('rushHourMultiplier', Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <p className="text-[9px] text-slate-500 font-mono">Peak hours surge coefficient (Tashkent traffic).</p>
        </div>
      </div>

      {/* Main Grid: Vehicle Matrix & Live Calculator Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left 2 Cols: Vehicle Class Tariff Table */}
        <div className="lg:col-span-2 bg-white border border-[#141414] p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
            <h3 className="font-bold uppercase tracking-wider text-xs flex items-center gap-2">
              <Truck className="w-3.5 h-3.5 text-[#F27D26]" />
              Vehicle Class Fares & Payload Capacities
            </h3>
            <span className="text-[10px] font-mono opacity-60 uppercase">{vehicleList.length} Categories</span>
          </div>

          <div className="space-y-3">
            {vehicleList.map((veh) => (
              <div 
                key={veh.id} 
                className="bg-[#EAE8E4] border border-[#141414] p-3 space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <img src={veh.image} alt={veh.name} className="w-12 h-10 object-cover border border-[#141414]" />
                    <div>
                      <h4 className="font-bold text-xs uppercase">{veh.name}</h4>
                      <p className="text-[10px] text-slate-600 font-mono">{veh.popularFor}</p>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 bg-white border border-[#141414] font-mono font-bold">
                    CAP: {veh.capacityKg} KG / {veh.volumeM3} M³
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#141414]/20">
                  <div className="space-y-0.5">
                    <label className="text-[9px] font-mono uppercase font-bold text-slate-700">Base Fare ({appConfig.currency})</label>
                    <input
                      type="number"
                      step="5000"
                      value={veh.baseFare}
                      onChange={(e) => handleVehicleChange(veh.id, 'baseFare', Number(e.target.value))}
                      className="w-full bg-white border border-[#141414] px-2 py-1 text-xs font-mono font-bold focus:outline-none"
                    />
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[9px] font-mono uppercase font-bold text-slate-700">Per Km Rate ({appConfig.currency})</label>
                    <input
                      type="number"
                      step="500"
                      value={veh.perKmRate}
                      onChange={(e) => handleVehicleChange(veh.id, 'perKmRate', Number(e.target.value))}
                      className="w-full bg-white border border-[#141414] px-2 py-1 text-xs font-mono font-bold focus:outline-none"
                    />
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[9px] font-mono uppercase font-bold text-slate-700">Payload Limit (Kg)</label>
                    <input
                      type="number"
                      step="100"
                      value={veh.capacityKg}
                      onChange={(e) => handleVehicleChange(veh.id, 'capacityKg', Number(e.target.value))}
                      className="w-full bg-white border border-[#141414] px-2 py-1 text-xs font-mono focus:outline-none"
                    />
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[9px] font-mono uppercase font-bold text-slate-700">Cargo Dimensions</label>
                    <input
                      type="text"
                      value={veh.dimensions}
                      onChange={(e) => handleVehicleChange(veh.id, 'dimensions', e.target.value)}
                      className="w-full bg-white border border-[#141414] px-2 py-1 text-xs font-mono focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Live Sandbox Simulator */}
        <div className="bg-white border border-[#141414] p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
            <h3 className="font-bold uppercase tracking-wider text-xs flex items-center gap-2">
              <ArrowUpRight className="w-3.5 h-3.5 text-[#F27D26]" />
              Fare Estimation Sandbox
            </h3>
            <span className="text-[9px] bg-black text-white px-1.5 py-0.2 font-mono uppercase">LIVE TEST</span>
          </div>

          <div className="space-y-3">
            {/* Vehicle select */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-bold text-slate-700">Select Vehicle Class</label>
              <select
                value={testVehicleId}
                onChange={(e) => setTestVehicleId(e.target.value)}
                className="w-full bg-[#EAE8E4] border border-[#141414] px-2 py-1.5 text-xs font-bold focus:outline-none focus:bg-white"
              >
                {vehicleList.map(v => (
                  <option key={v.id} value={v.id}>{v.name} (Base: {v.baseFare.toLocaleString()})</option>
                ))}
              </select>
            </div>

            {/* Distance Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono uppercase font-bold">
                <span>Trip Distance</span>
                <span className="text-[#F27D26] font-bold">{testDistance} KM</span>
              </div>
              <input
                type="range"
                min="1"
                max="80"
                value={testDistance}
                onChange={(e) => setTestDistance(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            {/* Loaders count */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono uppercase font-bold">
                <span>Yukchi Loaders</span>
                <span>{testLoaders} Persons</span>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map(num => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setTestLoaders(num)}
                    className={`flex-1 py-1 text-xs font-mono font-bold border border-[#141414] transition-colors ${
                      testLoaders === num 
                        ? 'bg-[#141414] text-white' 
                        : 'bg-[#EAE8E4] text-[#141414] hover:bg-white'
                    }`}
                  >
                    {num === 0 ? '0' : `+${num}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Floor settings */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-0.5">
                <label className="text-[9px] font-mono uppercase font-bold text-slate-700">Pickup Floor</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={testFloorPickup}
                  onChange={(e) => setTestFloorPickup(Number(e.target.value))}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono"
                />
              </div>
              <div className="space-y-0.5">
                <label className="text-[9px] font-mono uppercase font-bold text-slate-700">Dropoff Floor</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={testFloorDropoff}
                  onChange={(e) => setTestFloorDropoff(Number(e.target.value))}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono"
                />
              </div>
            </div>

            {/* Rush hour toggle */}
            <div className="flex items-center justify-between p-2 border border-[#141414] bg-[#EAE8E4]">
              <span className="text-[10px] font-mono uppercase font-bold">Simulate Rush Surge</span>
              <button
                type="button"
                onClick={() => setTestIsRushHour(!testIsRushHour)}
                className={`text-[9px] font-mono font-bold uppercase px-2 py-1 border border-black ${
                  testIsRushHour ? 'bg-[#F27D26] text-black' : 'bg-white text-gray-700'
                }`}
              >
                {testIsRushHour ? '1.25x SURGE' : '1.0x NORMAL'}
              </button>
            </div>

            {/* Result Breakdown Card */}
            <div className="bg-[#141414] text-white border border-[#141414] p-3 space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-slate-300 text-[11px]">
                <span>Base Fare:</span>
                <span>{estimate.baseFare.toLocaleString()} {appConfig.currency}</span>
              </div>
              <div className="flex justify-between text-slate-300 text-[11px]">
                <span>Distance ({testDistance}km):</span>
                <span>{estimate.distanceFee.toLocaleString()} {appConfig.currency}</span>
              </div>
              {estimate.loaderFee > 0 && (
                <div className="flex justify-between text-[#F27D26] text-[11px]">
                  <span>Yukchi ({testLoaders}p):</span>
                  <span>+{estimate.loaderFee.toLocaleString()} {appConfig.currency}</span>
                </div>
              )}
              {estimate.stairsFee > 0 && (
                <div className="flex justify-between text-blue-300 text-[11px]">
                  <span>Stairs Surcharge:</span>
                  <span>+{estimate.stairsFee.toLocaleString()} {appConfig.currency}</span>
                </div>
              )}
              
              <div className="pt-2 border-t border-white/20 flex justify-between text-xs font-bold text-white">
                <span>Customer Total:</span>
                <span className="text-[#F27D26] text-sm">{estimate.totalAmount.toLocaleString()} {appConfig.currency}</span>
              </div>

              <div className="pt-2 border-t border-white/20 grid grid-cols-2 gap-2 text-[10px]">
                <div className="bg-white/10 p-1.5">
                  <div className="opacity-60">Platform ({pricingSettings.platformCommissionPercent}%):</div>
                  <div className="font-bold">{estimate.platformCommission.toLocaleString()} {appConfig.currency}</div>
                </div>
                <div className="bg-white/10 p-1.5">
                  <div className="opacity-60">Driver Net:</div>
                  <div className="font-bold text-emerald-400">{estimate.driverEarnings.toLocaleString()} {appConfig.currency}</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
