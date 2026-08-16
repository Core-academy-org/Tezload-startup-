import React from 'react';
import { 
  Truck, 
  Smartphone, 
  LayoutDashboard, 
  Layers, 
  Database, 
  Sparkles,
  Zap
} from 'lucide-react';
import { useTezload } from '../context/TezloadContext';
import { AppViewMode } from '../types';
import { TezloadHorseIcon } from './common/TezloadLogo';

export const Navbar: React.FC = () => {
  const { 
    viewMode, 
    setViewMode, 
    appConfig, 
    drivers, 
    orders, 
    activeUserOrder, 
    incomingOrderAlert 
  } = useTezload();

  const activeDriversCount = drivers.filter(d => d.isOnline).length;
  const activeOrdersCount = orders.filter(o => 
    !['completed', 'cancelled'].includes(o.status)
  ).length;

  const navItems: { mode: AppViewMode; label: string; icon: React.ReactNode; badge?: string | number; badgeColor?: string }[] = [
    {
      mode: 'showcase',
      label: 'Brand Showcase',
      icon: <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />,
      badge: 'Brand Guide',
      badgeColor: 'bg-[#FF6B00] text-black font-extrabold',
    },
    {
      mode: 'user',
      label: 'Mijoz (User App)',
      icon: <Smartphone className="w-3.5 h-3.5" />,
      badge: activeUserOrder ? 'Active' : undefined,
      badgeColor: 'bg-emerald-600 text-white font-bold',
    },
    {
      mode: 'driver',
      label: 'Haydovchi (Driver App)',
      icon: <Truck className="w-3.5 h-3.5" />,
      badge: incomingOrderAlert ? 'NEW!' : (activeDriversCount > 0 ? `${activeDriversCount} Online` : undefined),
      badgeColor: incomingOrderAlert ? 'bg-rose-600 text-white animate-pulse' : 'bg-[#141414] text-white',
    },
    {
      mode: 'dual',
      label: 'Dual Live Simulator',
      icon: <Layers className="w-3.5 h-3.5" />,
      badge: '2 Phones',
      badgeColor: 'bg-[#141414] text-[#FF6B00] border border-[#FF6B00]',
    },
    {
      mode: 'admin',
      label: 'Super Admin',
      icon: <LayoutDashboard className="w-3.5 h-3.5" />,
      badge: activeOrdersCount > 0 ? `${activeOrdersCount} Live` : undefined,
      badgeColor: 'bg-[#FF6B00] text-black font-bold',
    },
    {
      mode: 'architecture',
      label: 'Architecture',
      icon: <Database className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0E1726] border-b border-slate-800 text-white select-none font-sans">
      <div className="w-full px-4 sm:px-6 flex items-center justify-between h-14 gap-4">
        
        {/* Brand Identity with Charging Horse Speed Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setViewMode('showcase')}
        >
          <div className="w-9 h-9 bg-[#0B132B] rounded-lg border border-slate-700 flex items-center justify-center p-1 group-hover:border-[#FF6B00] transition-colors shadow-sm">
            <TezloadHorseIcon size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-base tracking-tight uppercase italic text-white flex items-center gap-1">
                <span>TEZLOAD</span>
                <span className="text-[#FF6B00] text-xs not-italic font-bold tracking-widest">-CARGO-</span>
              </span>
              <span className="hidden md:inline-flex text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.2 bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40 rounded">
                OFFICIAL
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono truncate max-w-[200px] sm:max-w-xs">
              {appConfig.slogan}
            </p>
          </div>
        </div>

        {/* View Mode Switcher Toolbar */}
        <nav className="flex items-center gap-1 bg-[#0B132B] p-1 border border-slate-800 rounded-lg">
          {navItems.map((item) => {
            const isActive = viewMode === item.mode;
            return (
              <button
                key={item.mode}
                id={`nav-btn-${item.mode}`}
                type="button"
                onClick={() => setViewMode(item.mode)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-all duration-150 ${
                  isActive
                    ? 'bg-[#FF6B00] text-black font-extrabold shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>
                  {item.icon}
                </span>
                <span className="hidden md:inline">{item.label}</span>
                {item.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono uppercase ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Launch Button */}
        <div className="hidden xl:flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('user')}
            className="px-3 py-1 bg-white hover:bg-slate-100 text-[#0E1726] text-xs font-bold uppercase rounded-md flex items-center gap-1 transition-colors"
          >
            <span>Yuk Yuborish</span>
            <span className="text-[#FF6B00]">→</span>
          </button>
        </div>

      </div>
    </header>
  );
};
