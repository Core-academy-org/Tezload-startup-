import React from 'react';
import { Layers, ArrowRight, Smartphone, Truck, RefreshCw } from 'lucide-react';
import { UserApp } from '../user/UserApp';
import { DriverApp } from '../driver/DriverApp';
import { useTezload } from '../../context/TezloadContext';

export const DualDeviceSimulator: React.FC = () => {
  const { appConfig } = useTezload();

  return (
    <div className="min-h-screen bg-[#F5F4F0] p-4 sm:p-6 lg:p-8 space-y-6 font-sans">
      
      {/* Banner */}
      <div className="bg-white border-2 border-[#141414] p-5 shadow-[4px_4px_0px_0px_#141414] flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#E88024] text-black border border-black">
              <Layers className="w-5 h-5" />
            </span>
            <h2 className="text-base font-extrabold uppercase text-[#141414]">
              Ikki Qurilmali Real-Vaqt Simulyatori (Dual Device Live Sync)
            </h2>
          </div>
          <p className="text-xs text-slate-700 mt-1 max-w-3xl">
            Mijoz telefoni (chapda) va Haydovchi telefoni (o‘ngda) o‘rtasidagi real vaqtli sinxronizatsiya. Chap tomonda buyurtma bering, o‘ng tomonda darhol radar chaqiruvi jiringlaydi!
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#EAE8E4] px-3 py-1.5 border border-[#141414] text-xs">
          <span className="w-2.5 h-2.5 bg-emerald-600 border border-black animate-ping" />
          <span className="font-bold text-[#141414]">Inter-Device WebSocket: FAOLLASHTIRILGAN</span>
        </div>
      </div>

      {/* Side-by-Side Mobile Frames */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto font-mono">
        
        {/* Left: User App Frame */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#141414]">
              <Smartphone className="w-4 h-4 text-[#E88024]" />
              Mijoz Ilovasi (Client App)
            </div>
            <span className="text-[10px] text-slate-600 bg-white px-2 py-0.5 border border-[#141414]">
              User ID: usr-current
            </span>
          </div>

          <div className="bg-white border-2 border-[#141414] p-1.5 shadow-[6px_6px_0px_0px_#141414]">
            <div className="max-h-[860px] overflow-y-auto border border-[#141414]">
              <UserApp />
            </div>
          </div>
        </div>

        {/* Right: Driver App Frame */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#141414]">
              <Truck className="w-4 h-4 text-emerald-700" />
              Haydovchi Ilovasi (Driver Partner HUD)
            </div>
            <span className="text-[10px] text-slate-600 bg-white px-2 py-0.5 border border-[#141414]">
              Status: Online & Verified
            </span>
          </div>

          <div className="bg-white border-2 border-[#141414] p-1.5 shadow-[6px_6px_0px_0px_#141414]">
            <div className="max-h-[860px] overflow-y-auto border border-[#141414]">
              <DriverApp />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
