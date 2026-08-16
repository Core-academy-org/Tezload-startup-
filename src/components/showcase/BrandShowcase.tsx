import React, { useState } from 'react';
import { 
  Package, 
  MapPin, 
  Users, 
  Navigation, 
  CreditCard, 
  Star, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Wallet, 
  Truck, 
  Phone, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight,
  ExternalLink,
  Download,
  Share2,
  Sparkles,
  Smartphone,
  Eye
} from 'lucide-react';
import { TezloadLogo, TezloadHorseIcon } from '../common/TezloadLogo';
import { useTezload } from '../../context/TezloadContext';

export const BrandShowcase: React.FC = () => {
  const { setViewMode, appConfig } = useTezload();
  const [activeScreenTab, setActiveScreenTab] = useState<'all' | 'home' | 'order' | 'tracking'>('all');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadBrandKit = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#0E1726] font-sans pb-16 selection:bg-[#FF6B00]/20 selection:text-[#FF6B00]">
      
      {/* Top Floating Control Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-14 z-30 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00] animate-pulse" />
          <span className="font-bold text-xs uppercase tracking-wider text-slate-800">
            TEZLOAD CARGO • OFFICIAL BRAND & ECOSYSTEM SHOWCASE
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('user')}
            className="px-3.5 py-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs font-bold uppercase rounded-lg shadow-sm flex items-center gap-1.5 transition-all"
          >
            <Smartphone className="w-3.5 h-3.5" />
            Mijoz Ilovasini Ishga Tushirish →
          </button>

          <button
            type="button"
            onClick={() => setViewMode('dual')}
            className="px-3 py-1.5 bg-[#0E1726] hover:bg-slate-800 text-white text-xs font-bold uppercase rounded-lg flex items-center gap-1.5 transition-all"
          >
            Dual Simulator (Live Sync)
          </button>

          <button
            type="button"
            onClick={handleDownloadBrandKit}
            className="px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold uppercase rounded-lg flex items-center gap-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            {downloadSuccess ? 'Brand Pack Yuklandi!' : 'Brand Kit (SVG & PNG)'}
          </button>
        </div>
      </div>

      {/* Main Presentation Container matching the exact uploaded board */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* ========================================================= */}
        {/* SECTION 1: TOP BRAND HEADER & HERO BANNER */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Top Left: TEZLOAD CARGO LOGO & Slogan */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute -top-16 -left-16 w-48 h-48 bg-orange-50 rounded-full blur-3xl pointer-events-none" />
            
            {/* The Charging Horse Speed Logo */}
            <div className="transform hover:scale-105 transition-transform duration-300">
              <TezloadLogo size="hero" showSlogan={true} />
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 w-full flex items-center justify-center gap-6 text-xs text-slate-500 font-medium">
              <span>✓ Toshkent & O‘zbekiston</span>
              <span>•</span>
              <span>✓ 24/7 Tezkor Dispatch</span>
              <span>•</span>
              <span>✓ LABO & Porter</span>
            </div>
          </div>

          {/* Top Right: HERO BANNER (TEZLIKDA ISHONCH) */}
          <div className="lg:col-span-7 bg-[#0B132B] rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-md flex flex-col justify-between">
            {/* Background Night Skyline Silhouette & City Lights */}
            <div 
              className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&auto=format&fit=crop&q=80')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B132B] via-[#0B132B]/90 to-transparent pointer-events-none" />

            {/* Hero Text & Badges */}
            <div className="relative z-10 space-y-4 max-w-xl">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-none">
                  TEZLIKDA <br />
                  <span className="text-[#FF6B00] drop-shadow-sm">ISHONCH</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
                  LABO, yuk ko‘taruvchilar va logistika xizmatlari – bir platformada.
                </p>
              </div>

              {/* 3 Circular Value Badges */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-xs font-bold">
                  <span className="w-5 h-5 rounded-full bg-[#FF6B00] flex items-center justify-center text-white text-[10px]">
                    ⚡
                  </span>
                  <span>TEZ</span>
                </div>

                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-xs font-bold">
                  <span className="w-5 h-5 rounded-full bg-[#FF6B00] flex items-center justify-center text-white text-[10px]">
                    🛡️
                  </span>
                  <span>ISHONCHLI</span>
                </div>

                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-xs font-bold">
                  <span className="w-5 h-5 rounded-full bg-[#FF6B00] flex items-center justify-center text-white text-[10px]">
                    🕒
                  </span>
                  <span>24/7 DOIM SIZ BILAN</span>
                </div>
              </div>
            </div>

            {/* Truck & Mover Staff Showcase Mockup */}
            <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-xl p-1 shadow-md flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=160&auto=format&fit=crop&q=80" 
                    alt="Labo Truck" 
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div>
                  <div className="font-extrabold text-sm text-white flex items-center gap-1.5">
                    <span>CHEVROLET LABO-PLUS</span>
                    <span className="px-1.5 py-0.5 bg-[#FF6B00] text-black text-[9px] font-black rounded">700 KG</span>
                  </div>
                  <p className="text-xs text-slate-300">Professional yukchilar jamoasi bilan</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewMode('user')}
                className="px-4 py-2 bg-[#FF6B00] hover:bg-white hover:text-black text-white font-bold text-xs uppercase rounded-lg transition-colors flex items-center gap-1.5 shadow-md"
              >
                Buyurtma Berish
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* SECTION 2: APP ICON & 6 CORE WORKFLOW ICONS BAR */}
        {/* ========================================================= */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 items-center">
            
            {/* App Icon Tile */}
            <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center text-center p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-16 h-16 bg-[#0B132B] rounded-2xl p-2.5 shadow-md flex flex-col items-center justify-center">
                <TezloadHorseIcon size={32} />
                <span className="text-[7px] text-[#FF6B00] font-black tracking-widest uppercase mt-0.5">
                  - CARGO -
                </span>
              </div>
              <span className="mt-2 text-xs font-extrabold text-slate-800 uppercase">
                TEZLOAD APP
              </span>
            </div>

            {/* 6 Process Vector Icons */}
            {[
              {
                icon: <Package className="w-6 h-6 text-[#0E1726]" />,
                title: 'YUK CHAQIRISH',
                desc: 'Bir daqiqada online',
              },
              {
                icon: <MapPin className="w-6 h-6 text-[#0E1726]" />,
                title: 'ENG YAQIN DRIVER',
                desc: 'GPS avto-topish',
              },
              {
                icon: <Users className="w-6 h-6 text-[#0E1726]" />,
                title: 'YUK KO‘TARUVCHI',
                desc: 'Tajribali moverlar',
              },
              {
                icon: <Navigation className="w-6 h-6 text-[#0E1726]" />,
                title: 'REAL VAQTDA KUZATUV',
                desc: 'Jonli marshrut xaritasi',
              },
              {
                icon: <CreditCard className="w-6 h-6 text-[#0E1726]" />,
                title: 'XAVFSIZ TO‘LOV',
                desc: 'Click, Payme, Naqd',
              },
              {
                icon: <Star className="w-6 h-6 text-[#0E1726]" />,
                title: 'BAHOLASH VA FIKR',
                desc: 'Sifat kafolati',
              },
            ].map((item, idx) => (
              <div 
                key={idx}
                className="flex flex-col items-center text-center p-3 rounded-xl hover:bg-orange-50/60 transition-colors group cursor-pointer"
                onClick={() => setViewMode('user')}
              >
                <div className="w-12 h-12 rounded-full border-2 border-slate-800 flex items-center justify-center bg-white group-hover:border-[#FF6B00] group-hover:bg-[#FF6B00]/10 transition-colors">
                  {item.icon}
                </div>
                <h4 className="mt-2 text-[11px] font-black text-slate-900 uppercase tracking-tight">
                  {item.title}
                </h4>
                <p className="text-[10px] text-slate-500 mt-0.5">{item.desc}</p>
              </div>
            ))}

          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 3: 3-COLUMN CONTENT SHOWCASE */}
        {/* 1) App Ko'rinishi (3 Screens) | 2) Mijozlar Fikri | 3) Brand Qo'llanishi */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* COLUMN 1: APP KO'RINISHI (6 Columns on desktop) */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#FF6B00]" />
                  APP KO‘RINISHI
                </h3>
                <p className="text-xs text-slate-500">Mijoz uchun qulay va tezkor buyurtma jarayoni</p>
              </div>

              <span className="text-[10px] font-bold px-2 py-0.5 bg-orange-50 text-[#FF6B00] border border-orange-200 rounded-full">
                3 Ta Asosiy Ekran
              </span>
            </div>

            {/* 3 Mobile Phone Mockup Cards Side by Side */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              
              {/* Phone 1: Asosiy sahifa */}
              <div className="bg-slate-50 rounded-2xl p-3 border-2 border-slate-800 shadow-sm flex flex-col justify-between text-xs space-y-2">
                <div>
                  <div className="text-center font-black pb-1 border-b border-slate-200">
                    <span className="text-[10px] text-slate-400">‹</span>
                    <span className="text-[10px] font-extrabold tracking-tight uppercase mx-1">TEZLOAD</span>
                    <span className="text-[8px] text-[#FF6B00] font-bold">-CARGO-</span>
                  </div>

                  <h5 className="font-extrabold text-[11px] mt-2 leading-tight">
                    Qayerga yuk yubormoqchisiz?
                  </h5>

                  <div className="mt-2 space-y-1 text-[10px]">
                    <div className="p-1.5 bg-white border border-slate-200 rounded flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="truncate text-slate-600">○ Manzil A</span>
                    </div>
                    <div className="p-1.5 bg-white border border-slate-200 rounded flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      <span className="truncate text-slate-600">○ Manzil B</span>
                    </div>
                  </div>

                  <button 
                    type="button"
                    onClick={() => setViewMode('user')}
                    className="w-full mt-2 py-1.5 bg-[#FF6B00] text-white rounded font-extrabold text-[10px] uppercase shadow-xs hover:bg-[#e05e00]"
                  >
                    Yuk chaqirish
                  </button>

                  <div className="mt-2 grid grid-cols-3 gap-1 text-[8px] text-center font-bold">
                    <div className="p-1 bg-white border border-slate-200 rounded">Labo</div>
                    <div className="p-1 bg-white border border-slate-200 rounded truncate">3t gacha</div>
                    <div className="p-1 bg-white border border-slate-200 rounded truncate">5t gacha</div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 text-center text-[10px] font-extrabold text-slate-700 uppercase">
                  Asosiy sahifa
                </div>
              </div>

              {/* Phone 2: Buyurtma jarayoni */}
              <div className="bg-slate-50 rounded-2xl p-3 border-2 border-slate-800 shadow-sm flex flex-col justify-between text-xs space-y-2">
                <div>
                  <div className="text-center font-bold pb-1 border-b border-slate-200 text-[10px]">
                    ‹ Buyurtma tafsilotlari
                  </div>

                  <div className="mt-2 space-y-1 text-[9px] bg-white p-1.5 rounded border border-slate-200">
                    <div className="font-semibold text-slate-500">Manzil A: <strong className="text-slate-800">Toshkent, Chilonzor</strong></div>
                    <div className="font-semibold text-slate-500">Manzil B: <strong className="text-slate-800">Toshkent, Sergeli</strong></div>
                  </div>

                  <div className="mt-1.5 space-y-1 text-[9px]">
                    <div className="flex justify-between text-slate-600">
                      <span>Yuk turi:</span>
                      <strong className="text-slate-800">Mebel ›</strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Yuk og‘irligi:</span>
                      <strong className="text-slate-800">~300 kg</strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Qo‘shimcha:</span>
                      <strong className="text-slate-800">Yukchi (+2 kishi) ›</strong>
                    </div>
                  </div>

                  <div className="mt-2 p-1.5 bg-orange-50 border border-orange-200 rounded flex justify-between items-center text-[9px]">
                    <span className="text-slate-600">Taxminiy narxi:</span>
                    <strong className="text-[#FF6B00] text-[10px]">120 000 so‘m</strong>
                  </div>

                  <button 
                    type="button"
                    onClick={() => setViewMode('user')}
                    className="w-full mt-2 py-1.5 bg-[#FF6B00] text-white rounded font-extrabold text-[10px] uppercase shadow-xs hover:bg-[#e05e00]"
                  >
                    Tasdiqlash
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-200 text-center text-[10px] font-extrabold text-slate-700 uppercase">
                  Buyurtma jarayoni
                </div>
              </div>

              {/* Phone 3: Buyurtma kuzatuvi */}
              <div className="bg-slate-50 rounded-2xl p-3 border-2 border-slate-800 shadow-sm flex flex-col justify-between text-xs space-y-2">
                <div>
                  <div className="text-center font-bold pb-1 border-b border-slate-200 text-[10px]">
                    ‹ Buyurtma #12345
                  </div>

                  <div className="mt-1.5 text-center">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-bold rounded-full">
                      Haydovchi keldi
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 bg-white p-1.5 rounded border border-slate-200 text-[9px]">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
                      alt="Driver" 
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold truncate">Sanjar</div>
                      <div className="text-[8px] text-slate-500">⭐ 4.9 • 01 234 ABC</div>
                    </div>
                  </div>

                  {/* Route Map mini */}
                  <div className="mt-2 h-14 bg-slate-200 rounded border border-slate-300 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:8px_8px]" />
                    <svg className="w-full h-full" viewBox="0 0 100 50">
                      <path d="M 15 40 Q 50 10 85 20" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="3,3" />
                      <circle cx="15" cy="40" r="4" fill="#10b981" />
                      <circle cx="85" cy="20" r="4" fill="#0284c7" />
                    </svg>
                  </div>

                  <div className="mt-2 text-center text-[9px]">
                    <span className="text-slate-500">Manzil B ga yetkazish vaqti:</span>
                    <strong className="block text-[#FF6B00] font-black text-[10px]">18 daqiqa</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 text-center text-[10px] font-extrabold text-slate-700 uppercase">
                  Buyurtma kuzatuvi
                </div>
              </div>

            </div>

            {/* Launch Interactive App Banner */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setViewMode('user')}
                className="w-full py-2.5 bg-[#0E1726] hover:bg-[#FF6B00] text-white font-bold text-xs uppercase rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" />
                Interaktiv Mijoz Ilovasida Sinab Ko‘rish
              </button>
            </div>
          </div>

          {/* COLUMN 2: MIJOZLAR FIKRI (3 Columns on desktop) */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  MIJOZLAR FIKRI
                </h3>
                <span className="text-[10px] font-bold text-slate-500">⭐ 4.9 (4,200+)</span>
              </div>

              {/* Reviews List */}
              <div className="mt-4 space-y-3">
                {[
                  {
                    name: 'Azizbek T.',
                    stars: 5,
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
                    comment: 'Xizmat juda tez va ishonchli. Yuk vaqtida yetib bordi, haydovchi xushmuomala edi. Tavsiya qilaman!',
                  },
                  {
                    name: 'Dilshoda M.',
                    stars: 5,
                    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
                    comment: 'Ilovadan foydalanish juda oson. Hamyonbop narxlar va sifatli xizmat. Doim Tezload bilan ishlayman.',
                  },
                  {
                    name: 'Jahongir R.',
                    stars: 5,
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
                    comment: 'Yukim xavfsiz yetkazildi. Kuzatuv xizmati orqali hammasini real vaqtda ko‘rdim. Zo‘r servis!',
                  },
                ].map((rev, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <img 
                        src={rev.avatar} 
                        alt={rev.name} 
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <h5 className="font-bold text-xs text-slate-900 leading-none">{rev.name}</h5>
                        <div className="flex text-amber-500 text-[10px] mt-0.5">
                          {'★'.repeat(rev.stars)}
                        </div>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 text-center">
              <span className="text-[10px] text-slate-500">
                100% haqiqiy foydalanuvchilar baholari
              </span>
            </div>
          </div>

          {/* COLUMN 3: BRAND QO'LLANISHI (3 Columns on desktop) */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#FF6B00]" />
                  BRAND QO‘LLANISHI
                </h3>
                <span className="text-[10px] font-bold text-slate-500">Merch & Identika</span>
              </div>

              {/* Physical Items Mockups Grid */}
              <div className="mt-4 space-y-3">
                
                {/* 1. Branded Cap & Polo */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Cap Mockup */}
                  <div className="bg-[#0B132B] rounded-xl p-3 text-center text-white border border-slate-800 relative overflow-hidden flex flex-col items-center justify-center h-24">
                    <TezloadHorseIcon size={24} />
                    <span className="text-[8px] font-bold tracking-widest text-[#FF6B00] uppercase mt-1">
                      CAP UNIFORM
                    </span>
                    <span className="text-[7px] text-slate-400">Haydovchi Bosh kiyimi</span>
                  </div>

                  {/* Polo Uniform Mockup */}
                  <div className="bg-[#0E1726] rounded-xl p-3 text-center text-white border-t-2 border-[#FF6B00] border-slate-800 relative overflow-hidden flex flex-col items-center justify-center h-24">
                    <div className="w-6 h-6 rounded-full bg-[#FF6B00]/20 flex items-center justify-center text-[10px] font-bold text-[#FF6B00]">
                      👕
                    </div>
                    <span className="text-[8px] font-bold tracking-wider uppercase text-white mt-1">
                      POLO SHIRT
                    </span>
                    <span className="text-[7px] text-slate-400">Kuryer Maxsus Libosi</span>
                  </div>
                </div>

                {/* 2. Branded Courier Parcel Box */}
                <div className="bg-[#1E293B] rounded-xl p-3 text-white border border-slate-700 flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#0B132B] rounded-lg border border-[#FF6B00]/30 flex flex-col items-center justify-center shrink-0">
                    <TezloadHorseIcon size={20} />
                    <span className="text-[6px] text-[#FF6B00] font-black">BOX-PACK</span>
                  </div>
                  <div className="min-w-0">
                    <h5 className="font-bold text-xs text-white uppercase truncate">Tezload Cargo Box</h5>
                    <p className="text-[9px] text-slate-300">Mustahkam yuk qutilari va himoya lentalari</p>
                    <div className="flex gap-1 mt-1 text-[8px] text-amber-400">
                      <span>☂️ Nozik</span>
                      <span>⬆️ Yuqori</span>
                      <span>📦 50kg</span>
                    </div>
                  </div>
                </div>

                {/* 3. Business Card Mockup */}
                <div className="bg-gradient-to-br from-[#0B132B] to-[#1E293B] rounded-xl p-3.5 text-white border border-slate-700 space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <TezloadHorseIcon size={18} />
                      <span className="font-black text-[10px] italic">TEZLOAD</span>
                    </div>
                    <span className="text-[8px] text-[#FF6B00] font-mono">OFFICIAL CARD</span>
                  </div>

                  <div className="pt-1">
                    <div className="text-[10px] font-extrabold text-white">Jamshid Bahodirov</div>
                    <div className="text-[8px] text-[#FF6B00]">Founder & CEO</div>
                    <div className="text-[8px] text-slate-400 mt-1 font-mono">
                      +998 71 200 88 00 • info@tezload.uz • www.tezload.uz
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadBrandKit}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Brand Assetlarni Yuklab Olish
            </button>
          </div>

        </div>

        {/* ========================================================= */}
        {/* SECTION 4: BOTTOM VALUE PROPOSITIONS BAR */}
        {/* 5 Pillars: TEZ | ISHONCHLI | PROFESSIONAL | 24/7 | QULAY */}
        {/* ========================================================= */}
        <div className="bg-[#0B132B] rounded-2xl p-6 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            
            {/* 1. TEZ */}
            <div className="pt-4 sm:pt-0 sm:px-3 space-y-1">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#FF6B00]" />
                <h4 className="font-black text-sm uppercase tracking-wider text-[#FF6B00]">
                  TEZ
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Buyurtmangizni bir necha daqiqada yetkazamiz.
              </p>
            </div>

            {/* 2. ISHONCHLI */}
            <div className="pt-4 lg:pt-0 lg:px-4 space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#FF6B00]" />
                <h4 className="font-black text-sm uppercase tracking-wider text-[#FF6B00]">
                  ISHONCHLI
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Tajribali haydovchilar va xavfsiz xizmat.
              </p>
            </div>

            {/* 3. PROFESSIONAL */}
            <div className="pt-4 lg:pt-0 lg:px-4 space-y-1">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#FF6B00]" />
                <h4 className="font-black text-sm uppercase tracking-wider text-[#FF6B00]">
                  PROFESSIONAL
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Har bir yuk – biz uchun muhim.
              </p>
            </div>

            {/* 4. 24/7 */}
            <div className="pt-4 lg:pt-0 lg:px-4 space-y-1">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#FF6B00]" />
                <h4 className="font-black text-sm uppercase tracking-wider text-[#FF6B00]">
                  24/7
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Kunning istalgan vaqtida xizmatingizdamiz.
              </p>
            </div>

            {/* 5. QULAY */}
            <div className="pt-4 lg:pt-0 lg:px-4 space-y-1">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-[#FF6B00]" />
                <h4 className="font-black text-sm uppercase tracking-wider text-[#FF6B00]">
                  QULAY
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Oson buyurtma, qulay to‘lov.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
