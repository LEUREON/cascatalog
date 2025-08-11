// project/src/components/Layout/Layout.tsx

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { MobileNavigation } from './MobileNavigation';

const SubtleGradientBackground = () => (
  <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-background-primary">
    <div className="absolute inset-0 opacity-30 mix-blend-soft-light">
      <div 
        className="absolute top-[10%] left-[5%] w-[30vmax] h-[40vmax] bg-[#a855f7] rounded-full blur-3xl animate-blob"
        style={{ animationDirection: 'alternate' }}
      />
      <div 
        className="absolute top-[50%] left-[10%] w-[40vmax] h-[40vmax] bg-[#fb923c] rounded-full blur-3xl animate-blob"
        style={{ animationDelay: '5s', animationDirection: 'alternate-reverse' }}
      />
      <div 
        className="absolute top-[20%] left-[70%] w-[30vmax] h-[50vmax] bg-[#38bdf8] rounded-full blur-3xl animate-blob"
        style={{ animationDelay: '10s', animationDirection: 'alternate' }}
      />
      <div 
        className="absolute top-[60%] left-[50%] w-[40vmax] h-[40vmax] bg-[#f472b6] rounded-full blur-3xl animate-blob"
        style={{ animationDelay: '15s', animationDirection: 'alternate-reverse' }}
      />
    </div>
  </div>
);


export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="relative min-h-screen lg:flex text-text-primary font-sans">
      <SubtleGradientBackground />

      <Sidebar isCollapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
      
      <main className={`relative z-10 flex-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${sidebarCollapsed ? 'lg:pl-24' : 'lg:pl-72'}`}>
        <div className="pb-28 lg:pb-8">
            <Outlet />
        </div>
      </main>

      <MobileNavigation 
        isMenuOpen={mobileMenuOpen} 
        onMenuClick={() => setMobileMenuOpen(true)}
        onClose={() => setMobileMenuOpen(false)}
      />
    </div>
  );
}