import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, BarChart3, User, LogOut } from 'lucide-react';
import { useTransactions } from '../../context/TransactionContext';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: PlusCircle, label: 'Transaksi' },
  { to: '/history', icon: List, label: 'Riwayat' },
  { to: '/report', icon: BarChart3, label: 'Laporan' },
  { to: '/profile', icon: User, label: 'Profil' },
];

export function Sidebar() {
  const navigate = useNavigate();
  const { user } = useTransactions();

  const handleLogout = async () => {
    if (window.confirm('Yakin keluar dari akun?')) {
      await signOut(auth);
      navigate('/login');
    }
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">S</div>
        <span className="sidebar-logo-text">Saku.in</span>
      </div>

      {/* All Nav Items in order */}
      <nav className="sidebar-nav">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={18} strokeWidth={1.8} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Logout button at the bottom */}
      {user && (
        <div style={{
          padding: '1rem 0.75rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          marginTop: 'auto'
        }}>
          <button
            onClick={handleLogout}
            className="nav-item"
            style={{
              width: '100%',
              textAlign: 'left',
              color: '#FB7185',
              cursor: 'pointer',
              background: 'transparent'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(244, 63, 94, 0.1)',
              e.currentTarget.style.color = '#FB7185'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent',
              e.currentTarget.style.color = '#FB7185'
            }}
          >
            <LogOut size={18} strokeWidth={1.8} />
            <span>Keluar</span>
          </button>
        </div>
      )}
    </aside>
  );
}
