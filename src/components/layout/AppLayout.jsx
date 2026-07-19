import React from 'react';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function AppLayout({ children }) {
  return (
    <div className="app-shell">
      {/* Sidebar: hidden on mobile via CSS */}
      <Sidebar />

      <main className="main-content">
        {children}
      </main>

      {/* Bottom nav: hidden on desktop via CSS */}
      <BottomNav />
    </div>
  );
}
