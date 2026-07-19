import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, BarChart3, User } from 'lucide-react';

export function BottomNav() {
  return (
    <nav className="bottom-nav mobile-only">
      <NavLink to="/" end className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <LayoutDashboard size={22} strokeWidth={1.8} />
        Home
      </NavLink>

      <NavLink to="/history" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <List size={22} strokeWidth={1.8} />
        Riwayat
      </NavLink>

      {/* FAB add button in center */}
      <NavLink to="/transactions" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <div className="bottom-nav-fab">
          <PlusCircle size={26} color="white" strokeWidth={2} />
        </div>
      </NavLink>

      <NavLink to="/report" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <BarChart3 size={22} strokeWidth={1.8} />
        Laporan
      </NavLink>

      <NavLink to="/profile" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <User size={22} strokeWidth={1.8} />
        Profil
      </NavLink>
    </nav>
  );
}
