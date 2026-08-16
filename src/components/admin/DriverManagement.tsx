import React, { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Phone, 
  Star, 
  Truck, 
  Search, 
  Filter,
  Eye,
  Plus
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { DriverProfile } from '../../types';

export const DriverManagement: React.FC = () => {
  const { drivers, verifyDriverKYC, appConfig } = useTezload();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'verified' | 'pending' | 'rejected'>('all');

  const filtered = drivers.filter(d => {
    const matchesSearch = d.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.phone.includes(searchTerm) ||
      d.plateNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || d.verificationStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4 font-sans">
      {/* Header */}
      <div className="bg-white border border-[#141414] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F27D26] border border-[#141414] text-black font-bold">
              <Users className="w-4 h-4" />
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-tight text-[#141414]">
              Driver & Partner Verification (KYC Hub)
            </h2>
          </div>
          <p className="text-xs text-[#141414]/70 mt-1 max-w-2xl font-mono">
            Audit driver identities, vehicle registration cards (Tex-Pasport), licenses, and insurance policies.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-[#F27D26] border border-[#141414] text-black px-3 py-1 font-mono font-bold uppercase">
            Pending Audit: {drivers.filter(d => d.verificationStatus === 'pending').length}
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-[#141414] p-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search driver, phone, license plate..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#EAE8E4] border border-[#141414] pl-8 pr-3 py-1.5 text-xs font-mono focus:outline-none focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1 w-full sm:w-auto">
          {(['all', 'pending', 'verified', 'rejected'] as const).map(st => (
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
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Drivers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(driver => {
          const isPending = driver.verificationStatus === 'pending';
          const isVerified = driver.verificationStatus === 'verified';

          return (
            <div 
              key={driver.id} 
              className="bg-white border border-[#141414] p-4 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img src={driver.avatar} alt={driver.fullName} className="w-12 h-12 object-cover border border-[#141414]" />
                  <div>
                    <h3 className="font-bold text-xs uppercase">{driver.fullName}</h3>
                    <p className="text-[10px] text-slate-600 font-mono">{driver.phone}</p>
                    <span className="text-[9px] font-mono font-bold bg-[#EAE8E4] px-1.5 py-0.2 border border-[#141414] mt-0.5 inline-block">
                      {driver.plateNumber}
                    </span>
                  </div>
                </div>

                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 uppercase border ${
                  isVerified ? 'bg-emerald-100 text-emerald-900 border-emerald-300' :
                  isPending ? 'bg-amber-100 text-amber-900 border-amber-300 animate-pulse' :
                  'bg-rose-100 text-rose-900 border-rose-300'
                }`}>
                  {driver.verificationStatus}
                </span>
              </div>

              {/* Specs & Performance */}
              <div className="grid grid-cols-3 gap-1.5 text-center text-xs bg-[#EAE8E4] p-2 border border-[#141414] font-mono">
                <div>
                  <span className="text-[8px] uppercase opacity-60 block">Vehicle</span>
                  <p className="font-bold text-[10px] truncate">{driver.vehicleType}</p>
                </div>
                <div>
                  <span className="text-[8px] uppercase opacity-60 block">Rating</span>
                  <p className="font-bold text-[10px]">⭐ {driver.rating}</p>
                </div>
                <div>
                  <span className="text-[8px] uppercase opacity-60 block">Trips</span>
                  <p className="font-bold text-[10px]">{driver.totalTrips}</p>
                </div>
              </div>

              {/* KYC Document Badges */}
              <div className="space-y-1 text-[10px] font-mono">
                <div className="flex items-center justify-between">
                  <span className="opacity-60">Driver License:</span>
                  <span className="font-bold">{driver.documents.driversLicense}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-60">Tex-Pasport:</span>
                  <span className="font-bold">{driver.documents.techPassport}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-[#141414] flex items-center gap-2">
                {isPending ? (
                  <>
                    <button
                      type="button"
                      onClick={() => verifyDriverKYC(driver.id, 'verified')}
                      className="flex-1 py-1.5 bg-[#141414] hover:bg-[#F27D26] hover:text-black text-white font-mono font-bold text-xs uppercase flex items-center justify-center gap-1 border border-black transition-colors"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      APPROVE KYC
                    </button>
                    <button
                      type="button"
                      onClick={() => verifyDriverKYC(driver.id, 'rejected')}
                      className="px-3 py-1.5 bg-[#EAE8E4] hover:bg-rose-600 hover:text-white border border-[#141414] text-black font-mono font-bold text-xs uppercase transition-colors"
                    >
                      REJECT
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => verifyDriverKYC(driver.id, isVerified ? 'rejected' : 'verified')}
                    className={`w-full py-1.5 text-xs font-mono font-bold uppercase border border-black transition-colors ${
                      isVerified
                        ? 'bg-[#EAE8E4] text-[#141414] hover:bg-[#141414] hover:text-white'
                        : 'bg-[#141414] text-white hover:bg-[#F27D26] hover:text-black'
                    }`}
                  >
                    {isVerified ? 'REVOKE / SUSPEND' : 'RE-VERIFY DRIVER'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
