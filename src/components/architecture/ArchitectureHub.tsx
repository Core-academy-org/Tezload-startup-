import React, { useState } from 'react';
import { Database, FolderTree, Sparkles, BookOpen, Layers } from 'lucide-react';
import { SupabaseSchemaViewer } from './SupabaseSchemaViewer';
import { DirectoryStructureViewer } from './DirectoryStructureViewer';
import { ServerDrivenUIDoc } from './ServerDrivenUIDoc';

export const ArchitectureHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'schema' | 'directories' | 'sdui'>('schema');

  return (
    <div className="min-h-screen bg-slate-950 p-4 sm:p-6 lg:p-8 space-y-6 text-slate-100">
      
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Layers className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-100">Technical Architecture & Code Specifications</h2>
          </div>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Official engineering blueprint for Tezload: PostgreSQL schema migrations, RLS policies, directory layouts for Next.js & Flutter, and Server-Driven UI integration logic.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1.5 rounded-2xl overflow-x-auto shadow-lg">
        <button
          type="button"
          onClick={() => setActiveTab('schema')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'schema'
              ? 'bg-slate-800 text-emerald-400 border border-slate-700 shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>1. Supabase PostgreSQL Schema</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('directories')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'directories'
              ? 'bg-slate-800 text-blue-400 border border-slate-700 shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FolderTree className="w-4 h-4" />
          <span>2. Project Directory Structures</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('sdui')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'sdui'
              ? 'bg-slate-800 text-purple-400 border border-slate-700 shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>3. Server-Driven UI (SDUI) Logic</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="transition-all duration-200">
        {activeTab === 'schema' && <SupabaseSchemaViewer />}
        {activeTab === 'directories' && <DirectoryStructureViewer />}
        {activeTab === 'sdui' && <ServerDrivenUIDoc />}
      </div>

    </div>
  );
};
