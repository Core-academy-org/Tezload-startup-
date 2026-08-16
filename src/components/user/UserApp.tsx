import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Package, 
  Users, 
  CreditCard, 
  Clock, 
  Phone, 
  History, 
  User as UserIcon, 
  Info, 
  ArrowRight, 
  ArrowUpDown,
  Camera, 
  X, 
  Plus, 
  Minus, 
  Check, 
  Bookmark, 
  Settings, 
  Headphones, 
  Send,
  Building,
  Layers,
  FileText,
  RotateCcw,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { VehicleSelector } from './VehicleSelector';
import { LiveOrderTracking } from './LiveOrderTracking';
import { sampleLandmarks } from '../../data/mockData';
import { LocationPoint, OrderItem, Order } from '../../types';
import { InteractiveMap } from '../common/InteractiveMap';
import { TezloadHorseIcon } from '../common/TezloadLogo';
import { StaticRouteMap } from '../common/StaticRouteMap';

export const UserApp: React.FC = () => {
  const { 
    userTab, 
    setUserTab, 
    appConfig, 
    activeUserOrder, 
    orders, 
    createOrder, 
    calculateEstimate 
  } = useTezload();

  // Booking Form State
  const [pickup, setPickup] = useState<LocationPoint>({
    address: 'Chorsu bozori, 2-darvoza (Ulgurji qator)',
    landmark: '4-savdo paviloni ro‘parasi',
    lat: 41.3268,
    lng: 69.2345,
    contactName: 'Jamshid Bahodirov',
    contactPhone: '+998 90 777 01 02',
  });

  const [dropoff, setDropoff] = useState<LocationPoint>({
    address: 'Tashkent City bulvari, 4-blok, 88-xonadon',
    landmark: 'Hilton mehmonxonasi yonidan kirish',
    lat: 41.3155,
    lng: 69.2512,
    contactName: 'Nodira B.',
    contactPhone: '+998 90 777 01 03',
  });

  const [vehicleId, setVehicleId] = useState<string>('labo');
  
  const [cargoCategory, setCargoCategory] = useState<'furniture' | 'appliances' | 'construction' | 'boxes' | 'commercial' | 'fragile'>('furniture');
  const [cargoDescription, setCargoDescription] = useState('Yog‘ochli kofe stoli va 4 ta baxmal stul');
  const [cargoWeight, setCargoWeight] = useState<number>(150);
  const [cargoPhotoUrl, setCargoPhotoUrl] = useState<string | null>('https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=300&auto=format&fit=crop&q=80');

  const [loadersCount, setLoadersCount] = useState<number>(2);
  const [floorPickup, setFloorPickup] = useState<number>(1);
  const [floorDropoff, setFloorDropoff] = useState<number>(3);
  const [hasElevatorPickup, setHasElevatorPickup] = useState<boolean>(false);
  const [hasElevatorDropoff, setHasElevatorDropoff] = useState<boolean>(false);
  const [clientNote, setClientNote] = useState<string>('Ehtiyotkorlik bilan olib chiqilsin, qadoqlangan.');

  const [paymentMethod, setPaymentMethod] = useState<'click' | 'payme' | 'cash' | 'corporate'>('click');

  const [mapPickerTarget, setMapPickerTarget] = useState<'pickup' | 'dropoff' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Profile & Saved Data State
  const [selectedLanguage, setSelectedLanguage] = useState<'uz' | 'ru' | 'en'>('uz');
  const [savedAddresses, setSavedAddresses] = useState([
    { id: 'addr-1', title: 'Uy (Chilonzor)', address: 'Chilonzor 9-mavze, 24-uy', landmark: 'Rayhon milliy taomlari yonida', lat: 41.2721, lng: 69.2045 },
    { id: 'addr-2', title: 'Ofis (Tashkent City)', address: 'Tashkent City Blvd, 4-blok', landmark: 'Hilton yonidagi kirish', lat: 41.3155, lng: 69.2512 },
    { id: 'addr-3', title: 'Ombor (O‘rikzor)', address: 'O‘rikzor bozori, Qurilish mollari 8-qator', landmark: 'Katta rampa 12', lat: 41.2798, lng: 69.1764 },
  ]);
  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [newAddressTitle, setNewAddressTitle] = useState('');
  const [newAddressText, setNewAddressText] = useState('');

  const [savedCards, setSavedCards] = useState([
    { id: 'card-1', type: 'UZCARD', number: '8600 •••• •••• 4590', exp: '08/28', isDefault: true },
    { id: 'card-2', type: 'HUMO', number: '9860 •••• •••• 1204', exp: '11/27', isDefault: false },
  ]);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardExp, setNewCardExp] = useState('');

  const [telegramAlerts, setTelegramAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);

  // Selected historic order for receipt view
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);

  // Distance estimation based on coordinate geometry
  const distanceKm = Number((
    Math.sqrt(Math.pow((pickup.lat - dropoff.lat) * 111, 2) + Math.pow((pickup.lng - dropoff.lng) * 85, 2))
  ).toFixed(1)) || 6.5;

  const estimatedMinutes = Math.max(10, Math.round(distanceKm * 2.6));

  const effectiveFloorPickup = hasElevatorPickup ? 1 : floorPickup;
  const effectiveFloorDropoff = hasElevatorDropoff ? 1 : floorDropoff;

  const pricing = calculateEstimate(
    vehicleId,
    distanceKm,
    loadersCount,
    effectiveFloorPickup,
    effectiveFloorDropoff
  );

  // Swap pickup and dropoff
  const handleSwapAddresses = () => {
    const temp = { ...pickup };
    setPickup({ ...dropoff });
    setDropoff(temp);
  };

  // Cargo category presets
  const handleCategorySelect = (cat: typeof cargoCategory) => {
    setCargoCategory(cat);
    if (cat === 'furniture') {
      setCargoDescription('Yog‘ochli kofe stoli va 4 ta baxmal stul');
      setCargoWeight(150);
      setCargoPhotoUrl('https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=300&auto=format&fit=crop&q=80');
    } else if (cat === 'appliances') {
      setCargoDescription('2 kamerali muzlatgich va kir yuvish mashinasi');
      setCargoWeight(120);
      setCargoPhotoUrl('https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=300&auto=format&fit=crop&q=80');
    } else if (cat === 'construction') {
      setCargoDescription('15 qop Rotband gips va 20 ta profillar');
      setCargoWeight(450);
      setCargoPhotoUrl('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300&auto=format&fit=crop&q=80');
    } else if (cat === 'boxes') {
      setCargoDescription('8 ta karton quti kiyimlar va idish-tovoqlar');
      setCargoWeight(80);
      setCargoPhotoUrl('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300&auto=format&fit=crop&q=80');
    } else if (cat === 'commercial') {
      setCargoDescription('Do‘kon mahsulotlari, 4 ta poddon tovar');
      setCargoWeight(900);
      setCargoPhotoUrl('https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=300&auto=format&fit=crop&q=80');
    } else if (cat === 'fragile') {
      setCargoDescription('Qandil (Lyustra) va vitrina oynalari');
      setCargoWeight(40);
      setCargoPhotoUrl('https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&auto=format&fit=crop&q=80');
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const cargoItem: OrderItem = {
        id: 'crg-' + Date.now(),
        category: cargoCategory,
        description: cargoDescription,
        weightKg: cargoWeight,
        volumeM3: Math.max(0.5, Number((cargoWeight / 200).toFixed(1))),
        needsPacking: true,
      };

      await createOrder({
        vehicleTypeId: vehicleId,
        pickup,
        dropoff,
        cargo: cargoItem,
        loadersCount,
        floorPickup: effectiveFloorPickup,
        floorDropoff: effectiveFloorDropoff,
        distanceKm,
        estimatedMinutes,
        paymentMethod,
        userName: pickup.contactName || 'Foydalanuvchi',
        userPhone: pickup.contactPhone || '+998 90 000 00 00',
      });
      setUserTab('active');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRepeatOrder = (oldOrder: Order) => {
    setPickup(oldOrder.pickup);
    setDropoff(oldOrder.dropoff);
    setVehicleId(oldOrder.vehicleTypeId);
    setLoadersCount(oldOrder.loadersCount);
    setFloorPickup(oldOrder.floorPickup);
    setFloorDropoff(oldOrder.floorDropoff);
    setCargoDescription(oldOrder.cargo.description);
    setCargoWeight(oldOrder.cargo.weightKg);
    setCargoCategory(oldOrder.cargo.category);
    setUserTab('book');
  };

  const handleAddAddress = () => {
    if (!newAddressTitle || !newAddressText) return;
    setSavedAddresses(prev => [
      ...prev,
      {
        id: 'addr-' + Date.now(),
        title: newAddressTitle,
        address: newAddressText,
        landmark: 'Markaz',
        lat: 41.3111,
        lng: 69.2797
      }
    ]);
    setNewAddressTitle('');
    setNewAddressText('');
    setShowAddAddressModal(false);
  };

  const handleAddCard = () => {
    if (!newCardNumber || !newCardExp) return;
    const isHumo = newCardNumber.startsWith('9860');
    setSavedCards(prev => [
      ...prev,
      {
        id: 'card-' + Date.now(),
        type: isHumo ? 'HUMO' : 'UZCARD',
        number: newCardNumber.slice(0, 4) + ' •••• •••• ' + newCardNumber.slice(-4),
        exp: newCardExp,
        isDefault: false
      }
    ]);
    setNewCardNumber('');
    setNewCardExp('');
    setShowAddCardModal(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#141414] font-sans pb-12">
      
      {/* Mobile Simulator Container */}
      <div className="max-w-2xl mx-auto w-full p-3 sm:p-5 space-y-4">
        
        {/* Dynamic Server-Driven Branding Header */}
        <div className="bg-[#0B132B] text-white border border-slate-800 p-4 flex items-center justify-between shadow-md rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#0E1726] rounded-xl border border-slate-700 flex items-center justify-center p-1.5 shadow">
              <TezloadHorseIcon size={34} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-black uppercase tracking-tight italic">
                  TEZLOAD <span className="text-[#FF6B00] not-italic font-extrabold text-xs">-CARGO-</span>
                </h1>
                <span className="text-[9px] font-mono font-bold bg-[#FF6B00] text-black px-1.5 py-0.2 uppercase rounded">
                  TOSHKENT & REGION
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium line-clamp-1">{appConfig.slogan}</p>
            </div>
          </div>

          <div className="text-right font-mono text-[10px]">
            <div className="flex items-center gap-1 justify-end text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>RADAR FAOLLASHTIRILGAN</span>
            </div>
            <div className="text-slate-400">1,200+ haydovchilar liniyada</div>
          </div>
        </div>

        {/* Tab Navigation Chips */}
        <div className="flex items-center gap-1 bg-[#EAE8E4] border border-[#141414] p-1 font-mono text-xs uppercase font-bold">
          <button
            type="button"
            id="user-tab-book"
            onClick={() => setUserTab('book')}
            className={`flex-1 py-2 border transition-all ${
              userTab === 'book'
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-transparent text-[#141414] border-transparent hover:bg-white'
            }`}
          >
            📦 Buyurtma
          </button>

          <button
            type="button"
            id="user-tab-active"
            onClick={() => setUserTab('active')}
            className={`flex-1 py-2 border transition-all relative ${
              userTab === 'active'
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-transparent text-[#141414] border-transparent hover:bg-white'
            }`}
          >
            🛰️ Faol Buyurtma
            {activeUserOrder && (
              <span className="ml-1.5 px-1 py-0.2 bg-[#E88024] text-black text-[9px] font-bold">
                JARAYONDA
              </span>
            )}
          </button>

          <button
            type="button"
            id="user-tab-history"
            onClick={() => setUserTab('history')}
            className={`flex-1 py-2 border transition-all ${
              userTab === 'history'
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-transparent text-[#141414] border-transparent hover:bg-white'
            }`}
          >
            📋 Tarix ({orders.length})
          </button>

          <button
            type="button"
            id="user-tab-profile"
            onClick={() => setUserTab('profile')}
            className={`flex-1 py-2 border transition-all ${
              userTab === 'profile'
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-transparent text-[#141414] border-transparent hover:bg-white'
            }`}
          >
            ⚙️ Profil
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: BOOK DELIVERY */}
        {/* ========================================================================= */}
        {userTab === 'book' && (
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            
            {/* Promo / Info Banner */}
            <div className="bg-white border border-[#141414] p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#EAE8E4] border border-[#141414] text-[#E88024]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase">Yuk ortish va tushirish (Yukchilar) xizmati</h4>
                  <p className="text-[10px] text-[#141414]/70 font-mono">Qavatlarga ko‘tarish va yukchilarni to‘g‘ridan-to‘g‘ri ilovadan chaqiring.</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold bg-[#E88024] text-black px-2 py-1 border border-[#141414] shrink-0">
                12% TEJAMKOR
              </span>
            </div>

            {/* SECTION 1: Route & Locations */}
            <div className="bg-white border border-[#141414] p-4 space-y-3.5">
              <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
                <h3 className="font-bold text-xs uppercase font-mono flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#E88024]" />
                  1. Marshrut va Manzillar
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold bg-[#EAE8E4] px-2 py-0.5 border border-[#141414]">
                    Masofa: ~{distanceKm} km ({estimatedMinutes} daq)
                  </span>
                  <button
                    type="button"
                    onClick={handleSwapAddresses}
                    title="Manzillarni almashtirish"
                    className="p-1 bg-[#EAE8E4] hover:bg-[#141414] hover:text-white border border-[#141414] transition-colors"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Pickup Address Field */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="flex items-center gap-1 text-emerald-800">
                    <span className="w-2.5 h-2.5 bg-emerald-600 border border-black" />
                    Yuk Olish Manzili (A)
                  </span>
                  <button
                    type="button"
                    onClick={() => setMapPickerTarget(mapPickerTarget === 'pickup' ? null : 'pickup')}
                    className="text-[10px] font-mono text-[#E88024] hover:underline font-bold"
                  >
                    {mapPickerTarget === 'pickup' ? '[XARITANI YOPISH]' : '[XARITADAN TANLASH]'}
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={pickup.address}
                  onChange={(e) => setPickup(prev => ({ ...prev, address: e.target.value }))}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-2 text-xs font-mono font-bold focus:outline-none focus:bg-white"
                  placeholder="Ko‘cha, uy raqami, bozor darvozasi..."
                />
                <input
                  type="text"
                  value={pickup.landmark || ''}
                  onChange={(e) => setPickup(prev => ({ ...prev, landmark: e.target.value }))}
                  className="w-full bg-white border border-[#141414]/30 px-3 py-1.5 text-[11px] font-mono text-slate-700 focus:outline-none"
                  placeholder="Mo‘ljal (masalan: 4-savdo paviloni ro‘parasi)..."
                />
              </div>

              {/* Dropoff Address Field */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="flex items-center gap-1 text-rose-800">
                    <span className="w-2.5 h-2.5 bg-rose-600 border border-black" />
                    Yetkazish Manzili (B)
                  </span>
                  <button
                    type="button"
                    onClick={() => setMapPickerTarget(mapPickerTarget === 'dropoff' ? null : 'dropoff')}
                    className="text-[10px] font-mono text-[#E88024] hover:underline font-bold"
                  >
                    {mapPickerTarget === 'dropoff' ? '[XARITANI YOPISH]' : '[XARITADAN TANLASH]'}
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={dropoff.address}
                  onChange={(e) => setDropoff(prev => ({ ...prev, address: e.target.value }))}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-2 text-xs font-mono font-bold focus:outline-none focus:bg-white"
                  placeholder="Yetkazish ko‘chasi, ombor yoki xonadon..."
                />
                <input
                  type="text"
                  value={dropoff.landmark || ''}
                  onChange={(e) => setDropoff(prev => ({ ...prev, landmark: e.target.value }))}
                  className="w-full bg-white border border-[#141414]/30 px-3 py-1.5 text-[11px] font-mono text-slate-700 focus:outline-none"
                  placeholder="Mo‘ljal (masalan: Hilton mehmonxonasi yonida)..."
                />
              </div>

              {/* Quick Landmark Chips */}
              <div className="pt-1">
                <span className="text-[10px] font-mono font-bold uppercase text-[#141414]/60 block mb-1.5">
                  Toshkent logistika nuqtalari (Tezkor tanlov):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {sampleLandmarks.map((lm, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPickup({ 
                        address: lm.name, 
                        landmark: lm.district, 
                        lat: lm.lat, 
                        lng: lm.lng,
                        contactName: pickup.contactName,
                        contactPhone: pickup.contactPhone
                      })}
                      className="px-2 py-1 bg-[#EAE8E4] hover:bg-[#141414] hover:text-white text-[10px] font-mono font-bold border border-[#141414] transition-colors"
                    >
                      {lm.name.split(',')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Map Point Picker if toggled */}
              {mapPickerTarget && (
                <div className="pt-2 border-t border-[#141414]">
                  <InteractiveMap
                    pickup={pickup}
                    dropoff={dropoff}
                    interactiveSelection={mapPickerTarget}
                    onPointSelect={(point) => {
                      if (mapPickerTarget === 'pickup') {
                        setPickup(prev => ({ ...prev, ...point }));
                      } else {
                        setDropoff(prev => ({ ...prev, ...point }));
                      }
                      setMapPickerTarget(null);
                    }}
                    heightClass="h-64"
                  />
                  <p className="text-[10px] font-mono text-center text-slate-600 mt-1">
                    📍 Xaritadagi istalgan nuqtaga bosing va manzil avtomatik o‘rnatiladi.
                  </p>
                </div>
              )}
            </div>

            {/* SECTION 2: Vehicle Selection */}
            <div className="bg-white border border-[#141414] p-4">
              <VehicleSelector
                selectedVehicleId={vehicleId}
                onSelectVehicle={setVehicleId}
                estimatedDistanceKm={distanceKm}
                loadersCount={loadersCount}
                floorPickup={effectiveFloorPickup}
                floorDropoff={effectiveFloorDropoff}
              />
            </div>

            {/* SECTION 3: Cargo Details & Preset Categories */}
            <div className="bg-white border border-[#141414] p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
                <h3 className="font-bold text-xs uppercase font-mono flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-[#E88024]" />
                  2. Yuk Haqida Ma'lumot
                </h3>
                <span className="text-[10px] font-mono font-bold bg-[#EAE8E4] px-2 py-0.5 border border-[#141414]">
                  Kategoriya & Og‘irlik
                </span>
              </div>

              {/* Category selector buttons */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {[
                  { id: 'furniture', label: 'Mebel' },
                  { id: 'appliances', label: 'Texnika' },
                  { id: 'construction', label: 'Qurilish' },
                  { id: 'boxes', label: 'Qutilar' },
                  { id: 'commercial', label: 'Tijorat' },
                  { id: 'fragile', label: 'Nozik yuk' },
                ].map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategorySelect(cat.id as any)}
                    className={`py-1.5 text-center text-[10px] font-mono font-bold uppercase border transition-colors ${
                      cargoCategory === cat.id
                        ? 'bg-[#141414] text-white border-[#141414]'
                        : 'bg-[#EAE8E4] text-[#141414] hover:bg-white border-[#141414]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[10px] font-mono uppercase font-bold text-slate-700">Yuk tavsifi</label>
                  <input
                    type="text"
                    required
                    value={cargoDescription}
                    onChange={(e) => setCargoDescription(e.target.value)}
                    className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-2 text-xs font-mono font-bold focus:outline-none focus:bg-white"
                    placeholder="Masalan: 3 ta muzlatgich, 1 ta divan..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase font-bold text-slate-700">Og‘irligi (kg)</label>
                  <input
                    type="number"
                    min="10"
                    max="10000"
                    step="10"
                    value={cargoWeight}
                    onChange={(e) => setCargoWeight(Number(e.target.value))}
                    className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-2 text-xs font-mono font-bold focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              {/* Photo Simulator & Note */}
              <div className="pt-1 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-[#141414]/20">
                <div className="flex items-center gap-2">
                  {cargoPhotoUrl ? (
                    <div className="relative group">
                      <img src={cargoPhotoUrl} alt="Cargo" className="w-12 h-10 object-cover border border-[#141414]" />
                      <button
                        type="button"
                        onClick={() => setCargoPhotoUrl(null)}
                        className="absolute -top-1 -right-1 bg-black text-white p-0.5 text-[8px] border border-white"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCargoPhotoUrl('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300&auto=format&fit=crop&q=80')}
                      className="flex items-center gap-1 px-2 py-1 bg-[#EAE8E4] hover:bg-white border border-[#141414] text-[10px] font-mono font-bold"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      YUK RASMINI YUKLASH
                    </button>
                  )}
                  <span className="text-[10px] text-slate-600 font-mono">
                    {cargoPhotoUrl ? 'Rasm biriktirildi' : 'Haydovchi yuk hajmini aniq ko‘rishi uchun'}
                  </span>
                </div>

                <input
                  type="text"
                  value={clientNote}
                  onChange={(e) => setClientNote(e.target.value)}
                  placeholder="Haydovchiga eslatma..."
                  className="w-full sm:w-60 bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-[11px] font-mono focus:outline-none"
                />
              </div>
            </div>

            {/* SECTION 4: Loaders & Floor Lifting Surcharges */}
            <div className="bg-white border border-[#141414] p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
                <h3 className="font-bold text-xs uppercase font-mono flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#E88024]" />
                  3. Yukchilar va Qavatlar
                </h3>
                <span className="text-[10px] font-mono font-bold text-emerald-800">
                  {loadersCount > 0 ? `${loadersCount} ta yukchi biriktirildi` : 'Haydovchining o‘zi'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Loaders Counter */}
                <div className="bg-[#EAE8E4] border border-[#141414] p-3 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase font-bold block text-slate-700">Yukchilar soni</span>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setLoadersCount(Math.max(0, loadersCount - 1))}
                      className="w-8 h-8 bg-white hover:bg-[#141414] hover:text-white border border-[#141414] flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="text-base font-bold font-mono">{loadersCount} ta</span>
                    <button
                      type="button"
                      onClick={() => setLoadersCount(Math.min(6, loadersCount + 1))}
                      className="w-8 h-8 bg-white hover:bg-[#141414] hover:text-white border border-[#141414] flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-[9px] text-slate-600 font-mono text-center">40,000 UZS / 1 kishi</p>
                </div>

                {/* Pickup Floor */}
                <div className="bg-[#EAE8E4] border border-[#141414] p-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase font-bold text-slate-700">Olish Qavati (A)</span>
                    <label className="text-[9px] font-mono flex items-center gap-1 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={hasElevatorPickup} 
                        onChange={(e) => setHasElevatorPickup(e.target.checked)}
                        className="accent-black"
                      />
                      Lift bor
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      disabled={hasElevatorPickup}
                      onClick={() => setFloorPickup(Math.max(1, floorPickup - 1))}
                      className="w-8 h-8 bg-white hover:bg-[#141414] hover:text-white border border-[#141414] flex items-center justify-center font-bold disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="text-base font-bold font-mono">{hasElevatorPickup ? '1 (Lift)' : `${floorPickup}-qavat`}</span>
                    <button
                      type="button"
                      disabled={hasElevatorPickup}
                      onClick={() => setFloorPickup(Math.min(25, floorPickup + 1))}
                      className="w-8 h-8 bg-white hover:bg-[#141414] hover:text-white border border-[#141414] flex items-center justify-center font-bold disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-[9px] text-slate-600 font-mono text-center">Zinalar tarifi: +10,000 UZS/qavat</p>
                </div>

                {/* Dropoff Floor */}
                <div className="bg-[#EAE8E4] border border-[#141414] p-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase font-bold text-slate-700">Tushirish Qavati (B)</span>
                    <label className="text-[9px] font-mono flex items-center gap-1 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={hasElevatorDropoff} 
                        onChange={(e) => setHasElevatorDropoff(e.target.checked)}
                        className="accent-black"
                      />
                      Lift bor
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      disabled={hasElevatorDropoff}
                      onClick={() => setFloorDropoff(Math.max(1, floorDropoff - 1))}
                      className="w-8 h-8 bg-white hover:bg-[#141414] hover:text-white border border-[#141414] flex items-center justify-center font-bold disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="text-base font-bold font-mono">{hasElevatorDropoff ? '1 (Lift)' : `${floorDropoff}-qavat`}</span>
                    <button
                      type="button"
                      disabled={hasElevatorDropoff}
                      onClick={() => setFloorDropoff(Math.min(25, floorDropoff + 1))}
                      className="w-8 h-8 bg-white hover:bg-[#141414] hover:text-white border border-[#141414] flex items-center justify-center font-bold disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-[9px] text-slate-600 font-mono text-center">Zinalar tarifi: +10,000 UZS/qavat</p>
                </div>
              </div>
            </div>

            {/* SECTION 5: Payment Method & Transparent Invoice Breakdown */}
            <div className="bg-white border border-[#141414] p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
                <h3 className="font-bold text-xs uppercase font-mono flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-[#E88024]" />
                  4. To‘lov Usuli va Hisob
                </h3>
                <span className="text-[10px] font-mono font-bold bg-[#EAE8E4] px-2 py-0.5 border border-[#141414]">
                  Shaffof Tarif
                </span>
              </div>

              {/* Payment selector chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'click', label: 'CLICK', desc: 'Ilova / USSD' },
                  { id: 'payme', label: 'PAYME', desc: 'Karta orqali' },
                  { id: 'cash', label: 'NAQD PUL', desc: 'Haydovchiga' },
                  { id: 'corporate', label: 'KORPORATIV', desc: 'Hisob-faktura' },
                ].map(pm => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as any)}
                    className={`p-2 border text-left transition-colors ${
                      paymentMethod === pm.id
                        ? 'bg-[#141414] text-white border-[#141414]'
                        : 'bg-[#EAE8E4] text-[#141414] hover:bg-white border-[#141414]'
                    }`}
                  >
                    <div className="font-bold text-xs font-mono">{pm.label}</div>
                    <div className={`text-[9px] font-mono ${paymentMethod === pm.id ? 'text-slate-300' : 'text-slate-600'}`}>
                      {pm.desc}
                    </div>
                  </button>
                ))}
              </div>

              {/* Price Calculation Card */}
              <div className="bg-[#141414] text-white p-3.5 border border-[#141414] space-y-1.5 font-mono text-xs">
                <div className="flex justify-between text-slate-300 text-[11px]">
                  <span>Asosiy tarif (Baza):</span>
                  <span>{pricing.baseFare.toLocaleString()} {appConfig.currency}</span>
                </div>
                <div className="flex justify-between text-slate-300 text-[11px]">
                  <span>Masofa ({distanceKm} km):</span>
                  <span>{pricing.distanceFee.toLocaleString()} {appConfig.currency}</span>
                </div>
                {pricing.loaderFee > 0 && (
                  <div className="flex justify-between text-[#E88024] text-[11px]">
                    <span>Yukchilar ({loadersCount} ta xodim):</span>
                    <span>+{pricing.loaderFee.toLocaleString()} {appConfig.currency}</span>
                  </div>
                )}
                {pricing.stairsFee > 0 && (
                  <div className="flex justify-between text-blue-300 text-[11px]">
                    <span>Qavatlarga ko‘tarish (Zina xizmati):</span>
                    <span>+{pricing.stairsFee.toLocaleString()} {appConfig.currency}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-white/20 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Jami To‘lov Summasi:</span>
                    <span className="text-lg font-bold text-[#E88024]">
                      {pricing.totalAmount.toLocaleString()} {appConfig.currency}
                    </span>
                  </div>
                  <div className="text-right text-[10px] text-slate-400">
                    <div>Fiskal chek & sug‘urta bilan</div>
                    <div className="text-emerald-400 font-bold">12% platforma kafolati</div>
                  </div>
                </div>
              </div>
            </div>

            {/* ORDER SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              id="submit-tezload-order"
              className="w-full py-4 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-mono font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 border border-black shadow-[4px_4px_0px_0px_#141414] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin" />
                  YUK RADARI QIDIRMOQDA...
                </>
              ) : (
                <>
                  <Truck className="w-5 h-5" />
                  TEZLOAD CHAQIRISH • {pricing.totalAmount.toLocaleString()} {appConfig.currency}
                </>
              )}
            </button>
          </form>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: ACTIVE ORDER */}
        {/* ========================================================================= */}
        {userTab === 'active' && (
          <div>
            {activeUserOrder ? (
              <LiveOrderTracking
                order={activeUserOrder}
                onNewOrder={() => setUserTab('book')}
              />
            ) : (
              <div className="bg-white border border-[#141414] p-8 text-center space-y-3 font-mono">
                <div className="w-12 h-12 bg-[#EAE8E4] border border-[#141414] flex items-center justify-center mx-auto text-[#E88024]">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-sm uppercase text-[#141414]">Hozirda faol buyurtma yo‘q</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Siz yangi yuk tashish buyurtmasini "Buyurtma" bo‘limidan 1 daqiqada yaratishingiz mumkin.
                </p>
                <button
                  type="button"
                  onClick={() => setUserTab('book')}
                  className="px-4 py-2 bg-[#141414] text-white hover:bg-[#E88024] hover:text-black text-xs font-bold uppercase border border-black transition-colors"
                >
                  Yangi Yuk Chaqirish →
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: ORDER HISTORY */}
        {/* ========================================================================= */}
        {userTab === 'history' && (
          <div className="space-y-3 font-sans">
            <div className="bg-white border border-[#141414] p-3 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-xs uppercase font-mono">Buyurtmalar Tarixi</h3>
                <p className="text-[10px] text-slate-600 font-mono">Barcha avvalgi yuk tashishlar va elektron cheklar</p>
              </div>
              <span className="text-[10px] font-mono font-bold bg-[#EAE8E4] px-2 py-0.5 border border-[#141414]">
                Jami: {orders.length} ta
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="bg-white border border-[#141414] p-8 text-center text-xs font-mono text-slate-600">
                Tarixda buyurtmalar mavjud emas.
              </div>
            ) : (
              <div className="space-y-2.5">
                {orders.map(ord => (
                  <div key={ord.id} className="bg-white border border-[#141414] p-3.5 space-y-2 font-mono">
                    <div className="flex items-center justify-between border-b border-[#141414]/20 pb-2">
                      <div>
                        <span className="font-bold text-xs">{ord.orderNumber}</span>
                        <div className="text-[10px] text-slate-500">
                          {new Date(ord.createdAt).toLocaleDateString()} {new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className={`text-[9px] font-bold px-1.5 py-0.2 uppercase border ${
                          ord.status === 'completed' ? 'bg-emerald-100 text-emerald-900 border-emerald-300' :
                          ord.status === 'cancelled' ? 'bg-rose-100 text-rose-900 border-rose-300' :
                          'bg-amber-100 text-amber-900 border-amber-300'
                        }`}>
                          {ord.status.replace('_', ' ')}
                        </span>
                        <div className="text-xs font-bold text-[#E88024] mt-0.5">
                          {ord.pricing.totalAmount.toLocaleString()} {appConfig.currency}
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] space-y-1 text-slate-700">
                      <div className="truncate">📍 Olish: <strong>{ord.pickup.address}</strong></div>
                      <div className="truncate">🏁 Yetkazish: <strong>{ord.dropoff.address}</strong></div>
                      <div className="text-[10px] text-slate-500">
                        📦 {ord.cargo.description} ({ord.cargo.weightKg} kg) • {ord.vehicleTypeName} • {ord.loadersCount} ta yukchi
                      </div>
                    </div>

                    {ord.driverName && (
                      <div className="text-[10px] bg-[#EAE8E4] p-1.5 border border-[#141414] flex items-center justify-between">
                        <span>Haydovchi: <strong>{ord.driverName}</strong> ({ord.driverPlate})</span>
                        <span>⭐ {ord.driverRating || 5.0}</span>
                      </div>
                    )}

                    <div className="pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleRepeatOrder(ord)}
                        className="flex-1 py-1.5 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white text-[10px] font-bold uppercase border border-black flex items-center justify-center gap-1 transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Qayta Buyurtma Qilish
                      </button>

                      <button
                        type="button"
                        onClick={() => setReceiptOrder(ord)}
                        className="px-3 py-1.5 bg-[#EAE8E4] hover:bg-white text-[#141414] text-[10px] font-bold uppercase border border-[#141414] flex items-center gap-1 transition-colors"
                      >
                        <FileText className="w-3 h-3" />
                        Fiskal Chek
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: PROFILE & SETTINGS */}
        {/* ========================================================================= */}
        {userTab === 'profile' && (
          <div className="space-y-4 font-sans">
            {/* User Info Card */}
            <div className="bg-white border border-[#141414] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#E88024] border border-[#141414] flex items-center justify-center font-bold text-black text-base">
                  JB
                </div>
                <div>
                  <h3 className="font-bold text-xs uppercase">Jamshid Bahodirov</h3>
                  <p className="text-[11px] text-slate-600 font-mono">+998 90 777 01 02</p>
                  <span className="text-[9px] font-mono font-bold bg-[#EAE8E4] px-1.5 py-0.2 border border-[#141414]">
                    ID: CL-88492 • PREMIUM
                  </span>
                </div>
              </div>

              <div className="text-right font-mono text-xs">
                <span className="opacity-60 text-[10px] block uppercase">Bajarilgan yuklar:</span>
                <span className="font-bold text-[#E88024] text-sm">18 ta reys</span>
              </div>
            </div>

            {/* Language Switcher */}
            <div className="bg-white border border-[#141414] p-3.5 space-y-2 font-mono">
              <div className="flex items-center justify-between text-xs font-bold uppercase">
                <span>Dastur Tili (Language)</span>
                <span className="text-[#E88024]">{selectedLanguage.toUpperCase()}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'uz', label: 'O‘zbekcha' },
                  { id: 'ru', label: 'Русский' },
                  { id: 'en', label: 'English' },
                ].map(lang => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setSelectedLanguage(lang.id as any)}
                    className={`py-1.5 text-xs font-bold border transition-colors ${
                      selectedLanguage === lang.id
                        ? 'bg-[#141414] text-white border-[#141414]'
                        : 'bg-[#EAE8E4] text-[#141414] hover:bg-white border-[#141414]'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Saved Addresses */}
            <div className="bg-white border border-[#141414] p-3.5 space-y-2.5 font-mono">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#141414]">
                <span className="text-xs font-bold uppercase flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-[#E88024]" />
                  Saqlangan Manzillar ({savedAddresses.length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowAddAddressModal(true)}
                  className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#141414] text-white hover:bg-[#E88024] hover:text-black border border-black transition-colors"
                >
                  + QO‘SHISH
                </button>
              </div>

              <div className="space-y-1.5">
                {savedAddresses.map(addr => (
                  <div 
                    key={addr.id}
                    className="p-2 bg-[#EAE8E4] border border-[#141414] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold">{addr.title}</div>
                      <div className="text-[10px] text-slate-600 truncate max-w-xs">{addr.address}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPickup(prev => ({
                          ...prev,
                          address: addr.address,
                          landmark: addr.landmark,
                          lat: addr.lat,
                          lng: addr.lng
                        }));
                        setUserTab('book');
                      }}
                      className="px-2 py-1 bg-white hover:bg-[#141414] hover:text-white border border-[#141414] text-[10px] font-bold uppercase transition-colors"
                    >
                      A nuqta qilib tanlash
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Saved Payment Cards */}
            <div className="bg-white border border-[#141414] p-3.5 space-y-2.5 font-mono">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#141414]">
                <span className="text-xs font-bold uppercase flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-[#E88024]" />
                  Bank Kartalari (Uzcard / Humo)
                </span>
                <button
                  type="button"
                  onClick={() => setShowAddCardModal(true)}
                  className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#141414] text-white hover:bg-[#E88024] hover:text-black border border-black transition-colors"
                >
                  + KARTA QO‘SHISH
                </button>
              </div>

              <div className="space-y-1.5">
                {savedCards.map(card => (
                  <div 
                    key={card.id}
                    className="p-2.5 bg-[#EAE8E4] border border-[#141414] flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.2 bg-[#141414] text-white text-[9px] font-bold">
                        {card.type}
                      </span>
                      <span className="font-bold">{card.number}</span>
                    </div>
                    <span className="text-[10px] text-slate-500">Muddati: {card.exp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notification Toggles */}
            <div className="bg-white border border-[#141414] p-3.5 space-y-2 font-mono text-xs">
              <div className="font-bold uppercase pb-1 border-b border-[#141414]">Xabarnomalar</div>
              <div className="flex items-center justify-between">
                <span>Telegram Bot orqali buyurtma xabarlari</span>
                <input
                  type="checkbox"
                  checked={telegramAlerts}
                  onChange={(e) => setTelegramAlerts(e.target.checked)}
                  className="accent-black w-4 h-4 cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between">
                <span>SMS xabarnomalar</span>
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="accent-black w-4 h-4 cursor-pointer"
                />
              </div>
            </div>

            {/* Support Hotline & Bot */}
            <div className="bg-white border border-[#141414] p-4 space-y-2">
              <h4 className="font-bold text-xs uppercase font-mono flex items-center gap-1.5">
                <Headphones className="w-4 h-4 text-[#E88024]" />
                Tezload Call-Markaz & 24/7 Qo‘llab-quvvatlash
              </h4>
              <p className="text-[11px] text-slate-600 font-mono">
                Savollaringiz yoki yuk tashish bo‘yicha muammolaringiz bormi? Operatorlarimiz tunu-kun xizmatingizda.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:${appConfig.supportPhone}`}
                  className="py-2 bg-[#141414] text-white hover:bg-[#E88024] hover:text-black font-mono font-bold text-xs uppercase text-center border border-black transition-colors"
                >
                  📞 {appConfig.supportPhone}
                </a>
                <a
                  href="https://t.me/tezload_support_bot"
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 bg-[#EAE8E4] hover:bg-white text-[#141414] font-mono font-bold text-xs uppercase text-center border border-[#141414] transition-colors"
                >
                  ✈️ Telegram Bot
                </a>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* MODAL 1: ADD ADDRESS */}
      {showAddAddressModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#141414] p-5 max-w-sm w-full space-y-3 font-mono">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <h3 className="font-bold text-xs uppercase">Yangi Manzil Saqlash</h3>
              <button onClick={() => setShowAddAddressModal(false)} className="font-bold text-xs">✕</button>
            </div>
            <div className="space-y-2">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-600">Nomi (Masalan: Uy, Dacha, Ombor 2)</label>
                <input
                  type="text"
                  value={newAddressTitle}
                  onChange={(e) => setNewAddressTitle(e.target.value)}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-2.5 py-1.5 text-xs font-bold focus:outline-none"
                  placeholder="Omborim..."
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-600">Aniq Manzil</label>
                <input
                  type="text"
                  value={newAddressText}
                  onChange={(e) => setNewAddressText(e.target.value)}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-2.5 py-1.5 text-xs font-bold focus:outline-none"
                  placeholder="Sergeli 4-mavze, 12-bino..."
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleAddAddress}
              className="w-full py-2 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-bold text-xs uppercase border border-black"
            >
              MANZILNI SAQLASH
            </button>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD CARD */}
      {showAddCardModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#141414] p-5 max-w-sm w-full space-y-3 font-mono">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <h3 className="font-bold text-xs uppercase">Uzcard / Humo Karta Ulash</h3>
              <button onClick={() => setShowAddCardModal(false)} className="font-bold text-xs">✕</button>
            </div>
            <div className="space-y-2">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-600">Karta raqami (16 ta raqam)</label>
                <input
                  type="text"
                  maxLength={16}
                  value={newCardNumber}
                  onChange={(e) => setNewCardNumber(e.target.value)}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-2.5 py-1.5 text-xs font-bold focus:outline-none"
                  placeholder="8600 0000 0000 0000"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-600">Amal qilish muddati (OO/YY)</label>
                <input
                  type="text"
                  maxLength={5}
                  value={newCardExp}
                  onChange={(e) => setNewCardExp(e.target.value)}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-2.5 py-1.5 text-xs font-bold focus:outline-none"
                  placeholder="12/28"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleAddCard}
              className="w-full py-2 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-bold text-xs uppercase border border-black"
            >
              KARTANI TASDIQLASH VA SAQLASH
            </button>
          </div>
        </div>
      )}

      {/* MODAL 3: FISCAL RECEIPT VIEWER WITH STATIC ROUTE MAP */}
      {receiptOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border-2 border-[#141414] p-4 sm:p-5 max-w-lg w-full space-y-3 font-mono shadow-2xl my-auto">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <div>
                <h3 className="font-bold text-xs uppercase flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#FF6B00]" />
                  Elektron Fiskal Chek & Yuk Xati
                </h3>
                <p className="text-[10px] text-slate-500">O‘zbekiston Respublikasi Soliq Qo‘mitasi talabi bo‘yicha</p>
              </div>
              <button 
                type="button"
                onClick={() => setReceiptOrder(null)} 
                className="font-bold text-xs px-2 py-1 bg-[#EAE8E4] hover:bg-[#141414] hover:text-white border border-[#141414] transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Static Route Map showing pickup to dropoff connected line */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-700">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#FF6B00]" />
                  Saqlangan Marshrut Xaritasi (A → B)
                </span>
                <span className="text-[#FF6B00] font-mono">
                  {receiptOrder.distanceKm} km
                </span>
              </div>
              
              <StaticRouteMap 
                pickup={receiptOrder.pickup}
                dropoff={receiptOrder.dropoff}
                distanceKm={receiptOrder.distanceKm}
                orderNumber={receiptOrder.orderNumber}
                heightClass="h-44"
              />

              <div className="grid grid-cols-2 gap-2 text-[9px] text-slate-600 bg-slate-50 p-2 rounded border border-slate-200">
                <div>
                  <span className="font-bold text-emerald-700 block">● A (Olish Koordinatasi):</span>
                  <span className="text-slate-700 truncate block">{receiptOrder.pickup.address}</span>
                  <span className="text-slate-400 font-mono">
                    Lat: {receiptOrder.pickup.lat.toFixed(4)}, Lng: {receiptOrder.pickup.lng.toFixed(4)}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#FF6B00] block">● B (Yetkazish Koordinatasi):</span>
                  <span className="text-slate-700 truncate block">{receiptOrder.dropoff.address}</span>
                  <span className="text-slate-400 font-mono">
                    Lat: {receiptOrder.dropoff.lat.toFixed(4)}, Lng: {receiptOrder.dropoff.lng.toFixed(4)}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-[#EAE8E4] border border-[#141414] space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="opacity-70">Chek raqami:</span>
                <span className="font-bold text-[#0E1726]">TZL-CHK-{receiptOrder.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Sana:</span>
                <span>{new Date(receiptOrder.createdAt).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Mijoz:</span>
                <span>{receiptOrder.userName} ({receiptOrder.userPhone})</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Tashuvchi:</span>
                <span>{receiptOrder.driverName || 'Tezload Carrier Partner'}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Avtomobil:</span>
                <span>{receiptOrder.vehicleTypeName} ({receiptOrder.driverPlate || '01 777 AAA'})</span>
              </div>
            </div>

            <div className="p-3 bg-[#141414] text-white border border-[#141414] space-y-1 text-[11px] rounded-sm">
              <div className="flex justify-between text-slate-300">
                <span>Asosiy marshrut ({receiptOrder.distanceKm} km):</span>
                <span>{receiptOrder.pricing.distanceFee.toLocaleString()} {appConfig.currency}</span>
              </div>
              {receiptOrder.pricing.loaderFee > 0 && (
                <div className="flex justify-between text-[#FF6B00]">
                  <span>Yukchilar ({receiptOrder.loadersCount} ta):</span>
                  <span>+{receiptOrder.pricing.loaderFee.toLocaleString()} {appConfig.currency}</span>
                </div>
              )}
              {receiptOrder.pricing.stairsFee > 0 && (
                <div className="flex justify-between text-blue-300">
                  <span>Qavatlarga ko‘tarish:</span>
                  <span>+{receiptOrder.pricing.stairsFee.toLocaleString()} {appConfig.currency}</span>
                </div>
              )}
              <div className="pt-1.5 border-t border-white/20 flex justify-between font-bold text-xs text-white">
                <span>JAMI TO‘LANGAN:</span>
                <span className="text-[#FF6B00]">{receiptOrder.pricing.totalAmount.toLocaleString()} {appConfig.currency}</span>
              </div>
              <div className="text-[9px] text-slate-400">To‘lov turi: {receiptOrder.paymentMethod.toUpperCase()} (Fiskal tasdiqlangan)</div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  alert('Chek va marshrut xaritasi PDF nusxasi yuklab olindi!');
                  setReceiptOrder(null);
                }}
                className="flex-1 py-2 bg-[#141414] text-white hover:bg-[#FF6B00] hover:text-black font-bold text-xs uppercase border border-black transition-colors"
              >
                PDF Yuklab Olish
              </button>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                className="px-4 py-2 bg-[#EAE8E4] hover:bg-white text-black font-bold text-xs uppercase border border-[#141414]"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
