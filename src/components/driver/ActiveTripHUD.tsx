import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Navigation, 
  CheckCircle2, 
  Package, 
  Users, 
  Clock, 
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Send,
  Mic,
  Volume2,
  PhoneOff,
  Compass
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { Order, OrderStatus } from '../../types';
import { InteractiveMap } from '../common/InteractiveMap';

interface ActiveTripHUDProps {
  order: Order;
}

export const ActiveTripHUD: React.FC<ActiveTripHUDProps> = ({ order }) => {
  const { advanceOrderStatus, appConfig } = useTezload();

  // Modals & simulation states
  const [showCallModal, setShowCallModal] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);

  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'driver'; text: string; time: string }>>([
    { sender: 'user', text: 'Assalomu alaykum! Biz yukni eshik oldiga tayyorlab qo‘ydik.', time: '12:04' },
    { sender: 'driver', text: 'Va alaykum assalom! 5 daqiqada darvoza oldida bo‘laman.', time: '12:05' },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const [isNavigating, setIsNavigating] = useState(false);

  // Call timer simulation
  React.useEffect(() => {
    let timer: any;
    if (showCallModal) {
      timer = setInterval(() => setCallDuration(prev => prev + 1), 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(timer);
  }, [showCallModal]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    setChatMessages(prev => [
      ...prev,
      {
        sender: 'driver',
        text: inputMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setInputMessage('');
  };

  const getActionDetails = () => {
    switch (order.status) {
      case 'driver_assigned':
        return {
          title: 'Yuk olish nuqtasiga harakatlaning',
          targetAddress: order.pickup.address,
          landmark: order.pickup.landmark,
          buttonText: '1. Olish joyiga yetib keldim',
          nextStatus: 'arrived_pickup' as OrderStatus,
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
        };
      case 'arrived_pickup':
        return {
          title: 'Mijoz bilan yukni tekshiring va yuklang',
          targetAddress: order.pickup.address,
          landmark: `${order.loadersCount} ta yukchi bilan ortilmoqda`,
          buttonText: '2. Yuk ortildi va mustahkamlandi',
          nextStatus: 'cargo_loaded' as OrderStatus,
          badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
        };
      case 'cargo_loaded':
        return {
          title: 'Yuk yuklandi, yetkazish manziliga yo‘l oling',
          targetAddress: order.dropoff.address,
          landmark: `Masofa: ${order.distanceKm} km`,
          buttonText: '3. Yo‘lga chiqish (Tranzitni boshlash)',
          nextStatus: 'in_transit' as OrderStatus,
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
        };
      case 'in_transit':
        return {
          title: 'Yetkazish manziliga qarab harakatlanyapsiz',
          targetAddress: order.dropoff.address,
          landmark: order.dropoff.landmark,
          buttonText: '4. Yetkazish manziliga yetib bordim',
          nextStatus: 'arrived_dropoff' as OrderStatus,
          badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        };
      case 'arrived_dropoff':
        return {
          title: 'Yukni tushirish va to‘lovni qabul qilish',
          targetAddress: order.dropoff.address,
          landmark: `To‘lov: ${order.pricing.totalAmount.toLocaleString()} ${appConfig.currency} (${order.paymentMethod.toUpperCase()})`,
          buttonText: '5. Yuk topshirildi & Reys yakunlandi',
          nextStatus: 'completed' as OrderStatus,
          badgeColor: 'bg-emerald-200 text-emerald-950 border-emerald-500',
        };
      default:
        return {
          title: 'Buyurtma faol holatda',
          targetAddress: order.dropoff.address,
          landmark: '',
          buttonText: 'Holatni yangilash',
          nextStatus: 'completed' as OrderStatus,
          badgeColor: 'bg-slate-100 text-slate-900 border-slate-300',
        };
    }
  };

  const currentAction = getActionDetails();
  const driverEarnings = order.pricing?.driverEarnings || Math.round(order.pricing.totalAmount * 0.88);

  return (
    <div className="space-y-4 font-mono">
      
      {/* Top Trip Summary Bar */}
      <div className="bg-white border border-[#141414] p-4 flex items-center justify-between shadow-[3px_3px_0px_0px_#141414]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold bg-[#EAE8E4] px-2 py-0.5 border border-[#141414]">
              Reys #{order.orderNumber}
            </span>
            <span className="text-[10px] bg-[#E88024] text-black px-2 py-0.5 font-bold uppercase border border-black">
              {order.vehicleTypeName}
            </span>
          </div>
          <h3 className="text-xs font-bold uppercase mt-1">
            Mijoz: {order.userName || 'Mijoz'} ({order.userPhone || '+998 90 777 01 02'})
          </h3>
        </div>

        <div className="text-right">
          <div className="text-base font-extrabold text-[#E88024]">
            +{driverEarnings.toLocaleString()} <span className="text-xs text-black">{appConfig.currency}</span>
          </div>
          <span className="text-[9px] text-slate-500 uppercase font-bold">
            12% komissiya yechildi
          </span>
        </div>
      </div>

      {/* Interactive Map HUD */}
      <div className="relative">
        <InteractiveMap
          activeOrder={order}
          heightClass="h-64 sm:h-80"
        />

        {/* Turn-by-turn Navigation Simulation Overlay if active */}
        {isNavigating && (
          <div className="absolute top-3 left-3 right-3 bg-[#141414] text-white p-3 border-2 border-white shadow-2xl flex items-center justify-between z-10 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-[#E88024] text-black font-bold">
                <Compass className="w-5 h-5 animate-spin" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">250 metrdan so‘ng o‘ngga buriling:</span>
                <span className="font-bold">{currentAction.targetAddress}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsNavigating(false)}
              className="px-2 py-1 bg-white/20 hover:bg-white hover:text-black text-[10px] uppercase font-bold"
            >
              Yopish
            </button>
          </div>
        )}
      </div>

      {/* Target Action Card */}
      <div className="bg-white border-2 border-[#141414] p-4 space-y-3 shadow-[4px_4px_0px_0px_#141414]">
        <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
          <span className="text-xs font-bold uppercase text-[#E88024] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            Hozirgi Vazifa
          </span>
          <button
            type="button"
            onClick={() => setIsNavigating(!isNavigating)}
            className="px-2 py-1 bg-[#EAE8E4] hover:bg-[#141414] hover:text-white text-[10px] font-bold uppercase border border-[#141414] flex items-center gap-1 transition-colors"
          >
            <Navigation className="w-3 h-3 text-[#E88024]" />
            {isNavigating ? 'Navigatsiyani to‘xtatish' : 'Navigatsiyani yoqish'}
          </button>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase">{currentAction.title}</h4>
          <p className="text-xs text-slate-700 mt-0.5 truncate font-bold">
            📍 {currentAction.targetAddress}
          </p>
          {currentAction.landmark && (
            <p className="text-[10px] text-slate-500">{currentAction.landmark}</p>
          )}
        </div>

        {/* Cargo & Client Info */}
        <div className="p-2.5 bg-[#EAE8E4] border border-[#141414] space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-600">Yuk tavsifi:</span>
            <span className="font-bold truncate max-w-[200px]">{order.cargo.description} ({order.cargo.weightKg} kg)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Yukchilar:</span>
            <span className="font-bold">{order.loadersCount} ta mover</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">To‘lov turi:</span>
            <span className="font-bold uppercase text-[#E88024]">{order.paymentMethod} • {order.paymentStatus}</span>
          </div>
        </div>

        {/* Client Communication buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setShowChatModal(true)}
            className="py-2 bg-[#EAE8E4] hover:bg-white text-[#141414] font-bold text-xs uppercase border border-[#141414] flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#E88024]" />
            Mijozga Xabar
          </button>

          <button
            type="button"
            onClick={() => setShowCallModal(true)}
            className="py-2 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-bold text-xs uppercase border border-black flex items-center justify-center gap-1.5 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            Qo‘ng‘iroq
          </button>
        </div>

        {/* MAIN STEP COMPLETION BUTTON */}
        <button
          type="button"
          onClick={() => advanceOrderStatus(order.id, currentAction.nextStatus)}
          className="w-full py-3.5 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-extrabold text-xs uppercase border border-black shadow-[3px_3px_0px_0px_#141414] flex items-center justify-center gap-2 transition-all active:translate-x-0.5 active:translate-y-0.5"
        >
          <CheckCircle2 className="w-4 h-4 stroke-[3]" />
          {currentAction.buttonText}
        </button>
      </div>

      {/* MODAL 1: DRIVER PHONE CALL SIMULATOR */}
      {showCallModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#141414] text-white border-2 border-white/30 p-6 max-w-xs w-full text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-full border-2 border-[#E88024] bg-[#EAE8E4] text-[#141414] font-bold text-xl flex items-center justify-center mx-auto">
              {order.userName?.slice(0, 2) || 'MI'}
            </div>
            <div>
              <h3 className="font-bold text-sm uppercase">{order.userName || 'Mijoz'}</h3>
              <p className="text-xs text-slate-400">{order.userPhone || '+998 90 777 01 02'}</p>
              <span className="text-[11px] text-[#E88024] font-bold block mt-1">
                {callDuration === 0 ? 'Mijozga ulanmoqda...' : `00:${callDuration < 10 ? '0' + callDuration : callDuration}`}
              </span>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                className={`p-3 rounded-full border ${isMuted ? 'bg-rose-600 text-white' : 'bg-white/10 text-white'}`}
              >
                <Mic className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setIsSpeaker(!isSpeaker)}
                className={`p-3 rounded-full border ${isSpeaker ? 'bg-emerald-600 text-white' : 'bg-white/10 text-white'}`}
              >
                <Volume2 className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setShowCallModal(false)}
                className="p-3 rounded-full bg-rose-600 text-white hover:bg-rose-700"
              >
                <PhoneOff className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: DRIVER CHAT MODAL */}
      {showChatModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#141414] max-w-md w-full shadow-2xl flex flex-col h-[460px]">
            <div className="bg-[#141414] text-white p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#E88024] text-black font-bold flex items-center justify-center text-xs">
                  {order.userName?.slice(0, 1) || 'M'}
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase">{order.userName || 'Mijoz'}</h4>
                  <span className="text-[9px] text-emerald-400 block">Buyurtmachi</span>
                </div>
              </div>
              <button onClick={() => setShowChatModal(false)} className="text-white hover:text-[#E88024] font-bold">✕</button>
            </div>

            <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-[#F5F4F0] text-xs">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'driver' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-2.5 max-w-[80%] border ${
                    msg.sender === 'driver'
                      ? 'bg-[#141414] text-white border-black'
                      : 'bg-white text-[#141414] border-[#141414]'
                  }`}>
                    <p>{msg.text}</p>
                    <span className="text-[8px] opacity-60 block text-right mt-1">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-2 bg-white border-t border-[#141414] flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Mijozga javob yozing..."
                className="flex-1 bg-[#EAE8E4] border border-[#141414] px-2.5 py-1.5 text-xs font-bold focus:outline-none focus:bg-white"
              />
              <button
                type="button"
                onClick={handleSendMessage}
                className="px-3 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white text-xs font-bold border border-black"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
