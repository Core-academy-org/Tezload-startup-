import React, { useState } from 'react';
import { Folder, File, ChevronRight, ChevronDown, Layout, Smartphone, Server } from 'lucide-react';

export const DirectoryStructureViewer: React.FC = () => {
  const [activeView, setActiveView] = useState<'nextjs' | 'flutter' | 'react_native'>('nextjs');

  const nextJsStructure = `tezload-admin-nextjs/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── cms/
│   │   │   └── page.tsx              # Server-Driven UI Dynamic Branding Editor
│   │   ├── pricing/
│   │   │   └── page.tsx              # Base fare, per km, Yukchi fee engine
│   │   ├── fleet/
│   │   │   └── page.tsx              # Live Map & GPS Telemetry radar
│   │   ├── drivers/
│   │   │   ├── [id]/page.tsx         # Driver KYC document audit & verification
│   │   │   └── page.tsx
│   │   ├── orders/
│   │   │   ├── [id]/page.tsx         # Live route tracking & status stepper
│   │   │   └── page.tsx
│   │   ├── financials/
│   │   │   └── page.tsx              # Click/Payme reconciliation & GMV
│   │   ├── layout.tsx
│   │   └── page.tsx                  # Executive dashboard metrics
│   ├── api/
│   │   ├── app-config/route.ts       # Public SDUI endpoint for mobile clients
│   │   ├── webhooks/
│   │   │   ├── click/route.ts        # Click.uz payment IPN webhook
│   │   │   └── payme/route.ts        # Payme payment merchant webhook
│   │   └── dispatch/
│   │       └── notify-driver/route.ts# Firebase FCM push dispatcher
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── cms/                          # Color pickers, banner uploaders
│   ├── map/                          # Mapbox / Leaflet / Vector radar
│   ├── ui/                           # Radix / Tailwind UI primitives
│   └── sidebar.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts                 # Browser client
│   │   └── server.ts                 # Server action & RLS authenticated client
│   ├── firebase/
│   │   ├── admin.ts                  # FCM push notification dispatcher
│   │   └── realtime.ts               # RTDB GPS stream handler
│   └── utils.ts
├── types/                            # TypeScript interfaces
├── .env.example
├── next.config.mjs
└── package.json`;

  const flutterStructure = `tezload_mobile_flutter/
├── lib/
│   ├── main.dart                     # App entry point & SDUI Theme injector
│   ├── core/
│   │   ├── theme/
│   │   │   ├── dynamic_theme.dart    # Re-builds ThemeData from Supabase config
│   │   │   └── app_colors.dart
│   │   ├── network/
│   │   │   ├── supabase_client.dart  # Supabase Auth (OTP) & Postgres queries
│   │   │   └── firebase_service.dart # Realtime Database GPS & FCM messaging
│   │   └── constants/
│   ├── features/
│   │   ├── splash/
│   │   │   └── view/splash_screen.dart # Fetches app_config before rendering UI
│   │   ├── booking/                  # User App: Order & Cargo creation
│   │   │   ├── bloc/booking_bloc.dart
│   │   │   ├── models/order_model.dart
│   │   │   ├── widgets/vehicle_card.dart
│   │   │   └── views/booking_view.dart
│   │   ├── tracking/                 # Live GPS order tracking screen
│   │   │   ├── bloc/tracking_bloc.dart
│   │   │   └── views/live_tracking_screen.dart
│   │   ├── driver_radar/             # Driver App: Incoming orders sweep
│   │   │   ├── bloc/radar_bloc.dart
│   │   │   ├── views/radar_screen.dart
│   │   │   └── widgets/order_incoming_dialog.dart
│   │   ├── driver_trip/              # Driver App: Turn-by-turn workflow HUD
│   │   │   └── views/active_trip_view.dart
│   │   ├── wallet/                   # Driver earnings & instant payout
│   │   │   └── views/wallet_screen.dart
│   │   └── kyc/                      # Document upload (License, Tex-Pasport)
│   │       └── views/kyc_upload_screen.dart
│   └── config/
│       └── sdui_provider.dart        # Riverpod / Provider for dynamic branding
├── assets/
├── pubspec.yaml
└── android/app/build.gradle`;

  const reactNativeStructure = `tezload-mobile-react-native/
├── src/
│   ├── App.tsx                       # Entry point wrapped with DynamicConfigProvider
│   ├── navigation/
│   │   ├── AppNavigator.tsx
│   │   ├── UserStack.tsx
│   │   └── DriverStack.tsx
│   ├── context/
│   │   └── DynamicConfigContext.tsx  # Polls & subscribes to app_config table
│   ├── services/
│   │   ├── supabase.ts               # Supabase JS SDK instance
│   │   └── firebase.ts               # @react-native-firebase/database (GPS)
│   ├── screens/
│   │   ├── user/
│   │   │   ├── BookingScreen.tsx
│   │   │   ├── VehicleSelectScreen.tsx
│   │   │   └── LiveTrackingScreen.tsx
│   │   └── driver/
│   │       ├── RadarScreen.tsx
│   │       ├── ActiveTripHUD.tsx
│   │       ├── WalletScreen.tsx
│   │       └── KYCDocumentsScreen.tsx
│   ├── components/
│   │   ├── DynamicHeader.tsx         # Uses server-driven primary color
│   │   ├── VehicleItem.tsx
│   │   └── MapRadar.tsx
│   └── theme/
│       └── dynamicColors.ts
├── package.json
└── app.json`;

  return (
    <div className="space-y-4">
      {/* Selector bar */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
            <Layout className="w-4 h-4 text-emerald-400" />
            Production Directory Layouts
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Modular enterprise structures for the Next.js 14 Super Admin and Mobile Apps.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveView('nextjs')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeView === 'nextjs' ? 'bg-slate-800 text-emerald-400 border border-slate-700' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Next.js 14 Admin
          </button>
          <button
            type="button"
            onClick={() => setActiveView('flutter')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeView === 'flutter' ? 'bg-slate-800 text-blue-400 border border-slate-700' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Flutter Mobile
          </button>
          <button
            type="button"
            onClick={() => setActiveView('react_native')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeView === 'react_native' ? 'bg-slate-800 text-purple-400 border border-slate-700' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            React Native
          </button>
        </div>
      </div>

      {/* Directory Code Tree */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-2xl overflow-hidden">
        <pre className="font-mono text-xs text-slate-300 overflow-x-auto max-h-[500px] leading-relaxed">
          {activeView === 'nextjs' && nextJsStructure}
          {activeView === 'flutter' && flutterStructure}
          {activeView === 'react_native' && reactNativeStructure}
        </pre>
      </div>
    </div>
  );
};
