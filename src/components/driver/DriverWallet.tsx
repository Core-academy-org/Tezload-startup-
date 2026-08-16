import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Shield, 
  Download,
  DollarSign,
  TrendingUp,
  Percent,
  X
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { DriverProfile } from '../../types';

interface DriverWalletProps {
  driver: DriverProfile;
}

export const DriverWallet: React.FC<DriverWalletProps> = ({ driver }) => {
  const { transactions, requestDriverPayout, appConfig } = useTezload();
  
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState<number>(200000);
  const [selectedCard, setSelectedCard] = useState('8600 •••• •••• 9921 (Uzcard)');
  const [isProcessing, setIsProcessing] = useState(false);
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  const driverTransactions = transactions.filter(t => 
    t.partyName.includes(driver.fullName) || t.type === 'driver_payout'
  );

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (payoutAmount <= 0 || payoutAmount > driver.walletBalance) {
      alert('Yechib olinayotgan summa hisobdagi qoldiqdan oshmasligi kerak!');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      requestDriverPayout(driver.id, payoutAmount);
      setIsProcessing(false);
      setPayoutSuccess(true);
      setTimeout(() => {
        setPayoutSuccess(false);
        setShowPayoutModal(false);
      }, 1500);
    }, 800);
  };

  return (
    <div className="space-y-4 font-mono">
      
      {/* Balance & Today Overview */}
      <div className="bg-white border-2 border-[#141414] p-5 shadow-[4px_4px_0px_0px_#141414] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#141414]">
          <span className="text-xs font-bold uppercase flex items-center gap-1.5">
            <Wallet className="w-4 h-4 text-[#E88024]" />
            Haydovchi Balansi & Hamyoni
          </span>
          <span className="text-[10px] font-bold bg-[#EAE8E4] px-2 py-0.5 border border-[#141414]">
            ID: {driver.id} • Faol
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-[#141414] text-white p-4 border border-[#141414] space-y-1">
            <span className="text-[10px] text-slate-300 uppercase block">Yechib olish mumkin:</span>
            <div className="text-2xl font-black text-[#E88024]">
              {driver.walletBalance.toLocaleString()} <span className="text-xs text-white">{appConfig.currency}</span>
            </div>
            <p className="text-[9px] text-slate-400">Uzcard / Humo kartalariga 24/7 lahzali to‘lov</p>
          </div>

          <div className="bg-[#EAE8E4] p-4 border border-[#141414] space-y-1 text-black">
            <span className="text-[10px] text-slate-600 uppercase font-bold block">Bugungi sof daromad:</span>
            <div className="text-2xl font-black text-emerald-800">
              +{driver.todayEarnings.toLocaleString()} <span className="text-xs text-slate-600">{appConfig.currency}</span>
            </div>
            <div className="flex items-center justify-between text-[9px] text-slate-600 font-bold pt-1">
              <span>Bajarilgan reyslar: 4 ta</span>
              <span>Komissiya: 12%</span>
            </div>
          </div>
        </div>

        {/* Action button */}
        <button
          type="button"
          onClick={() => setShowPayoutModal(true)}
          className="w-full py-3.5 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-extrabold text-xs uppercase border border-black shadow-[3px_3px_0px_0px_#141414] flex items-center justify-center gap-2 transition-all active:translate-x-0.5 active:translate-y-0.5"
        >
          <ArrowUpRight className="w-4 h-4" />
          KARTAGA PUL YECHIB OLISH (WITHDRAW)
        </button>
      </div>

      {/* Financial Breakdown & Rules */}
      <div className="bg-white border border-[#141414] p-4 space-y-2.5 text-xs">
        <h4 className="font-bold uppercase pb-1.5 border-b border-[#141414] flex items-center gap-1.5">
          <Percent className="w-3.5 h-3.5 text-[#E88024]" />
          Platforma Shartlari & Tariflar
        </h4>
        <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
          <div className="p-2 bg-[#EAE8E4] border border-[#141414]">
            <span className="text-slate-600 block">Komissiya:</span>
            <strong className="text-xs text-black">12%</strong>
          </div>
          <div className="p-2 bg-[#EAE8E4] border border-[#141414]">
            <span className="text-slate-600 block">Yukchilar haqi:</span>
            <strong className="text-xs text-emerald-800">100% haydovchiga</strong>
          </div>
          <div className="p-2 bg-[#EAE8E4] border border-[#141414]">
            <span className="text-slate-600 block">Yechish to‘lovi:</span>
            <strong className="text-xs text-black">0% (Bepul)</strong>
          </div>
        </div>
      </div>

      {/* Transaction Ledger */}
      <div className="bg-white border border-[#141414] p-4 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
          <h4 className="font-bold text-xs uppercase">Moliyaviy O‘tkazmalar Tarixi</h4>
          <span className="text-[10px] bg-[#EAE8E4] px-2 py-0.5 border border-[#141414]">
            {driverTransactions.length} ta operatsiya
          </span>
        </div>

        <div className="space-y-1.5">
          {driverTransactions.length === 0 ? (
            <p className="text-xs text-slate-500 py-3 text-center">Operatsiyalar topilmadi.</p>
          ) : (
            driverTransactions.map((tx) => (
              <div 
                key={tx.id}
                className="p-2.5 bg-[#EAE8E4] border border-[#141414] flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <div className={`p-1 border ${
                    tx.type === 'driver_payout' 
                      ? 'bg-rose-100 text-rose-800 border-rose-300' 
                      : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  }`}>
                    {tx.type === 'driver_payout' ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownLeft className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <div className="font-bold uppercase text-[11px]">
                      {tx.type === 'driver_payout' ? 'Kartaga Yechib Olish' : 'Reys uchun To‘lov'}
                    </div>
                    <div className="text-[9px] text-slate-500">
                      {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Ref: {tx.referenceId}
                    </div>
                  </div>
                </div>

                <div className="text-right font-bold text-xs">
                  <div className={tx.type === 'driver_payout' ? 'text-rose-700' : 'text-emerald-700'}>
                    {tx.type === 'driver_payout' ? '-' : '+'}{tx.amount.toLocaleString()} {appConfig.currency}
                  </div>
                  <span className="text-[9px] text-slate-500 uppercase">{tx.status}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* WITHDRAW PAYOUT MODAL */}
      {showPayoutModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#141414] p-5 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <h3 className="font-bold text-xs uppercase">Kartaga Pul Yechish</h3>
              <button onClick={() => setShowPayoutModal(false)} className="font-bold text-xs">✕</button>
            </div>

            {payoutSuccess ? (
              <div className="py-6 text-center space-y-2">
                <div className="w-12 h-12 bg-emerald-100 border border-emerald-500 text-emerald-800 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-xs uppercase">Muvaffaqiyatli O‘tkazildi!</h4>
                <p className="text-[11px] text-slate-600">
                  {payoutAmount.toLocaleString()} UZS {selectedCard} kartasiga o‘tkazildi.
                </p>
              </div>
            ) : (
              <form onSubmit={handleWithdrawSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-600 block mb-1">
                    Qabul qiluvchi Karta:
                  </label>
                  <select
                    value={selectedCard}
                    onChange={(e) => setSelectedCard(e.target.value)}
                    className="w-full bg-[#EAE8E4] border border-[#141414] p-2 font-bold focus:outline-none"
                  >
                    <option value="8600 •••• •••• 9921 (Uzcard)">8600 •••• •••• 9921 (Uzcard)</option>
                    <option value="9860 •••• •••• 4410 (Humo)">9860 •••• •••• 4410 (Humo)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-600 block mb-1">
                    Yechiladigan Summa (Mavjud: {driver.walletBalance.toLocaleString()} UZS):
                  </label>
                  <input
                    type="number"
                    min="10000"
                    max={driver.walletBalance}
                    step="10000"
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(Number(e.target.value))}
                    className="w-full bg-[#EAE8E4] border border-[#141414] p-2 font-bold text-sm focus:outline-none focus:bg-white"
                  />
                </div>

                {/* Quick preset chips */}
                <div className="grid grid-cols-3 gap-1.5">
                  {[100000, 200000, driver.walletBalance].map((amt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setPayoutAmount(amt)}
                      className="py-1 bg-[#EAE8E4] hover:bg-black hover:text-white border border-[#141414] text-[10px] font-bold"
                    >
                      {i === 2 ? 'Hammasi' : `${(amt / 1000)}k`}
                    </button>
                  ))}
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="flex-1 py-2.5 bg-[#141414] hover:bg-[#E88024] hover:text-black text-white font-bold text-xs uppercase border border-black flex items-center justify-center gap-1"
                  >
                    {isProcessing ? 'O‘tkazilmoqda...' : 'TASDIQLASH VA YECHISH'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPayoutModal(false)}
                    className="px-3 py-2.5 bg-[#EAE8E4] font-bold text-xs uppercase border border-[#141414]"
                  >
                    Bekor
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
