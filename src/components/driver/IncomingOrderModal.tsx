import React, { useState, useEffect, useRef } from 'react';
import { 
  Radio, 
  MapPin, 
  Package, 
  Users, 
  Check, 
  X, 
  Clock, 
  ShieldCheck,
  Truck,
  Volume2,
  VolumeX,
  Smartphone,
  BellRing
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { Order } from '../../types';

interface IncomingOrderModalProps {
  order: Order;
  onAccept: () => void;
  onReject: () => void;
}

export const IncomingOrderModal: React.FC<IncomingOrderModalProps> = ({
  order,
  onAccept,
  onReject,
}) => {
  const { appConfig } = useTezload();
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isVibrating, setIsVibrating] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Sound generator function to mimic mobile dispatch buzzer / incoming job chime
  const playAlertSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      
      const ctx = audioContextRef.current || new AudioCtx();
      audioContextRef.current = ctx;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Dual-tone high urgency dispatch chime
      const now = ctx.currentTime;
      
      // Tone 1
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now); // D5
      osc1.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5
      gain1.gain.setValueAtTime(0.18, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.25);

      // Tone 2 (echoed second beep)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(880, now + 0.18);
      osc2.frequency.exponentialRampToValueAtTime(1174.66, now + 0.38); // D6
      gain2.gain.setValueAtTime(0.18, now + 0.18);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.18);
      osc2.stop(now + 0.45);
    } catch (e) {
      // AudioContext might be blocked until user gesture, ignore gracefully
    }
  };

  // Trigger hardware vibration if available on mobile
  const triggerHapticVibrate = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([250, 100, 250, 100, 350]);
      } catch (e) {
        // Safe fallback
      }
    }
  };

  // Periodic alert pulse (audio + vibration pulse + countdown timer)
  useEffect(() => {
    // Initial sound & haptic trigger
    playAlertSound();
    triggerHapticVibrate();

    // Repeat alert chime every 4 seconds
    const soundInterval = setInterval(() => {
      playAlertSound();
      triggerHapticVibrate();
    }, 3800);

    // Countdown timer
    const timer = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onReject();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
      clearInterval(soundInterval);
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, [onReject, soundEnabled]);

  const driverEarnings = order.pricing?.driverEarnings || Math.round(order.pricing.totalAmount * 0.88);

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 font-mono overflow-hidden"
      onClick={() => {
        // Unlock AudioContext on interaction if browser required user gesture
        if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
          audioContextRef.current.resume();
        }
      }}
    >
      {/* Background ambient radar flash ring */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[520px] h-[520px] rounded-full bg-[#E88024]/10 animate-ping opacity-60" />
      </div>

      {/* Main Alert Card with Visual Shake & Flashing Neon-Ink Border */}
      <div className={`relative bg-white border-3 border-[#E88024] p-5 max-w-md w-full shadow-[8px_8px_0px_0px_#141414] space-y-4 text-[#141414] transition-all ${
        isVibrating ? 'animate-phone-vibrate animate-flash-border' : 'border-2 border-[#141414]'
      }`}>
        
        {/* Mobile Vibration & Sound Banner */}
        <div className="bg-[#141414] text-white -mx-5 -mt-5 px-4 py-2 flex items-center justify-between border-b-2 border-black">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-[#E88024] text-black px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider animate-pulse">
              <Smartphone className="w-3 h-3 animate-bounce" />
              <span>HAPTIC VIBRATION</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-300">
              <BellRing className="w-3 h-3 text-[#E88024] animate-spin" />
              <span>RADAR SIGNAL</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setIsVibrating(!isVibrating);
                if (!isVibrating) triggerHapticVibrate();
              }}
              className={`px-1.5 py-0.5 text-[9px] font-bold uppercase border transition-colors ${
                isVibrating 
                  ? 'bg-[#E88024] text-black border-black' 
                  : 'bg-white/10 text-slate-400 border-white/20'
              }`}
              title="Tebranish effektini yoqish/o‘chirish"
            >
              {isVibrating ? '📳 Shaking: ON' : 'Shaking: OFF'}
            </button>

            <button
              type="button"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                if (!soundEnabled) playAlertSound();
              }}
              className={`p-1 border transition-colors ${
                soundEnabled 
                  ? 'bg-[#E88024] text-black border-black' 
                  : 'bg-white/10 text-slate-400 border-white/20'
              }`}
              title={soundEnabled ? 'Ovoz yoqilgan' : 'Ovoz o‘chirilgan'}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Top Radar Header & Countdown */}
        <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[#E88024] rounded-full animate-ping shrink-0" />
            <span className="text-xs font-black uppercase tracking-wider text-[#141414]">
              YANGI YUK BUYURTMASI KELDI!
            </span>
          </div>

          <div className="flex items-center gap-1 bg-[#141414] text-white px-2.5 py-1 text-xs font-black border border-black shadow-[2px_2px_0px_0px_#E88024]">
            <Clock className="w-3.5 h-3.5 text-[#E88024] animate-pulse" />
            <span className="text-[#E88024]">00:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}</span>
          </div>
        </div>

        {/* Guaranteed Payout Banner */}
        <div className="bg-[#141414] text-white p-3.5 border-2 border-[#141414] flex items-center justify-between shadow-[3px_3px_0px_0px_#E88024]">
          <div>
            <span className="text-[10px] uppercase text-slate-300 block font-bold">Kafolatlangan Haydovchi Daromadi:</span>
            <div className="text-2xl font-black text-[#E88024] mt-0.5 tracking-tight flex items-baseline gap-1">
              <span>+{driverEarnings.toLocaleString()}</span>
              <span className="text-xs text-white uppercase font-bold">{appConfig.currency}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-black bg-[#E88024] text-black px-2.5 py-1 uppercase border border-black inline-block shadow-[2px_2px_0px_0px_#ffffff]">
              {order.vehicleTypeName}
            </span>
            <span className="block text-[9px] text-slate-400 mt-1 font-bold">12% komissiya o‘chirilgan</span>
          </div>
        </div>

        {/* Route Details Box */}
        <div className="bg-[#EAE8E4] p-3 border-2 border-[#141414] space-y-2 text-xs">
          <div className="flex items-start gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-600 border border-black mt-1 shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="text-[9px] uppercase font-black text-slate-600 block">Olish joyi (~1.2 km masofada)</span>
              <p className="font-bold text-black truncate">{order.pickup.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <span className="w-2.5 h-2.5 bg-rose-600 border border-black mt-1 shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="text-[9px] uppercase font-black text-slate-600 block">Yetkazish manzili ({order.distanceKm} km reys)</span>
              <p className="font-bold text-black truncate">{order.dropoff.address}</p>
            </div>
          </div>
        </div>

        {/* Cargo & Loaders Info */}
        <div className="grid grid-cols-2 gap-2 text-xs bg-[#EAE8E4] p-2.5 border border-[#141414]">
          <div>
            <span className="text-[9px] uppercase font-bold text-slate-600 block">Yuk tavsifi:</span>
            <p className="font-bold truncate text-[#141414]">{order.cargo.description}</p>
          </div>
          <div>
            <span className="text-[9px] uppercase font-bold text-slate-600 block">Yukchilar (Moverlar):</span>
            <p className="font-bold text-black">{order.loadersCount} ta xodim so‘ralgan</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            id="driver-reject-order-btn"
            onClick={onReject}
            className="flex-1 py-3.5 bg-[#EAE8E4] hover:bg-rose-600 hover:text-white text-black font-bold text-xs uppercase border-2 border-[#141414] flex items-center justify-center gap-1 transition-colors active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-4 h-4" />
            Rad Etish
          </button>

          <button
            type="button"
            id="driver-accept-order-btn"
            onClick={onAccept}
            className="flex-[2] py-3.5 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-black text-xs uppercase border-2 border-black shadow-[4px_4px_0px_0px_#141414] flex items-center justify-center gap-2 transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            QABUL QILISH (+{driverEarnings.toLocaleString()})
          </button>
        </div>

      </div>
    </div>
  );
};

