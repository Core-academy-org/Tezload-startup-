import React from 'react';
import { TezloadProvider, useTezload } from './context/TezloadContext';
import { Navbar } from './components/Navbar';
import { BrandShowcase } from './components/showcase/BrandShowcase';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { UserApp } from './components/user/UserApp';
import { DriverApp } from './components/driver/DriverApp';
import { DualDeviceSimulator } from './components/dual/DualDeviceSimulator';
import { ArchitectureHub } from './components/architecture/ArchitectureHub';

const MainLayout: React.FC = () => {
  const { viewMode } = useTezload();

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#0E1726] flex flex-col selection:bg-[#FF6B00]/30 selection:text-[#FF6B00]">
      <Navbar />

      <main className="flex-1">
        {viewMode === 'showcase' && <BrandShowcase />}
        {viewMode === 'user' && <UserApp />}
        {viewMode === 'driver' && <DriverApp />}
        {viewMode === 'dual' && <DualDeviceSimulator />}
        {viewMode === 'admin' && <AdminDashboard />}
        {viewMode === 'architecture' && <ArchitectureHub />}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <TezloadProvider>
      <MainLayout />
    </TezloadProvider>
  );
}
