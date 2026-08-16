import React, { useState } from 'react';
import { Database, Copy, Check, Table, ShieldCheck, Key, Code } from 'lucide-react';

export const SupabaseSchemaViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const sqlSchema = `-- ==============================================================================
-- TEZLOAD LOGISTICS PLATFORM - PRODUCTION SUPABASE POSTGRESQL SCHEMA
-- Includes RLS (Row-Level Security), PostGIS Geolocation, and Realtime Triggers
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- 2. ENUMS
CREATE TYPE user_role AS ENUM ('customer', 'driver', 'dispatcher', 'super_admin');
CREATE TYPE vehicle_category AS ENUM ('mini', 'medium', 'heavy');
CREATE TYPE kyc_status AS ENUM ('pending', 'verified', 'rejected', 'suspended');
CREATE TYPE order_status AS ENUM (
  'created', 
  'searching_driver', 
  'driver_assigned', 
  'arrived_pickup', 
  'cargo_loaded', 
  'in_transit', 
  'arrived_dropoff', 
  'completed', 
  'cancelled'
);
CREATE TYPE payment_gateway AS ENUM ('click', 'payme', 'cash', 'corporate_invoice');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'refunded', 'failed');

-- 3. APP_CONFIG (Server-Driven UI Dynamic Branding & Remote Config)
CREATE TABLE public.app_config (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  app_name VARCHAR(100) NOT NULL DEFAULT 'Tezload',
  slogan VARCHAR(255) NOT NULL DEFAULT 'Instant Heavy & Light Cargo Logistics',
  primary_color VARCHAR(7) NOT NULL DEFAULT '#059669',
  secondary_color VARCHAR(7) NOT NULL DEFAULT '#0F172A',
  accent_color VARCHAR(7) NOT NULL DEFAULT '#F59E0B',
  logo_url TEXT DEFAULT '',
  support_phone VARCHAR(50) DEFAULT '+998 71 200 88 00',
  support_email VARCHAR(100) DEFAULT 'support@tezload.uz',
  currency VARCHAR(10) DEFAULT 'UZS',
  about_us_text TEXT,
  terms_of_service_text TEXT,
  server_driven_banner_url TEXT,
  enable_loader_service BOOLEAN DEFAULT TRUE,
  enable_scheduled_orders BOOLEAN DEFAULT TRUE,
  enable_intercity_routes BOOLEAN DEFAULT TRUE,
  enable_payme BOOLEAN DEFAULT TRUE,
  enable_click BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. PROFILES (Users, Drivers, Super Admins)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'customer',
  full_name VARCHAR(150) NOT NULL,
  phone_number VARCHAR(30) NOT NULL UNIQUE,
  avatar_url TEXT,
  rating NUMERIC(3, 2) DEFAULT 5.00,
  total_completed_trips INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. VEHICLE_TYPES (Dynamic Cargo Classes: Labo, Damas, Porter, Isuzu, Truck)
CREATE TABLE public.vehicle_types (
  id VARCHAR(50) PRIMARY KEY, -- 'labo', 'damas', 'porter', 'isuzu', 'heavy_truck'
  name VARCHAR(100) NOT NULL,
  category vehicle_category NOT NULL,
  capacity_kg INT NOT NULL,
  volume_m3 NUMERIC(5,2) NOT NULL,
  dimensions VARCHAR(100) NOT NULL,
  base_fare NUMERIC(12,2) NOT NULL,
  per_km_rate NUMERIC(12,2) NOT NULL,
  popular_for TEXT,
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE
);

-- 6. DRIVER_DETAILS & KYC DOCUMENTS
CREATE TABLE public.driver_details (
  id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  vehicle_type_id VARCHAR(50) REFERENCES public.vehicle_types(id),
  plate_number VARCHAR(20) NOT NULL UNIQUE,
  license_number VARCHAR(50) NOT NULL,
  tech_passport_number VARCHAR(50) NOT NULL,
  insurance_policy_number VARCHAR(50),
  kyc_status kyc_status NOT NULL DEFAULT 'pending',
  is_online BOOLEAN DEFAULT FALSE,
  current_location GEOGRAPHY(POINT, 4326),
  heading NUMERIC(5,2) DEFAULT 0,
  wallet_balance NUMERIC(14,2) DEFAULT 0.00,
  today_earnings NUMERIC(14,2) DEFAULT 0.00,
  verified_at TIMESTAMPTZ,
  verified_by UUID REFERENCES public.profiles(id)
);

-- 7. ORDERS
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number VARCHAR(30) NOT NULL UNIQUE,
  customer_id UUID NOT NULL REFERENCES public.profiles(id),
  driver_id UUID REFERENCES public.profiles(id),
  vehicle_type_id VARCHAR(50) NOT NULL REFERENCES public.vehicle_types(id),
  status order_status NOT NULL DEFAULT 'created',
  
  -- Pickup & Dropoff Geometry
  pickup_address TEXT NOT NULL,
  pickup_landmark TEXT,
  pickup_location GEOGRAPHY(POINT, 4326) NOT NULL,
  
  dropoff_address TEXT NOT NULL,
  dropoff_landmark TEXT,
  dropoff_location GEOGRAPHY(POINT, 4326) NOT NULL,
  
  distance_km NUMERIC(6,2) NOT NULL,
  estimated_minutes INT NOT NULL,
  
  -- Loaders / Yukchi Configuration
  loaders_count INT NOT NULL DEFAULT 0,
  floor_pickup INT NOT NULL DEFAULT 1,
  floor_dropoff INT NOT NULL DEFAULT 1,
  
  -- Financials
  base_fare NUMERIC(12,2) NOT NULL,
  distance_fee NUMERIC(12,2) NOT NULL,
  loader_fee NUMERIC(12,2) DEFAULT 0.00,
  stairs_fee NUMERIC(12,2) DEFAULT 0.00,
  surge_multiplier NUMERIC(3,2) DEFAULT 1.00,
  total_amount NUMERIC(12,2) NOT NULL,
  platform_commission NUMERIC(12,2) NOT NULL,
  driver_earnings NUMERIC(12,2) NOT NULL,
  
  payment_gateway payment_gateway NOT NULL DEFAULT 'click',
  payment_status payment_status NOT NULL DEFAULT 'pending',
  
  user_rating INT CHECK (user_rating BETWEEN 1 AND 5),
  user_comment TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- 8. ORDER_ITEMS (Cargo Specifications)
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  category VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  weight_kg NUMERIC(8,2) NOT NULL,
  volume_m3 NUMERIC(6,2),
  needs_packing BOOLEAN DEFAULT FALSE,
  photo_urls TEXT[]
);

-- 9. TRANSACTIONS (Click / Payme / Wallet Ledger)
CREATE TABLE public.transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES public.orders(id),
  driver_id UUID REFERENCES public.profiles(id),
  type VARCHAR(50) NOT NULL, -- 'order_payment', 'commission_deduction', 'driver_payout'
  amount NUMERIC(14,2) NOT NULL,
  gateway payment_gateway NOT NULL,
  gateway_reference_id VARCHAR(100),
  status VARCHAR(30) NOT NULL DEFAULT 'successful',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. INDEXES & SPATIAL QUERIES
CREATE INDEX idx_drivers_geo ON public.driver_details USING GIST (current_location);
CREATE INDEX idx_orders_customer ON public.orders (customer_id);
CREATE INDEX idx_orders_driver ON public.orders (driver_id);
CREATE INDEX idx_orders_status ON public.orders (status);

-- 11. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.app_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.driver_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- App Config: Public Read, Super Admin Write
CREATE POLICY "Public read app_config" ON public.app_config FOR SELECT USING (true);
CREATE POLICY "Super admin update app_config" ON public.app_config FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'super_admin')
);

-- Orders: Customer can view their own, Driver can view assigned, Super Admin can view all
CREATE POLICY "Customer can view own orders" ON public.orders FOR SELECT USING (
  customer_id = auth.uid() OR driver_id = auth.uid() OR 
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('super_admin', 'dispatcher'))
);
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sqlSchema);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-400" />
            Supabase PostgreSQL Production Schema & RLS Policies
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Tables: profiles, vehicle_types, driver_details, orders, order_items, transactions, app_config with PostGIS indexes.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied SQL!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Full SQL Script
            </>
          )}
        </button>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 overflow-hidden shadow-2xl">
        <pre className="font-mono text-xs text-emerald-300 overflow-x-auto max-h-[540px] leading-relaxed select-all">
          {sqlSchema}
        </pre>
      </div>
    </div>
  );
};
