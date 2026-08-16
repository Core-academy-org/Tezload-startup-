import React, { useState } from 'react';
import { Sparkles, Code, Check, Copy, Smartphone, Layers, Cpu } from 'lucide-react';

export const ServerDrivenUIDoc: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const flutterCode = `// lib/core/theme/dynamic_config_provider.dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class AppConfigModel {
  final String appName;
  final String slogan;
  final Color primaryColor;
  final String logoUrl;
  final bool enableLoaderService;

  AppConfigModel({
    required this.appName,
    required this.slogan,
    required this.primaryColor,
    required this.logoUrl,
    required this.enableLoaderService,
  });

  factory AppConfigModel.fromMap(Map<String, dynamic> map) {
    return AppConfigModel(
      appName: map['app_name'] ?? 'Tezload',
      slogan: map['slogan'] ?? 'Instant Freight Logistics',
      primaryColor: _hexToColor(map['primary_color'] ?? '#059669'),
      logoUrl: map['logo_url'] ?? '',
      enableLoaderService: map['enable_loader_service'] ?? true,
    );
  }

  static Color _hexToColor(String hex) {
    final buffer = StringBuffer();
    if (hex.length == 7) buffer.write('ff');
    buffer.write(hex.replaceFirst('#', ''));
    return Color(int.parse(buffer.toString(), radix: 16));
  }
}

// StreamProvider that listens to real-time changes in Supabase 'app_config' table
final appConfigStreamProvider = StreamProvider<AppConfigModel>((ref) {
  final supabase = Supabase.instance.client;
  
  return supabase
      .from('app_config')
      .stream(primaryKey: ['id'])
      .map((event) => AppConfigModel.fromMap(event.first));
});

// Root App Widget consuming the Server-Driven UI Config
class TezloadApp extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final configAsync = ref.watch(appConfigStreamProvider);

    return configAsync.when(
      data: (config) => MaterialApp(
        title: config.appName,
        theme: ThemeData(
          primaryColor: config.primaryColor,
          colorScheme: ColorScheme.fromSeed(
            seedColor: config.primaryColor,
            primary: config.primaryColor,
          ),
          useMaterial3: true,
        ),
        home: SplashScreen(config: config),
      ),
      loading: () => const MaterialApp(home: Scaffold(body: Center(child: CircularProgressIndicator()))),
      error: (err, stack) => MaterialApp(home: Scaffold(body: Center(child: Text('Config Load Error')))),
    );
  }
}`;

  const reactNativeCode = `// src/context/DynamicConfigContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../services/supabase';

export interface DynamicAppConfig {
  appName: string;
  slogan: string;
  primaryColor: string;
  logoUrl: string;
  enableLoaderService: boolean;
  currency: string;
}

const DynamicConfigContext = createContext<DynamicAppConfig | null>(null);

export const DynamicConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<DynamicAppConfig>({
    appName: 'Tezload',
    slogan: 'Instant Heavy & Light Cargo Logistics',
    primaryColor: '#059669',
    logoUrl: '',
    enableLoaderService: true,
    currency: 'UZS',
  });

  useEffect(() => {
    // 1. Initial Fetch from Supabase
    const fetchConfig = async () => {
      const { data } = await supabase.from('app_config').select('*').single();
      if (data) {
        setConfig({
          appName: data.app_name,
          slogan: data.slogan,
          primaryColor: data.primary_color,
          logoUrl: data.logo_url,
          enableLoaderService: data.enable_loader_service,
          currency: data.currency,
        });
      }
    };
    fetchConfig();

    // 2. Realtime WebSocket Subscription for Live Branding Sync
    const channel = supabase
      .channel('public:app_config')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'app_config' }, (payload) => {
        const d = payload.new;
        setConfig({
          appName: d.app_name,
          slogan: d.slogan,
          primaryColor: d.primary_color,
          logoUrl: d.logo_url,
          enableLoaderService: d.enable_loader_service,
          currency: d.currency,
        });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <DynamicConfigContext.Provider value={config}>
      {children}
    </DynamicConfigContext.Provider>
  );
};

export const useDynamicConfig = () => {
  const context = useContext(DynamicConfigContext);
  if (!context) throw new Error('useDynamicConfig must be used within DynamicConfigProvider');
  return context;
};`;

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Sparkles className="w-5 h-5" />
          </span>
          <h3 className="font-bold text-base text-slate-100">
            Server-Driven UI (SDUI) & Dynamic Configuration Architecture
          </h3>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          How Tezload eliminates App Store / Play Store update delays: Branding assets (App Name, Hex Primary Color, Logo, Banners, Tariffs, and Feature Flags) are queried from the <code className="text-emerald-400 font-mono">app_config</code> Supabase table at launch and subscribed via Realtime WebSockets. When an Admin updates a color in the Admin Panel CMS, all connected mobile apps instantly re-theme in real-time.
        </p>
      </div>

      {/* Flutter Implementation */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-blue-400" />
            <h4 className="font-bold text-xs text-slate-100 uppercase tracking-wider">
              Flutter + Riverpod + Supabase Realtime Stream
            </h4>
          </div>
          <button
            type="button"
            onClick={() => copyCode(flutterCode, 'flutter')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition-colors"
          >
            {copiedCode === 'flutter' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCode === 'flutter' ? 'Copied' : 'Copy Flutter'}</span>
          </button>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-hidden">
          <pre className="font-mono text-xs text-blue-300 overflow-x-auto max-h-[380px] leading-relaxed">
            {flutterCode}
          </pre>
        </div>
      </div>

      {/* React Native Implementation */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-purple-400" />
            <h4 className="font-bold text-xs text-slate-100 uppercase tracking-wider">
              React Native + Context API + Supabase Channel
            </h4>
          </div>
          <button
            type="button"
            onClick={() => copyCode(reactNativeCode, 'rn')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition-colors"
          >
            {copiedCode === 'rn' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCode === 'rn' ? 'Copied' : 'Copy React Native'}</span>
          </button>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-hidden">
          <pre className="font-mono text-xs text-purple-300 overflow-x-auto max-h-[380px] leading-relaxed">
            {reactNativeCode}
          </pre>
        </div>
      </div>
    </div>
  );
};
