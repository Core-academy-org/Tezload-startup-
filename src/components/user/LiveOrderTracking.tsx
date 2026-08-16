import React, { useState, useEffect } from 'react';
import { 
  Truck, 
  MapPin, 
  Phone, 
  Star, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  CreditCard, 
  MessageSquare, 
  Navigation,
  ArrowRight, 
  RotateCcw,
  Share2,
  X,
  Send,
  Mic,
  Volume2,
  PhoneOff,
  FileText,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTezload } from '../../context/TezloadContext';
import { Order, OrderStatus } from '../../types';
import { InteractiveMap } from '../common/InteractiveMap';

interface LiveOrderTrackingProps {
  order: Order;
  onNewOrder: () => void;
}

export const LiveOrderTracking: React.FC<LiveOrderTrackingProps> = ({ order, onNewOrder }) => {
  const { advanceOrderStatus, cancelOrder, rateOrder, appConfig, drivers } = useTezload();
  
  const [userRating, setUserRating] = useState<number>(5);
  const [userComment, setUserComment] = useState<string>('');
  const [tipAmount, setTipAmount] = useState<number>(0);
  const [rated, setRated] = useState(false);

  // Modals
  const [showCallModal, setShowCallModal] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);

  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'driver'; text: string; time: string }>>([
    { sender: 'driver', text: 'Assalomu alaykum! Buyurtmani qabul qildim, 8 daqiqada yetib boraman.', time: 'Hozir' }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('Rejalarim o‘zgardi');

  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const isCompleted = order.status === 'completed';
  const isCancelled = order.status === 'cancelled';

  // Confetti on order completion
  useEffect(() => {
    if (order.status === 'completed') {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#E88024', '#141414', '#10B981'],
        });
      } catch (e) {
        // Fallback
      }
    }
  }, [order.status]);

  // Call timer simulation
  useEffect(() => {
    let timer: any;
    if (showCallModal) {
      timer = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(timer);
  }, [showCallModal]);

  const stages: { key: OrderStatus; label: string; desc: string }[] = [
    { key: 'searching_driver', label: '1. Haydovchi qidirilmoqda', desc: '5 km radiusdagi yaqin Labo/Porter haydovchilariga yuborilmoqda' },
    { key: 'driver_assigned', label: '2. Haydovchi qabul qildi', desc: 'Haydovchi yuk olish manziliga qarab harakatlanmoqda' },
    { key: 'arrived_pickup', label: '3. Yuk olish joyiga yetib keldi', desc: 'Mashina manzilga yetdi va kutmoqda' },
    { key: 'cargo_loaded', label: '4. Yuk ortildi va mustahkamlandi', desc: 'Yukchilar yukni mashinaga to‘liq joylashdi' },
    { key: 'in_transit', label: '5. Yetkazish yo‘lida (Tranzit)', desc: 'Real vaqtda GPS orqali kuzatib boring' },
    { key: 'arrived_dropoff', label: '6. Manzilga yetib bordi', desc: 'Yukni tushirish va topshirish jarayoni' },
    { key: 'completed', label: '7. Yetkazib berildi', desc: 'Yuk qabul qilindi va to‘lov yakunlandi' },
  ];

  const currentStageIndex = stages.findIndex(s => s.key === order.status);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    const userMsg = {
      sender: 'user' as const,
      text: inputMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, userMsg]);
    setInputMessage('');

    // Simulated driver response
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'driver',
          text: 'Tushundim, xavotir olmang! Hammasini nazorat qilyapman.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1500);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleRateSubmit = () => {
    rateOrder(order.id, userRating, userComment);
    setRated(true);
  };

  return (
    <div className="space-y-4 font-sans">
      
      {/* Top Status Header */}
      <div className="bg-white border border-[#141414] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[3px_3px_0px_0px_#141414]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#141414] bg-[#EAE8E4] px-2 py-0.5 border border-[#141414]">
              Buyurtma #{order.orderNumber}
            </span>
            <span className="text-[10px] bg-[#E88024] text-black px-2 py-0.5 font-bold uppercase font-mono border border-black">
              {order.vehicleTypeName}
            </span>
          </div>
          <h3 className="text-sm font-bold text-[#141414] mt-1 font-mono uppercase">
            Holat: {order.status.replace('_', ' ')}
          </h3>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 pt-2 sm:pt-0 border-[#141414]/20 font-mono">
          <div className="text-right">
            <div className="text-sm font-bold text-[#141414]">
              {order.pricing.totalAmount.toLocaleString()} <span className="text-xs text-[#E88024]">{appConfig.currency}</span>
            </div>
            <span className="text-[10px] text-slate-600 uppercase font-bold">
              {order.paymentMethod} • {order.paymentStatus}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="p-2 bg-[#EAE8E4] hover:bg-[#141414] hover:text-white border border-[#141414] text-xs font-bold transition-colors flex items-center gap-1"
            title="Kuzatuv havolasini nusxalash"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Interactive Live Map Tracking */}
      <InteractiveMap
        drivers={drivers}
        activeOrder={order}
        heightClass="h-64 sm:h-72"
        showRadarSweep={order.status === 'searching_driver'}
      />

      {/* Driver Identity Card (if assigned) */}
      {order.driverName && !isCompleted && !isCancelled && (
        <div className="bg-white border border-[#141414] p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={order.driverAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
              alt={order.driverName}
              className="w-12 h-12 object-cover border border-[#141414]"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-xs uppercase text-[#141414]">{order.driverName}</h4>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <p className="text-[10px] text-slate-600 font-mono">{order.vehicleTypeName} • {order.driverPlate}</p>
              <div className="flex items-center gap-2 mt-0.5 text-[10px] font-mono font-bold">
                <span>⭐ {order.driverRating || 5.0}</span>
                <span className="text-slate-500">• 1,240 reys</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowChatModal(true)}
              className="p-2 bg-[#EAE8E4] hover:bg-[#141414] hover:text-white border border-[#141414] text-xs font-bold transition-colors"
              title="Haydovchiga xabar yozish"
            >
              <MessageSquare className="w-4 h-4 text-[#E88024]" />
            </button>

            <button
              type="button"
              onClick={() => setShowCallModal(true)}
              className="px-3 py-2 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white border border-black text-xs font-mono font-bold uppercase flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              QO‘NG‘IROQ
            </button>
          </div>
        </div>
      )}

      {/* Progress Stepper */}
      {!isCancelled && (
        <div className="bg-white border border-[#141414] p-4 space-y-3 font-mono">
          <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
            <span className="text-xs font-bold uppercase flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#E88024]" />
              Yetkazib Berish Bosqichlari
            </span>
            <span className="text-[10px] text-[#E88024] font-bold">
              {order.status === 'searching_driver' ? 'RADAR HARAKATDA' : `Kutilmoqda: ~${order.estimatedMinutes} daq`}
            </span>
          </div>

          <div className="space-y-2 pt-1">
            {stages.map((stage, idx) => {
              const isPast = currentStageIndex > idx;
              const isCurrent = currentStageIndex === idx;

              return (
                <div key={stage.key} className="flex items-start gap-2.5">
                  <div className="flex flex-col items-center">
                    <div className={`w-5 h-5 flex items-center justify-center text-[10px] font-bold border border-black ${
                      isPast ? 'bg-[#141414] text-white' :
                      isCurrent ? 'bg-[#E88024] text-black animate-pulse' :
                      'bg-[#EAE8E4] text-slate-500'
                    }`}>
                      {isPast ? '✓' : idx + 1}
                    </div>
                    {idx < stages.length - 1 && (
                      <div className={`w-0.5 h-4 my-0.5 ${isPast ? 'bg-[#141414]' : 'bg-[#141414]/20'}`} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-xs font-bold uppercase ${isCurrent ? 'text-[#E88024]' : isPast ? 'text-[#141414]' : 'text-slate-400'}`}>
                        {stage.label}
                      </h4>
                      {isCurrent && (
                        <span className="text-[9px] font-bold bg-[#E88024] text-black px-1.5 py-0.2 border border-black uppercase">
                          Hozirgi Bosqich
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-600 leading-tight mt-0.5">{stage.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Step Simulation Controller */}
          {!isCompleted && (
            <div className="pt-3 border-t border-[#141414] flex flex-col sm:flex-row items-center justify-between gap-2">
              <span className="text-[10px] text-slate-500">Demo simulyatsiyasi uchun:</span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => advanceOrderStatus(order.id)}
                  className="flex-1 sm:flex-none px-3 py-1.5 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white text-xs font-bold uppercase border border-black transition-colors flex items-center justify-center gap-1"
                >
                  <span>Keyingi Bosqichga O‘tish →</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCancelModal(true)}
                  className="px-2.5 py-1.5 bg-[#EAE8E4] hover:bg-rose-600 hover:text-white text-black text-xs font-bold uppercase border border-[#141414] transition-colors"
                >
                  Bekor Qilish
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* COMPLETED ORDER RATING & REVIEW CARD */}
      {isCompleted && (
        <div className="bg-white border-2 border-[#141414] p-5 space-y-4 font-mono shadow-[4px_4px_0px_0px_#141414]">
          <div className="text-center space-y-1">
            <div className="w-10 h-10 bg-emerald-100 border border-emerald-500 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-extrabold uppercase text-[#141414]">Yuk Muvaffaqiyatli Yetkazildi!</h3>
            <p className="text-xs text-slate-600">Xizmat sifatini baholang va haydovchiga choychaqa qoldiring</p>
          </div>

          {!rated ? (
            <div className="space-y-3 pt-2 border-t border-[#141414]/20">
              {/* Star selector */}
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star className={`w-6 h-6 ${star <= userRating ? 'fill-[#E88024] text-[#E88024]' : 'text-slate-300'}`} />
                  </button>
                ))}
              </div>

              {/* Tip buttons */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-700 block text-center">Choychaqa (Ixtiyoriy):</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 5000, 10000, 20000].map(tip => (
                    <button
                      key={tip}
                      type="button"
                      onClick={() => setTipAmount(tip)}
                      className={`py-1 text-[10px] font-bold border transition-colors ${
                        tipAmount === tip
                          ? 'bg-[#141414] text-white border-[#141414]'
                          : 'bg-[#EAE8E4] text-[#141414] hover:bg-white border-[#141414]'
                      }`}
                    >
                      {tip === 0 ? '0' : `+${tip.toLocaleString()}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Review input */}
              <input
                type="text"
                value={userComment}
                onChange={(e) => setUserComment(e.target.value)}
                placeholder="Haydovchi haqida fikringiz..."
                className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-2 text-xs font-bold focus:outline-none focus:bg-white"
              />

              <button
                type="button"
                onClick={handleRateSubmit}
                className="w-full py-2.5 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-bold text-xs uppercase border border-black transition-colors"
              >
                BAHONI YUBORISH
              </button>
            </div>
          ) : (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs text-center font-bold">
              ✓ Fikringiz uchun tashakkur! Reyting qabul qilindi.
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#141414]/20">
            <button
              type="button"
              onClick={() => setShowReceiptModal(true)}
              className="py-2.5 bg-[#EAE8E4] hover:bg-white text-[#141414] font-bold text-xs uppercase border border-[#141414] flex items-center justify-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Fiskal Chek
            </button>

            <button
              type="button"
              onClick={onNewOrder}
              className="py-2.5 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-bold text-xs uppercase border border-black flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Yangi Buyurtma
            </button>
          </div>
        </div>
      )}

      {/* MODAL 1: PHONE CALL SIMULATOR */}
      {showCallModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 font-mono">
          <div className="bg-[#141414] text-white border-2 border-white/30 p-6 max-w-xs w-full text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-full border-2 border-[#E88024] overflow-hidden mx-auto">
              <img
                src={order.driverAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                alt="Driver"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-bold text-sm uppercase">{order.driverName}</h3>
              <p className="text-xs text-slate-400">{order.vehicleTypeName} ({order.driverPlate})</p>
              <span className="text-[11px] text-[#E88024] font-bold block mt-1">
                {callDuration === 0 ? 'Ulanmoqda...' : `00:${callDuration < 10 ? '0' + callDuration : callDuration}`}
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

      {/* MODAL 2: IN-APP CHAT WITH DRIVER */}
      {showChatModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-mono">
          <div className="bg-white border-2 border-[#141414] max-w-md w-full shadow-2xl flex flex-col h-[480px]">
            {/* Chat header */}
            <div className="bg-[#141414] text-white p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 border border-white/30 bg-[#E88024] text-black font-bold flex items-center justify-center text-xs">
                  {order.driverName?.slice(0, 1) || 'H'}
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase">{order.driverName}</h4>
                  <span className="text-[9px] text-emerald-400 block">Liniyada (On-trip)</span>
                </div>
              </div>
              <button onClick={() => setShowChatModal(false)} className="text-white hover:text-[#E88024] font-bold">✕</button>
            </div>

            {/* Chat message body */}
            <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-[#F5F4F0] text-xs">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-2.5 max-w-[80%] border ${
                    msg.sender === 'user' 
                      ? 'bg-[#141414] text-white border-black' 
                      : 'bg-white text-[#141414] border-[#141414]'
                  }`}>
                    <p>{msg.text}</p>
                    <span className="text-[8px] opacity-60 block text-right mt-1">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick chips */}
            <div className="p-2 bg-[#EAE8E4] border-t border-[#141414] flex gap-1 overflow-x-auto">
              {['Men eshik tagidaman', 'Yuk tayyor', 'Kechikyapsizmi?'].map((txt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setInputMessage(txt)}
                  className="px-2 py-0.5 bg-white border border-[#141414] text-[9px] font-bold shrink-0 hover:bg-black hover:text-white"
                >
                  {txt}
                </button>
              ))}
            </div>

            {/* Chat input */}
            <div className="p-2 bg-white border-t border-[#141414] flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Xabar yozing..."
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

      {/* MODAL 3: CANCEL ORDER */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-mono">
          <div className="bg-white border-2 border-[#141414] p-5 max-w-sm w-full space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <h3 className="font-bold text-xs uppercase text-rose-600">Buyurtmani Bekor Qilish</h3>
              <button onClick={() => setShowCancelModal(false)} className="font-bold text-xs">✕</button>
            </div>

            <p className="text-xs text-slate-700">Bekor qilish sababini ko‘rsating:</p>
            <div className="space-y-1.5">
              {[
                'Rejalarim o‘zgardi',
                'Boshqa transport topdim',
                'Manzilni noto‘g‘ri kiritganman',
                'Kutish vaqti juda uzoq'
              ].map((rs, idx) => (
                <label key={idx} className="flex items-center gap-2 text-xs p-1.5 bg-[#EAE8E4] border border-[#141414] cursor-pointer">
                  <input
                    type="radio"
                    name="cancel_reason"
                    checked={cancelReason === rs}
                    onChange={() => setCancelReason(rs)}
                    className="accent-black"
                  />
                  <span>{rs}</span>
                </label>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  cancelOrder(order.id, cancelReason);
                  setShowCancelModal(false);
                }}
                className="flex-1 py-2 bg-rose-600 text-white font-bold text-xs uppercase border border-black hover:bg-rose-700"
              >
                BEKOR QILISH
              </button>
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="px-3 py-2 bg-[#EAE8E4] font-bold text-xs uppercase border border-[#141414]"
              >
                Ortga
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: FISCAL RECEIPT */}
      {showReceiptModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-mono">
          <div className="bg-white border-2 border-[#141414] p-5 max-w-md w-full space-y-3 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <div>
                <h3 className="font-bold text-xs uppercase">Elektron Fiskal Chek #{order.orderNumber}</h3>
                <p className="text-[10px] text-slate-600">Soliq QR & Soliq.uz integratsiyasi</p>
              </div>
              <button onClick={() => setShowReceiptModal(false)} className="font-bold text-xs px-2 py-1 bg-[#EAE8E4] border border-[#141414]">✕</button>
            </div>

            <div className="p-3 bg-[#EAE8E4] border border-[#141414] space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="opacity-70">Sana & Vaqt:</span>
                <span>{new Date(order.createdAt).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Tashuvchi:</span>
                <span className="font-bold">{order.driverName || 'Tezload Carrier'} ({order.driverPlate || '01 777 AAA'})</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Masofa:</span>
                <span>{order.distanceKm} km</span>
              </div>
              <div className="flex justify-between font-bold text-black pt-1 border-t border-black/10">
                <span>Jami Summa:</span>
                <span className="text-[#E88024]">{order.pricing.totalAmount.toLocaleString()} {appConfig.currency}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                alert('Fiskal chek yuklab olindi!');
                setShowReceiptModal(false);
              }}
              className="w-full py-2 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-bold text-xs uppercase border border-black"
            >
              PDF Yuklab Olish
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
