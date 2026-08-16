import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  MapPin, 
  Truck, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  ArrowRight,
  DollarSign,
  User
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { Order, OrderStatus } from '../../types';
import { StaticRouteMap } from '../common/StaticRouteMap';

export const OrdersMonitor: React.FC = () => {
  const { orders, advanceOrderStatus, cancelOrder, appConfig } = useTezload();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [inspectOrder, setInspectOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.pickup.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.dropoff.address.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4 font-sans">
      {/* Header */}
      <div className="bg-white border border-[#141414] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F27D26] border border-[#141414] text-black font-bold">
              <Package className="w-4 h-4" />
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-tight text-[#141414]">
              Orders Dispatch & Logistics Monitor
            </h2>
          </div>
          <p className="text-xs text-[#141414]/70 mt-1 max-w-2xl font-mono">
            Track order lifecycles from quote request, driver matching radar, GPS transit, to handoff and instant settlement.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-[#EAE8E4] border border-[#141414] text-[#141414] px-3 py-1 font-mono font-bold uppercase">
            Total Pipeline: {orders.length} orders
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-[#141414] p-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search order #, customer, route..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#EAE8E4] border border-[#141414] pl-8 pr-3 py-1.5 text-xs font-mono focus:outline-none focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {['all', 'searching_driver', 'in_transit', 'completed', 'cancelled'].map(st => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 text-xs font-mono uppercase font-bold border transition-colors ${
                statusFilter === st
                  ? 'bg-[#141414] text-white border-[#141414]'
                  : 'bg-[#EAE8E4] text-[#141414] hover:bg-white border-[#141414]'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-[#141414] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#EAE8E4] border-b border-[#141414] text-[10px] uppercase font-mono font-bold">
              <tr>
                <th className="py-2.5 px-3">Order #</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Route & Cargo</th>
                <th className="py-2.5 px-3">Vehicle / Driver</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map(order => {
                return (
                  <tr key={order.id} className="hover:bg-[#F2F2F2] transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold">
                      {order.orderNumber}
                      <div className="text-[9px] text-slate-500 font-normal">
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>

                    <td className="py-2.5 px-3">
                      <div className="font-bold text-xs">{order.userName}</div>
                      <div className="text-[10px] text-slate-600 font-mono">{order.userPhone}</div>
                    </td>

                    <td className="py-2.5 px-3 max-w-xs">
                      <div className="truncate text-xs font-semibold">
                        📍 {order.pickup.address}
                      </div>
                      <div className="truncate text-slate-600 text-[10px]">
                        🏁 {order.dropoff.address}
                      </div>
                      <div className="text-[9px] text-[#141414] font-mono mt-0.5 font-bold">
                        📦 {order.cargo.description} ({order.cargo.weightKg}kg) • {order.loadersCount} Movers
                      </div>
                    </td>

                    <td className="py-2.5 px-3">
                      <div className="font-bold text-xs uppercase font-mono">{order.vehicleTypeName}</div>
                      <div className="text-[10px] font-mono">
                        {order.driverName ? (
                          <span className="text-emerald-700 font-bold">{order.driverName} ({order.driverPlate})</span>
                        ) : (
                          <span className="text-[#F27D26] italic font-bold">RADAR MATCHING...</span>
                        )}
                      </div>
                    </td>

                    <td className="py-2.5 px-3">
                      <div className="font-bold text-xs font-mono">
                        {order.pricing.totalAmount.toLocaleString()} {appConfig.currency}
                      </div>
                      <div className="text-[9px] uppercase font-mono font-bold opacity-60">
                        {order.paymentMethod} • {order.paymentStatus}
                      </div>
                    </td>

                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase border ${
                        order.status === 'completed' ? 'bg-emerald-100 text-emerald-900 border-emerald-300' :
                        order.status === 'in_transit' ? 'bg-blue-100 text-blue-900 border-blue-300' :
                        order.status === 'searching_driver' ? 'bg-amber-100 text-amber-900 border-amber-300' :
                        'bg-gray-100 text-gray-800 border-gray-300'
                      }`}>
                        {order.status.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => setInspectOrder(order)}
                        className="px-2.5 py-1 bg-[#141414] text-white hover:bg-[#F27D26] hover:text-black text-[10px] font-mono uppercase font-bold border border-black transition-colors"
                      >
                        INSPECT
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect Modal */}
      {inspectOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#141414] p-5 max-w-lg w-full shadow-2xl space-y-3 animate-scaleUp">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <div>
                <h3 className="font-bold text-sm uppercase">Order Details #{inspectOrder.orderNumber}</h3>
                <p className="text-[10px] text-slate-600 font-mono">Created {new Date(inspectOrder.createdAt).toLocaleString()}</p>
              </div>
              <button 
                type="button"
                onClick={() => setInspectOrder(null)}
                className="text-black font-mono font-bold text-xs px-2 py-1 bg-[#EAE8E4] border border-[#141414] hover:bg-black hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Static Route Map */}
            <StaticRouteMap 
              pickup={inspectOrder.pickup}
              dropoff={inspectOrder.dropoff}
              distanceKm={inspectOrder.distanceKm}
              orderNumber={inspectOrder.orderNumber}
              heightClass="h-40"
            />

            {/* Route */}
            <div className="bg-[#EAE8E4] p-3 border border-[#141414] space-y-1.5 text-xs font-mono">
              <div>
                <span className="font-bold block text-[10px] opacity-60">PICKUP</span>
                <p className="font-bold">{inspectOrder.pickup.address}</p>
                {inspectOrder.pickup.landmark && <p className="text-[10px] text-slate-600">Landmark: {inspectOrder.pickup.landmark}</p>}
              </div>
              <div className="pt-1.5 border-t border-black/10">
                <span className="font-bold block text-[10px] opacity-60">DROPOFF</span>
                <p className="font-bold">{inspectOrder.dropoff.address}</p>
                {inspectOrder.dropoff.landmark && <p className="text-[10px] text-slate-600">Landmark: {inspectOrder.dropoff.landmark}</p>}
              </div>
            </div>

            {/* Pricing breakdown */}
            <div className="bg-[#141414] text-white p-3 border border-[#141414] space-y-1 text-xs font-mono">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Base Tariff:</span>
                <span>{inspectOrder.pricing.baseFare.toLocaleString()} {appConfig.currency}</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Distance ({inspectOrder.distanceKm} km):</span>
                <span>{inspectOrder.pricing.distanceFee.toLocaleString()} {appConfig.currency}</span>
              </div>
              {inspectOrder.pricing.loaderFee > 0 && (
                <div className="flex justify-between text-[#F27D26] text-[11px]">
                  <span>Yukchi Movers ({inspectOrder.loadersCount}p):</span>
                  <span>+{inspectOrder.pricing.loaderFee.toLocaleString()} {appConfig.currency}</span>
                </div>
              )}
              <div className="pt-1.5 border-t border-white/20 flex justify-between font-bold text-xs text-white">
                <span>Total Amount:</span>
                <span className="text-[#F27D26] text-sm">{inspectOrder.pricing.totalAmount.toLocaleString()} {appConfig.currency}</span>
              </div>
            </div>

            {/* Quick Admin Override Actions */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] uppercase font-mono font-bold opacity-60">Dispatch Override Controls:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    advanceOrderStatus(inspectOrder.id);
                    setInspectOrder(null);
                  }}
                  className="flex-1 py-2 bg-[#141414] text-white hover:bg-[#F27D26] hover:text-black font-mono font-bold text-xs uppercase border border-black transition-colors"
                >
                  Advance Status Stepper →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    cancelOrder(inspectOrder.id, 'Admin intervention');
                    setInspectOrder(null);
                  }}
                  className="px-4 py-2 bg-[#EAE8E4] border border-[#141414] text-black hover:bg-rose-600 hover:text-white font-mono font-bold text-xs uppercase transition-colors"
                >
                  Cancel Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
