import React, { useState } from 'react';
import { 
  Palette, 
  Sparkles, 
  Save, 
  RotateCcw, 
  Smartphone, 
  Check, 
  Code, 
  Sliders, 
  CheckCircle2, 
  Image as ImageIcon,
  Phone,
  FileText,
  ToggleLeft,
  ToggleRight,
  HelpCircle
} from 'lucide-react';
import { useTezload } from '../../context/TezloadContext';
import { AppConfig } from '../../types';

export const DynamicBrandingCMS: React.FC = () => {
  const { appConfig, updateAppConfig, resetAppConfig } = useTezload();
  const [formData, setFormData] = useState<AppConfig>(appConfig);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showJsonInspector, setShowJsonInspector] = useState(false);

  // Preset themes
  const colorPresets = [
    { name: 'Safety Orange (High Density)', primary: '#F27D26', secondary: '#141414', accent: '#10B981' },
    { name: 'Emerald Logistics', primary: '#059669', secondary: '#141414', accent: '#F59E0B' },
    { name: 'Industrial Navy & Cyan', primary: '#0284C7', secondary: '#0F172A', accent: '#F97316' },
    { name: 'Tezload Crimson Fast', primary: '#DC2626', secondary: '#141414', accent: '#FBBF24' },
    { name: 'Monochrome Tactical', primary: '#141414', secondary: '#FFFFFF', accent: '#F27D26' },
  ];

  const handleChange = (field: keyof AppConfig, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateAppConfig(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const applyPreset = (preset: { primary: string; secondary: string; accent: string }) => {
    setFormData(prev => ({
      ...prev,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent,
    }));
  };

  return (
    <div className="space-y-4 font-sans">
      {/* Header Banner */}
      <div className="bg-white border border-[#141414] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F27D26] border border-[#141414] text-black font-bold">
              <Palette className="w-4 h-4" />
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-tight text-[#141414]">
              Dynamic Branding & Server-Driven UI (CMS)
            </h2>
          </div>
          <p className="text-xs text-[#141414]/70 mt-1 max-w-2xl font-mono">
            Directly update mobile branding tokens (App Name, Colors, Banners, Slogans, Feature Flags) without triggering App Store or Play Store releases.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowJsonInspector(!showJsonInspector)}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-[#141414] bg-[#EAE8E4] hover:bg-white text-black text-xs font-mono font-bold uppercase transition-colors"
          >
            <Code className="w-3.5 h-3.5" />
            {showJsonInspector ? 'HIDE JSON' : 'VIEW SDUI JSON'}
          </button>
          <button
            type="button"
            onClick={resetAppConfig}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-[#141414] bg-[#EAE8E4] hover:bg-white text-black text-xs font-mono font-bold uppercase transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            RESET
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2 font-mono font-bold text-xs uppercase text-white shadow-none transition-all duration-150 border border-black hover:opacity-90 active:scale-95"
            style={{ backgroundColor: formData.primaryColor }}
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                PUBLISHED LIVE!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                PUSH LIVE UPDATE
              </>
            )}
          </button>
        </div>
      </div>

      {/* JSON Contract Inspector (Collapsible) */}
      {showJsonInspector && (
        <div className="bg-[#141414] text-white border border-[#141414] p-4 animate-fadeIn">
          <div className="flex items-center justify-between pb-2 border-b border-white/20">
            <span className="font-mono text-xs text-[#F27D26] font-bold">GET /api/v1/app-config (Supabase SDUI Contract)</span>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 font-mono">200 OK</span>
          </div>
          <pre className="mt-2 p-3 bg-black font-mono text-xs text-emerald-400 overflow-x-auto max-h-60 border border-white/10">
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      )}

      {/* Main Grid: Form Controls vs Live Mobile Mini-Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left 2 Columns: Settings Controls */}
        <div className="lg:col-span-2 space-y-4">

          {/* Theme & Color Matrix */}
          <div className="bg-white border border-[#141414] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#141414] pb-2">
              <h3 className="font-bold uppercase tracking-wider text-xs flex items-center gap-2">
                <Palette className="w-3.5 h-3.5 text-[#F27D26]" />
                Brand Color Palette (Dynamic Hex Engine)
              </h3>
              <span className="text-[10px] font-mono opacity-60 uppercase">Realtime CSS & Flutter ThemeData</span>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-1.5">
              {colorPresets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border border-[#141414] bg-[#EAE8E4] hover:bg-white transition-colors"
                >
                  <span className="w-2.5 h-2.5 border border-black" style={{ backgroundColor: preset.primary }} />
                  {preset.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {/* Primary Color */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-700 flex justify-between">
                  <span>Primary Color</span>
                  <span>{formData.primaryColor}</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => handleChange('primaryColor', e.target.value)}
                    className="w-8 h-8 cursor-pointer border border-[#141414] p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) => handleChange('primaryColor', e.target.value)}
                    className="w-full bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono uppercase focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              {/* Secondary Color */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-700 flex justify-between">
                  <span>Secondary Color</span>
                  <span>{formData.secondaryColor}</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={formData.secondaryColor}
                    onChange={(e) => handleChange('secondaryColor', e.target.value)}
                    className="w-8 h-8 cursor-pointer border border-[#141414] p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={formData.secondaryColor}
                    onChange={(e) => handleChange('secondaryColor', e.target.value)}
                    className="w-full bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono uppercase focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              {/* Accent Color */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-700 flex justify-between">
                  <span>Accent Color</span>
                  <span>{formData.accentColor}</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={formData.accentColor}
                    onChange={(e) => handleChange('accentColor', e.target.value)}
                    className="w-8 h-8 cursor-pointer border border-[#141414] p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={formData.accentColor}
                    onChange={(e) => handleChange('accentColor', e.target.value)}
                    className="w-full bg-[#EAE8E4] border border-[#141414] px-2 py-1 text-xs font-mono uppercase focus:outline-none focus:bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* App Titles & Marketing Copy */}
          <div className="bg-white border border-[#141414] p-5 space-y-3">
            <h3 className="font-bold uppercase tracking-wider text-xs flex items-center gap-2 border-b border-[#141414] pb-2">
              <FileText className="w-3.5 h-3.5 text-[#F27D26]" />
              App Branding, Slogans & Support Contacts
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold text-slate-700">App Name / Brand Title</label>
                <input
                  type="text"
                  value={formData.appName}
                  onChange={(e) => handleChange('appName', e.target.value)}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-1.5 text-xs font-bold focus:outline-none focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold text-slate-700">Default Currency</label>
                <input
                  type="text"
                  value={formData.currency}
                  onChange={(e) => handleChange('currency', e.target.value)}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-1.5 text-xs font-mono focus:outline-none focus:bg-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono font-bold text-slate-700">Active Slogan / Tagline</label>
              <input
                type="text"
                value={formData.slogan}
                onChange={(e) => handleChange('slogan', e.target.value)}
                className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-1.5 text-xs focus:outline-none focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold text-slate-700">Support Hotline Phone</label>
                <input
                  type="text"
                  value={formData.supportPhone}
                  onChange={(e) => handleChange('supportPhone', e.target.value)}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-1.5 text-xs font-mono focus:outline-none focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold text-slate-700">Support Email</label>
                <input
                  type="email"
                  value={formData.supportEmail}
                  onChange={(e) => handleChange('supportEmail', e.target.value)}
                  className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-1.5 text-xs font-mono focus:outline-none focus:bg-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono font-bold text-slate-700">Server-Driven Promo Banner URL</label>
              <input
                type="text"
                value={formData.serverDrivenBannerUrl}
                onChange={(e) => handleChange('serverDrivenBannerUrl', e.target.value)}
                className="w-full bg-[#EAE8E4] border border-[#141414] px-3 py-1.5 text-xs font-mono focus:outline-none focus:bg-white"
              />
            </div>
          </div>

          {/* Dynamic Feature Toggles */}
          <div className="bg-white border border-[#141414] p-5 space-y-3">
            <h3 className="font-bold uppercase tracking-wider text-xs flex items-center gap-2 border-b border-[#141414] pb-2">
              <Sliders className="w-3.5 h-3.5 text-[#F27D26]" />
              Dynamic Feature Flags (Server-Driven Remote Controls)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Loader service */}
              <div className="flex items-center justify-between p-3 border border-[#141414] bg-[#EAE8E4]">
                <div>
                  <h4 className="text-xs font-bold">Yukchi / Loader Mover Service</h4>
                  <p className="text-[10px] text-slate-600 font-mono">Offer mover add-on in order flow</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleChange('enableLoaderService', !formData.enableLoaderService)}
                  className={`px-2 py-1 text-[10px] uppercase font-mono font-bold border border-black ${
                    formData.enableLoaderService ? 'bg-[#F27D26] text-black' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {formData.enableLoaderService ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>

              {/* Scheduled orders */}
              <div className="flex items-center justify-between p-3 border border-[#141414] bg-[#EAE8E4]">
                <div>
                  <h4 className="text-xs font-bold">Scheduled Advance Bookings</h4>
                  <p className="text-[10px] text-slate-600 font-mono">Allow booking freight in advance</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleChange('enableScheduledOrders', !formData.enableScheduledOrders)}
                  className={`px-2 py-1 text-[10px] uppercase font-mono font-bold border border-black ${
                    formData.enableScheduledOrders ? 'bg-[#F27D26] text-black' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {formData.enableScheduledOrders ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>

              {/* Click payment */}
              <div className="flex items-center justify-between p-3 border border-[#141414] bg-[#EAE8E4]">
                <div>
                  <h4 className="text-xs font-bold">Click.uz Gateway</h4>
                  <p className="text-[10px] text-slate-600 font-mono">Show Click checkout</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleChange('enableClick', !formData.enableClick)}
                  className={`px-2 py-1 text-[10px] uppercase font-mono font-bold border border-black ${
                    formData.enableClick ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {formData.enableClick ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>

              {/* Payme payment */}
              <div className="flex items-center justify-between p-3 border border-[#141414] bg-[#EAE8E4]">
                <div>
                  <h4 className="text-xs font-bold">Payme Gateway</h4>
                  <p className="text-[10px] text-slate-600 font-mono">Show Payme checkout</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleChange('enablePayme', !formData.enablePayme)}
                  className={`px-2 py-1 text-[10px] uppercase font-mono font-bold border border-black ${
                    formData.enablePayme ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {formData.enablePayme ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Right 1 Column: Live Simulated Mobile Preview */}
        <div className="space-y-4">
          <div className="bg-white border border-[#141414] p-4 sticky top-20">
            <div className="flex items-center justify-between pb-2 border-b border-[#141414]">
              <div className="flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#F27D26]" />
                <h4 className="font-bold text-xs uppercase font-mono">Live Mobile Device Mirror</h4>
              </div>
              <span className="text-[9px] font-mono uppercase bg-green-100 text-green-800 px-1 border border-green-300">STREAMING</span>
            </div>

            {/* Mobile Device Frame */}
            <div className="mt-3 mx-auto w-full max-w-[280px] bg-[#F2F2F2] border-2 border-[#141414] p-3 text-black space-y-2.5">
              {/* Dynamic Header */}
              <div 
                className="p-3 border border-black transition-colors duration-200 text-white"
                style={{ backgroundColor: formData.primaryColor }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-black text-xs uppercase tracking-tight">{formData.appName}</h5>
                    <p className="text-[9px] font-mono opacity-90 line-clamp-1">{formData.slogan}</p>
                  </div>
                  <span className="text-[9px] bg-black text-white px-1.5 py-0.5 font-mono font-bold">UZ</span>
                </div>
              </div>

              {/* Promo Banner */}
              <div className="relative border border-[#141414] h-20 overflow-hidden">
                <img src={formData.serverDrivenBannerUrl} alt="Banner" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1.5">
                  <span className="text-[9px] font-mono text-white bg-black px-1">
                    5 min Dispatch
                  </span>
                </div>
              </div>

              {/* Vehicle Options */}
              <div className="grid grid-cols-2 gap-1.5">
                <div className="p-1.5 bg-white border border-[#141414] text-center">
                  <div className="text-[9px] font-bold uppercase">Labo 700kg</div>
                  <div className="text-[8px] font-mono text-emerald-700">35,000 UZS</div>
                </div>
                <div className="p-1.5 bg-white border border-[#141414] text-center">
                  <div className="text-[9px] font-bold uppercase">Porter 1.5t</div>
                  <div className="text-[8px] font-mono text-emerald-700">65,000 UZS</div>
                </div>
              </div>

              {/* Loader Pill Feature Flag Check */}
              {formData.enableLoaderService && (
                <div className="p-1.5 bg-[#F27D26]/20 border border-[#141414] flex items-center justify-between text-[9px] font-mono">
                  <span className="font-bold">Yukchi Movers</span>
                  <span className="bg-[#F27D26] text-black font-bold px-1">Active</span>
                </div>
              )}

              {/* CTA Button */}
              <button
                type="button"
                className="w-full py-2 font-mono font-bold text-[10px] uppercase text-white border border-black shadow-none"
                style={{ backgroundColor: formData.primaryColor }}
              >
                Order Freight Now
              </button>
            </div>

            <div className="mt-3 p-2 bg-[#EAE8E4] border border-[#141414] text-[10px] font-mono">
              <span className="font-bold text-[#141414] block">Zero-Rebuild Architecture:</span>
              <p className="text-[9px] text-slate-600 mt-0.5">
                Mutations in Supabase table <code className="text-black font-bold">app_config</code> broadcast via Postgres Changes Channel to all active clients.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
