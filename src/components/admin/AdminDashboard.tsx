import React from 'react';
import { 
  LayoutDashboard, 
  Palette, 
  Calculator, 
  Radio, 
  Users, 
  Package, 
  TrendingUp, 
  ShieldCheck, 
  Zap,
  ArrowUpRight,
  Truck,
  Layers,
  Sparkles,
  Search,
  Activity
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { AdminTab } from '../../types';
import { DynamicBrandingCMS } from './DynamicBrandingCMS';
import { PricingEngine } from './PricingEngine';
import { LiveFleetMap } from './LiveFleetMap';
import { DriverManagement } from './DriverManagement';
import { OrdersMonitor } from './OrdersMonitor';
import { FinancialsView } from './FinancialsView';

export const AdminDashboard: React.FC = () => {
  const { 
    adminTab, 
    setAdminTab, 
    orders, 
    drivers, 
    vehicles, 
    appConfig,
    pricingSettings
  } = useTezload();

  const activeDrivers = drivers.filter(d => d.isOnline).length;
  const inTransitOrders = orders.filter(o => o.status === 'in_transit').length;
  const pendingKYC = drivers.filter(d => d.verificationStatus === 'pending').length;
  const totalRevenue = orders.reduce((acc, o) => acc + (o.pricing?.platformCommission || 0), 0);

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number | string }[] = [
    { id: 'overview', label: 'Live Monitor', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { id: 'cms', label: 'Dynamic CMS (SDUI)', icon: <Palette className="w-3.5 h-3.5" />, badge: 'V4.2' },
    { id: 'pricing', label: 'Pricing Engine', icon: <Calculator className="w-3.5 h-3.5" /> },
    { id: 'fleet', label: 'Fleet Management', icon: <Radio className="w-3.5 h-3.5" />, badge: `${activeDrivers} Online` },
    { id: 'drivers', label: 'Verified Drivers', icon: <Users className="w-3.5 h-3.5" />, badge: pendingKYC > 0 ? `${pendingKYC} New` : undefined },
    { id: 'orders', label: 'Active Orders', icon: <Package className="w-3.5 h-3.5" /> },
    { id: 'financials', label: 'Revenue & Logs', icon: <TrendingUp className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="bg-[#F2F2F2] text-[#141414] min-h-[calc(100vh-3.5rem)] flex flex-col font-sans">
      
      {/* High Density Sub-Header Command Bar */}
      <div className="bg-[#EAE8E4] border-b border-[#141414] px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = adminTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`admin-tab-${tab.id}`}
                type="button"
                onClick={() => setAdminTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase font-bold tracking-tight transition-all border ${
                  isActive
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'bg-white hover:bg-[#D9D7D1] text-[#141414] border-[#141414]'
                }`}
              >
                <span className={isActive ? 'text-[#F27D26]' : 'text-[#141414]'}>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] font-mono px-1 py-0.2 uppercase ${
                    isActive ? 'bg-[#F27D26] text-black font-bold' : 'bg-[#EAE8E4] text-[#141414] border border-[#141414]'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Service Pulse Status */}
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <div className="flex items-center gap-1.5 bg-white border border-[#141414] px-2 py-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 border border-[#141414] animate-pulse" />
            <span className="uppercase font-bold">SERVICE: STABLE</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 bg-white border border-[#141414] px-2 py-1">
            <span className="opacity-60">COMMISSION:</span>
            <strong className="text-[#141414] font-mono">{totalRevenue.toLocaleString()} {appConfig.currency}</strong>
          </div>
        </div>
      </div>

      {/* Main Tab View Canvas */}
      <div className="p-4 sm:p-6 flex-1">
        {adminTab === 'overview' && (
          <div className="space-y-4">
            
            {/* Top High Density KPI Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Metric 1: GMV / Revenue */}
              <div className="bg-white border border-[#141414] p-4 flex flex-col justify-between">
                <span className="text-[10px] uppercase font-bold opacity-60 font-mono tracking-wider">Total Revenue (24h)</span>
                <span className="text-2xl font-bold font-mono tracking-tighter my-1">
                  {totalRevenue.toLocaleString()} <span className="text-xs font-normal text-slate-500">{appConfig.currency}</span>
                </span>
                <div className="text-[9px] text-emerald-700 font-bold font-mono flex items-center gap-1">
                  <ArrowUpRight className="w-3 h-3" /> +12.4% vs Previous Period
                </div>
              </div>

              {/* Metric 2: Matching Time */}
              <div className="bg-white border border-[#141414] p-4 flex flex-col justify-between">
                <span className="text-[10px] uppercase font-bold opacity-60 font-mono tracking-wider">Avg Matching Dispatch Time</span>
                <span className="text-2xl font-bold font-mono tracking-tighter my-1">
                  38.4s
                </span>
                <div className="text-[9px] text-emerald-700 font-bold font-mono">
                  Target: &lt; 45s (Optimal)
                </div>
              </div>

              {/* Metric 3: Active Fleet */}
              <div className="bg-white border border-[#141414] p-4 flex flex-col justify-between">
                <span className="text-[10px] uppercase font-bold opacity-60 font-mono tracking-wider">Active Telemetry Fleet</span>
                <span className="text-2xl font-bold font-mono tracking-tighter my-1">
                  {activeDrivers} <span className="text-xs font-normal opacity-60">/ {drivers.length} Units</span>
                </span>
                <div className="text-[9px] text-[#141414] font-bold font-mono">
                  {inTransitOrders} Active Cargo Loads in Transit
                </div>
              </div>

              {/* Metric 4: KYC Pending */}
              <div className="bg-white border border-[#141414] p-4 flex flex-col justify-between">
                <span className="text-[10px] uppercase font-bold opacity-60 font-mono tracking-wider">Driver KYC Applications</span>
                <span className="text-2xl font-bold font-mono tracking-tighter my-1 text-[#F27D26]">
                  {pendingKYC} <span className="text-xs font-normal text-[#141414]">Pending Audit</span>
                </span>
                <div className="text-[9px] text-[#141414] font-bold font-mono">
                  License & Tex-Pasport Verification
                </div>
              </div>

            </div>

            {/* High Density Grid: Map + SDUI Panel + Real-time Stream */}
            <div className="grid grid-cols-12 gap-4">
              
              {/* Left 9 Columns: Tactical Live Operations Radar Map */}
              <div className="col-span-12 lg:col-span-9 bg-white border border-[#141414] p-4 space-y-3 flex flex-col">
                <div className="flex items-center justify-between border-b border-[#141414] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#F27D26] border border-black" />
                    <h3 className="text-xs font-bold uppercase font-mono tracking-tight">
                      LIVE_FLEET_MAP (COORD: 41.2995° N, 69.2401° E - TASHKENT RADAR)
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAdminTab('fleet')}
                      className="bg-white border border-[#141414] px-2 py-0.5 text-[9px] uppercase font-bold hover:bg-[#141414] hover:text-white transition-colors"
                    >
                      Open Full Screen Map →
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-h-[300px]">
                  <LiveFleetMap />
                </div>
              </div>

              {/* Right 3 Columns: SDUI Branding Control Block */}
              <div className="col-span-12 lg:col-span-3 bg-[#141414] text-white p-5 border border-[#141414] flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xs uppercase tracking-widest font-bold mb-4 text-[#F27D26] flex items-center justify-between">
                    <span>SDUI Branding Control</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </h3>
                  
                  <div className="space-y-3 font-mono">
                    <div className="border-l-2 border-[#F27D26] pl-3 py-1 bg-white/5">
                      <p className="text-[10px] uppercase opacity-50">Primary Color Hex</p>
                      <p className="font-bold text-[#F27D26] text-sm">{appConfig.primaryColor}</p>
                    </div>

                    <div className="border-l-2 border-white/30 pl-3 py-1 bg-white/5">
                      <p className="text-[10px] uppercase opacity-50">Active Slogan</p>
                      <p className="text-xs text-slate-200 font-sans italic truncate">"{appConfig.slogan}"</p>
                    </div>

                    <div className="border-l-2 border-white/30 pl-3 py-1 bg-white/5">
                      <p className="text-[10px] uppercase opacity-50">App Versioning</p>
                      <p className="text-xs uppercase text-slate-200">V4.2.0-STABLE</p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAdminTab('cms')}
                  className="w-full border border-[#F27D26] py-2.5 text-[10px] uppercase font-bold tracking-widest text-[#F27D26] hover:bg-[#F27D26] hover:text-black transition-colors"
                >
                  Configure SDUI Tokens →
                </button>
              </div>

              {/* Bottom 9 Columns: Real-time Order Stream Table */}
              <div className="col-span-12 lg:col-span-9 bg-white border border-[#141414] flex flex-col">
                <div className="px-4 py-2 border-b border-[#141414] bg-[#EAE8E4] flex justify-between items-center">
                  <h3 className="text-[10px] uppercase font-bold tracking-wider font-mono">Real-time Order Stream</h3>
                  <span className="text-[9px] font-mono opacity-60">POLLING_INTERVAL: 3000MS (RTDB SYNC)</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-[#EAE8E4] border-b border-[#141414]">
                      <tr>
                        <th className="p-2 uppercase font-mono">ID</th>
                        <th className="p-2 uppercase font-mono">Client</th>
                        <th className="p-2 uppercase font-mono">Vehicle</th>
                        <th className="p-2 uppercase font-mono">Route</th>
                        <th className="p-2 uppercase font-mono">Status</th>
                        <th className="p-2 uppercase font-mono text-right">Fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {orders.map((o) => (
                        <tr key={o.id} className="hover:bg-[#F2F2F2]">
                          <td className="p-2 font-mono text-xs font-bold">{o.orderNumber}</td>
                          <td className="p-2 font-semibold">{o.userName}</td>
                          <td className="p-2 font-mono text-[10px] uppercase">{o.vehicleTypeName}</td>
                          <td className="p-2 text-[10px] text-slate-600 truncate max-w-[200px]">
                            {o.pickup.address.split(',')[0]} → {o.dropoff.address.split(',')[0]}
                          </td>
                          <td className="p-2">
                            <span className={`px-1.5 py-0.5 rounded-none uppercase text-[9px] font-bold border ${
                              o.status === 'in_transit' ? 'bg-blue-100 text-blue-900 border-blue-300' :
                              o.status === 'completed' ? 'bg-emerald-100 text-emerald-900 border-emerald-300' :
                              'bg-amber-100 text-amber-900 border-amber-300'
                            }`}>
                              {o.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="p-2 text-right font-mono font-bold">
                            {o.pricing.totalAmount.toLocaleString()} {appConfig.currency}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bottom 3 Columns: Live Pricing Control Box */}
              <div className="col-span-12 lg:col-span-3 bg-[#F27D26] border border-[#141414] p-4 flex flex-col justify-between text-[#141414]">
                <div>
                  <h3 className="text-[10px] uppercase font-bold text-black mb-3 tracking-wider font-mono">
                    Pricing Control (Live Matrix)
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-end border-b border-black/20 pb-1">
                      <span className="text-[10px] uppercase font-mono font-bold">Base Fare (Labo)</span>
                      <span className="font-bold text-sm font-mono">35,000 UZS</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-black/20 pb-1">
                      <span className="text-[10px] uppercase font-mono font-bold">Per KM Rate</span>
                      <span className="font-bold text-sm font-mono">3,500 UZS</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-black/20 pb-1">
                      <span className="text-[10px] uppercase font-mono font-bold">Yukchi Loader Fee</span>
                      <span className="font-bold text-sm font-mono">{pricingSettings.loaderFeePerPerson.toLocaleString()} UZS</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-black/20 pb-1">
                      <span className="text-[10px] uppercase font-mono font-bold">Platform Split</span>
                      <span className="font-bold text-sm font-mono">{pricingSettings.platformCommissionPercent}%</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAdminTab('pricing')}
                  className="w-full bg-black text-white text-[10px] uppercase font-bold py-2.5 tracking-widest mt-4 hover:bg-white hover:text-black border border-black transition-colors"
                >
                  Edit Pricing Strategy →
                </button>
              </div>

            </div>

          </div>
        )}

        {adminTab === 'cms' && <DynamicBrandingCMS />}
        {adminTab === 'pricing' && <PricingEngine />}
        {adminTab === 'fleet' && <LiveFleetMap />}
        {adminTab === 'drivers' && <DriverManagement />}
        {adminTab === 'orders' && <OrdersMonitor />}
        {adminTab === 'financials' && <FinancialsView />}
      </div>
    </div>
  );
};
