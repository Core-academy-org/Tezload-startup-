import React, { useState } from 'react';
import { 
  Truck, 
  Radio, 
  Wallet, 
  FileText, 
  Power, 
  ShieldCheck, 
  Star, 
  Phone, 
  CheckCircle2,
  Users,
  Navigation,
  Volume2,
  VolumeX,
  Upload,
  Eye,
  Check,
  X,
  AlertCircle
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { IncomingOrderModal } from './IncomingOrderModal';
import { ActiveTripHUD } from './ActiveTripHUD';
import { DriverWallet } from './DriverWallet';
import { InteractiveMap } from '../common/InteractiveMap';

export const DriverApp: React.FC = () => {
  const { 
    driverTab, 
    setDriverTab, 
    drivers, 
    currentDriver, 
    setCurrentDriverId, 
    toggleDriverOnline, 
    activeDriverOrder, 
    incomingOrderAlert, 
    acceptOrder, 
    rejectIncomingOrder, 
    appConfig 
  } = useTezload();

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedDocModal, setSelectedDocModal] = useState<{ title: string; image: string } | null>(null);
  const [showUploadSuccess, setShowUploadSuccess] = useState(false);

  const handleUploadSimulate = () => {
    setShowUploadSuccess(true);
    setTimeout(() => setShowUploadSuccess(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#141414] font-sans pb-12">
      
      {/* Driver Mobile Simulator Frame */}
      <div className="max-w-2xl mx-auto w-full p-3 sm:p-5 space-y-4 font-mono">
        
        {/* Top Shift Status & Driver Switcher Bar */}
        <div className="bg-white border-2 border-[#141414] p-4 shadow-[4px_4px_0px_0px_#141414] space-y-3">
          
          {/* Driver identity & Quick Switcher */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={currentDriver.avatar}
                alt={currentDriver.fullName}
                className="w-12 h-12 object-cover border border-[#141414]"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="font-bold text-xs uppercase">{currentDriver.fullName}</h2>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <p className="text-[10px] text-slate-600 font-mono">{currentDriver.vehicleType}</p>
                <div className="flex items-center gap-2 mt-0.5 text-[10px] font-mono font-bold">
                  <span className="bg-[#EAE8E4] px-1.5 py-0.2 border border-[#141414]">
                    {currentDriver.plateNumber}
                  </span>
                  <span className="text-[#E88024]">⭐ {currentDriver.rating}</span>
                </div>
              </div>
            </div>

            {/* Shift Online Toggle */}
            <button
              type="button"
              id="driver-toggle-online"
              onClick={() => toggleDriverOnline(currentDriver.id)}
              className={`px-4 py-2.5 border border-black flex items-center gap-2 font-bold text-xs uppercase transition-all shadow-[2px_2px_0px_0px_#141414] ${
                currentDriver.isOnline
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-black'
                  : 'bg-[#EAE8E4] hover:bg-white text-slate-600'
              }`}
            >
              <Power className="w-4 h-4" />
              <span>{currentDriver.isOnline ? 'LINIYADA (ON)' : 'DAM OLISHDA'}</span>
            </button>
          </div>

          {/* Test Driver Persona Switcher */}
          <div className="pt-2 border-t border-[#141414]/20 flex items-center justify-between text-xs">
            <span className="text-slate-600 font-bold uppercase text-[10px]">Profilni almashtirish:</span>
            <select
              value={currentDriver.id}
              onChange={(e) => setCurrentDriverId(e.target.value)}
              className="bg-[#EAE8E4] border border-[#141414] px-2.5 py-1 text-xs font-bold focus:outline-none"
            >
              {drivers.map(d => (
                <option key={d.id} value={d.id}>
                  {d.fullName} ({d.vehicleType} - {d.plateNumber})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tab Navigation Chips */}
        <div className="flex items-center gap-1 bg-[#EAE8E4] border border-[#141414] p-1 text-xs font-bold uppercase">
          <button
            type="button"
            id="driver-tab-radar"
            onClick={() => setDriverTab('radar')}
            className={`flex-1 py-2 border transition-all ${
              driverTab === 'radar'
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-transparent text-[#141414] border-transparent hover:bg-white'
            }`}
          >
            📡 Radar
          </button>

          <button
            type="button"
            id="driver-tab-active"
            onClick={() => setDriverTab('active')}
            className={`flex-1 py-2 border transition-all relative ${
              driverTab === 'active'
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-transparent text-[#141414] border-transparent hover:bg-white'
            }`}
          >
            🚚 Faol Reys
            {activeDriverOrder && (
              <span className="ml-1.5 px-1 py-0.2 bg-[#E88024] text-black text-[9px] font-bold">
                1
              </span>
            )}
          </button>

          <button
            type="button"
            id="driver-tab-wallet"
            onClick={() => setDriverTab('wallet')}
            className={`flex-1 py-2 border transition-all ${
              driverTab === 'wallet'
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-transparent text-[#141414] border-transparent hover:bg-white'
            }`}
          >
            💰 Hamyon
          </button>

          <button
            type="button"
            id="driver-tab-documents"
            onClick={() => setDriverTab('documents')}
            className={`flex-1 py-2 border transition-all ${
              driverTab === 'documents'
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-transparent text-[#141414] border-transparent hover:bg-white'
            }`}
          >
            📄 Hujjatlar
          </button>
        </div>

        {/* TAB 1: RADAR */}
        {driverTab === 'radar' && (
          <div className="space-y-4">
            {/* Radar Header with Sound toggle */}
            <div className="bg-white border border-[#141414] p-3.5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-xs uppercase flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-[#E88024] animate-pulse" />
                  Avtomatik Buyurtma Radari
                </h3>
                <p className="text-[10px] text-slate-600">
                  {currentDriver.isOnline ? 'Yaqin atrofdagi yuk buyurtmalari avtomatik tushadi' : 'Liniyaga chiqing (Online bo‘ling)'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 border border-[#141414] transition-colors ${
                  soundEnabled ? 'bg-[#141414] text-[#E88024]' : 'bg-[#EAE8E4] text-slate-400'
                }`}
                title={soundEnabled ? 'Ovoz yoqilgan' : 'Ovoz o‘chirilgan'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>

            {/* Radar Live Map Sweep */}
            <InteractiveMap
              drivers={drivers}
              heightClass="h-64 sm:h-80"
              showRadarSweep={currentDriver.isOnline}
            />

            {/* Online/Offline Status Banner */}
            {!currentDriver.isOnline ? (
              <div className="bg-[#EAE8E4] border border-[#141414] p-5 text-center space-y-2">
                <AlertCircle className="w-8 h-8 text-[#E88024] mx-auto" />
                <h4 className="font-bold text-xs uppercase">Siz hozirda dam olishdasiz (Offline)</h4>
                <p className="text-xs text-slate-600">
                  Yangi yuk tashish buyurtmalarini qabul qilish uchun yuqoridagi "Liniyada (ON)" tugmasini bosing.
                </p>
                <button
                  type="button"
                  onClick={() => toggleDriverOnline(currentDriver.id)}
                  className="px-4 py-2 bg-[#141414] text-white hover:bg-[#E88024] hover:text-black font-bold text-xs uppercase border border-black"
                >
                  Liniyaga Chiqish →
                </button>
              </div>
            ) : (
              <div className="bg-white border border-[#141414] p-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500 animate-ping" />
                  <span className="font-bold">Liniyada faol kutmoqdasiz...</span>
                </div>
                <span className="text-[10px] text-slate-500">Radius: 5 km</span>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ACTIVE JOB */}
        {driverTab === 'active' && (
          <div>
            {activeDriverOrder ? (
              <ActiveTripHUD order={activeDriverOrder} />
            ) : (
              <div className="bg-white border border-[#141414] p-8 text-center space-y-3">
                <Truck className="w-10 h-10 text-[#E88024] mx-auto" />
                <h3 className="font-bold text-sm uppercase">Hozirda faol reys yo‘q</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Radar orqali yangi yuk buyurtmasi tushishi bilan bu yerda to‘liq marshrut va mijoz ma'lumotlari chiqadi.
                </p>
                <button
                  type="button"
                  onClick={() => setDriverTab('radar')}
                  className="px-4 py-2 bg-[#141414] text-white hover:bg-[#E88024] hover:text-black font-bold text-xs uppercase border border-black"
                >
                  Radarga Qaytish →
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: WALLET */}
        {driverTab === 'wallet' && (
          <DriverWallet driver={currentDriver} />
        )}

        {/* TAB 4: DOCUMENTS & KYC */}
        {driverTab === 'documents' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#141414] p-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-xs uppercase">Haydovchi Hujjatlari & KYC</h3>
                <p className="text-[10px] text-slate-600">Tekshirilgan va tasdiqlangan hujjatlar holati</p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300">
                VERIFIED_KYC
              </span>
            </div>

            {showUploadSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-400 text-emerald-900 text-xs font-bold text-center">
                ✓ Hujjat tekshirish uchun yuborildi! 15 daqiqada tasdiqlanadi.
              </div>
            )}

            <div className="space-y-2">
              {[
                { 
                  title: 'Haydovchilik Guvohnomasi (Prava)', 
                  status: 'Tasdiqlangan', 
                  date: 'Amal qiladi: 2030-yilgacha',
                  img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&auto=format&fit=crop&q=80'
                },
                { 
                  title: 'Tex-Pasport (Avtomobil Guvohnomasi)', 
                  status: 'Tasdiqlangan', 
                  date: 'Chevrolet Labo (01 777 AAA)',
                  img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&auto=format&fit=crop&q=80'
                },
                { 
                  title: 'Majburiy Sug‘urta Polisi (OSAGO)', 
                  status: 'Tasdiqlangan', 
                  date: 'Kafolat summasi: 50,000,000 UZS',
                  img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&auto=format&fit=crop&q=80'
                },
              ].map((doc, idx) => (
                <div key={idx} className="bg-white border border-[#141414] p-3.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold uppercase text-[11px]">{doc.title}</div>
                    <div className="text-[10px] text-slate-600">{doc.date}</div>
                    <span className="text-[9px] text-emerald-700 font-bold">✓ {doc.status}</span>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedDocModal({ title: doc.title, image: doc.img })}
                      className="p-2 bg-[#EAE8E4] hover:bg-black hover:text-white border border-[#141414] text-[10px] font-bold"
                      title="Ko‘rish"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleUploadSimulate}
                      className="px-2.5 py-1 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white border border-black text-[10px] font-bold uppercase"
                    >
                      Yangilash
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Document Upload Box */}
            <div className="bg-[#EAE8E4] border-2 border-dashed border-[#141414] p-6 text-center space-y-2">
              <Upload className="w-8 h-8 text-[#141414] mx-auto" />
              <h4 className="font-bold text-xs uppercase">Yangi Hujjat Qo‘shish</h4>
              <p className="text-[10px] text-slate-600 max-w-xs mx-auto">
                Litsenziya yoki yuk mashinasi qayta ro‘yxatga olish varaqasini yuklang (JPG, PNG yoki PDF).
              </p>
              <button
                type="button"
                onClick={handleUploadSimulate}
                className="px-4 py-2 bg-[#141414] text-white hover:bg-[#E88024] hover:text-black font-bold text-xs uppercase border border-black"
              >
                Faylni Tanlash
              </button>
            </div>
          </div>
        )}

      </div>

      {/* DOCUMENT PREVIEW MODAL */}
      {selectedDocModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 font-mono">
          <div className="bg-white border-2 border-[#141414] p-5 max-w-md w-full space-y-3 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <h3 className="font-bold text-xs uppercase">{selectedDocModal.title}</h3>
              <button onClick={() => setSelectedDocModal(null)} className="font-bold text-xs">✕</button>
            </div>
            <img src={selectedDocModal.image} alt="Document" className="w-full h-48 object-cover border border-[#141414]" />
            <div className="text-[10px] text-slate-600">
              Ushbu hujjat O‘zbekiston Respublikasi IIV YHXX bazasi bilan avtomatlashtirilgan tarzda tekshirilgan.
            </div>
            <button
              type="button"
              onClick={() => setSelectedDocModal(null)}
              className="w-full py-2 bg-[#141414] text-white font-bold text-xs uppercase border border-black"
            >
              Yopish
            </button>
          </div>
        </div>
      )}

      {/* INCOMING ORDER RADAR POPUP */}
      {incomingOrderAlert && (
        <IncomingOrderModal
          order={incomingOrderAlert}
          onAccept={() => acceptOrder(incomingOrderAlert.id, currentDriver.id)}
          onReject={rejectIncomingOrder}
        />
      )}

    </div>
  );
};
