import React, { useState } from 'react';
import { 
  TrendingUp, 
  CreditCard, 
  DollarSign, 
  ArrowDownRight, 
  ArrowUpRight, 
  Download, 
  Search, 
  Filter,
  CheckCircle,
  Building
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';

export const FinancialsView: React.FC = () => {
  const { transactions, orders, appConfig } = useTezload();
  const [searchTerm, setSearchTerm] = useState('');
  const [methodFilter, setMethodFilter] = useState<string>('all');

  const totalGMV = orders.reduce((acc, o) => acc + (o.pricing?.totalAmount || 0), 0);
  const totalCommission = orders.reduce((acc, o) => acc + (o.pricing?.platformCommission || 0), 0);
  const totalDriverPayouts = orders.reduce((acc, o) => acc + (o.pricing?.driverEarnings || 0), 0);

  const filteredTx = transactions.filter(tx => {
    const matchesSearch = tx.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.referenceId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.partyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMethod = methodFilter === 'all' || tx.method === methodFilter;
    return matchesSearch && matchesMethod;
  });

  return (
    <div className="space-y-4 font-sans">
      {/* Header */}
      <div className="bg-white border border-[#141414] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F27D26] border border-[#141414] text-black font-bold">
              <TrendingUp className="w-4 h-4" />
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-tight text-[#141414]">
              Financials, Gateway Hub & Payouts
            </h2>
          </div>
          <p className="text-xs text-[#141414]/70 mt-1 max-w-2xl font-mono">
            Accounting reconciliation across Click, Payme, and corporate bank disbursements with automated 12% commission clearing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => alert('Exporting financial report CSV for UzTax / Accounting...')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#141414] hover:bg-[#F27D26] hover:text-black text-white text-xs font-mono font-bold uppercase border border-black transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            EXPORT CSV
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* GMV */}
        <div className="bg-white border border-[#141414] p-4 space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold opacity-60">Gross Merchandise Value (GMV)</span>
          <div className="text-2xl font-bold font-mono text-[#141414]">
            {totalGMV.toLocaleString()} <span className="text-xs font-normal opacity-60">{appConfig.currency}</span>
          </div>
          <div className="text-[9px] text-emerald-700 font-mono font-bold flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" /> +18.4% vs last week
          </div>
        </div>

        {/* Platform Revenue */}
        <div className="bg-white border border-[#141414] p-4 space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold opacity-60">Platform Net Revenue (12%)</span>
          <div className="text-2xl font-bold font-mono text-[#F27D26]">
            {totalCommission.toLocaleString()} <span className="text-xs font-normal text-[#141414]">{appConfig.currency}</span>
          </div>
          <div className="text-[9px] text-slate-500 font-mono">Automated escrow split</div>
        </div>

        {/* Driver Disbursements */}
        <div className="bg-white border border-[#141414] p-4 space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold opacity-60">Driver Earnings Disbursed</span>
          <div className="text-2xl font-bold font-mono text-[#141414]">
            {totalDriverPayouts.toLocaleString()} <span className="text-xs font-normal opacity-60">{appConfig.currency}</span>
          </div>
          <div className="text-[9px] text-slate-500 font-mono">88% to carrier accounts</div>
        </div>

        {/* Payment Gateways Ratio */}
        <div className="bg-white border border-[#141414] p-4 space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold opacity-60">Payment Gateways</span>
          <div className="flex items-center gap-1 pt-1">
            <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">CLICK</span>
            <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold bg-blue-100 text-blue-900 border border-blue-300">PAYME</span>
            <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300">CASH</span>
          </div>
          <div className="text-[9px] text-slate-500 font-mono mt-1">Webhook Callbacks Active</div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white border border-[#141414] p-4 space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pb-2 border-b border-[#141414]">
          <h3 className="font-bold text-xs uppercase font-mono flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-[#F27D26]" />
            Audit Ledger & Gateway Webhooks ({filteredTx.length})
          </h3>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search transaction..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#EAE8E4] border border-[#141414] pl-8 pr-2.5 py-1 text-xs font-mono focus:outline-none focus:bg-white"
              />
            </div>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono font-bold focus:outline-none focus:bg-white"
            >
              <option value="all">ALL METHODS</option>
              <option value="click">CLICK</option>
              <option value="payme">PAYME</option>
              <option value="bank_transfer">BANK PAYOUT</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#EAE8E4] border-b border-[#141414] text-[10px] uppercase font-bold">
              <tr>
                <th className="py-2 px-2.5">Tx Ref & Time</th>
                <th className="py-2 px-2.5">Order ID</th>
                <th className="py-2 px-2.5">Party</th>
                <th className="py-2 px-2.5">Gateway</th>
                <th className="py-2 px-2.5">Amount</th>
                <th className="py-2 px-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-xs">
              {filteredTx.map(tx => (
                <tr key={tx.id} className="hover:bg-[#F2F2F2]">
                  <td className="py-2.5 px-2.5">
                    <div className="font-bold">{tx.referenceId}</div>
                    <div className="text-[9px] text-slate-500">{new Date(tx.timestamp).toLocaleTimeString()}</div>
                  </td>
                  <td className="py-2.5 px-2.5 font-bold">{tx.orderId}</td>
                  <td className="py-2.5 px-2.5">{tx.partyName}</td>
                  <td className="py-2.5 px-2.5">
                    <span className="uppercase text-[9px] font-bold px-1.5 py-0.2 bg-[#EAE8E4] border border-[#141414]">
                      {tx.method}
                    </span>
                  </td>
                  <td className="py-2.5 px-2.5 font-bold text-black">
                    {tx.amount.toLocaleString()} {appConfig.currency}
                  </td>
                  <td className="py-2.5 px-2.5 text-right">
                    <span className="text-[9px] font-bold uppercase px-1.5 py-0.2 bg-green-100 text-green-900 border border-green-300">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
