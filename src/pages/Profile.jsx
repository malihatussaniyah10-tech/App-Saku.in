import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut, updateProfile, updateEmail, updatePassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useTransactions } from '../context/TransactionContext';
import { useTheme } from '../context/ThemeContext';
import { Settings, Moon, Sun, LogOut, ChevronRight, Check, X, Eye, EyeOff } from 'lucide-react';

/* ---------- Simple Modal ---------- */
function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-container">
        <div className="modal-header">
          <p style={{ fontSize: 'var(--fs-md)', fontWeight: 700, color: 'var(--color-text-heading)' }}>{title}</p>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', display: 'flex' }}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

/* ---------- Settings Modal content ---------- */
function SettingsContent({ onClose, currentName, currentEmail }) {
  const { refreshUser } = useTransactions();
  const [name, setName] = useState(currentName || '');
  const [email, setEmail] = useState(currentEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setSaving(true);
    setError('');

    try {
      const currentUser = auth.currentUser;
      if (!currentUser) throw new Error('User tidak login.');

      // 1. Update Display Name
      if (name.trim() !== (currentName || '')) {
        await updateProfile(currentUser, { displayName: name.trim() });
      }

      // 2. Update Email
      if (email.trim() !== (currentEmail || '')) {
        await updateEmail(currentUser, email.trim());
      }

      // 3. Update Password
      if (password.trim() !== '') {
        if (password.trim().length < 6) {
          throw new Error('Kata sandi baru minimal 6 karakter.');
        }
        await updatePassword(currentUser, password.trim());
      }

      // Refresh context state
      if (refreshUser) {
        await refreshUser();
      }

      alert('Pengaturan berhasil disimpan!');
      onClose();
    } catch (err) {
      console.error(err);
      let errMsg = err.message;
      if (err.code === 'auth/requires-recent-login') {
        errMsg = 'Sesi Anda telah kedaluwarsa demi keamanan. Silakan keluar (logout) dan masuk kembali untuk mengubah email atau kata sandi.';
      } else if (err.code === 'auth/invalid-email') {
        errMsg = 'Format email tidak valid.';
      } else if (err.code === 'auth/email-already-in-use') {
        errMsg = 'Email sudah terdaftar pada akun lain.';
      } else if (err.code === 'auth/weak-password') {
        errMsg = 'Kata sandi baru terlalu lemah. Gunakan minimal 6 karakter.';
      }
      setError(errMsg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {error && (
        <div style={{
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          background: 'var(--color-expense-bg)',
          color: 'var(--color-expense)',
          fontSize: 'var(--fs-sm)',
          fontWeight: 500,
          border: '1px solid rgba(244, 63, 94, 0.2)'
        }}>
          ⚠️ {error}
        </div>
      )}

      <div className="input-group">
        <label className="input-label">Nama Lengkap</label>
        <input 
          className="input-field" 
          value={name} 
          onChange={e => setName(e.target.value)} 
          disabled={saving}
        />
      </div>

      <div className="input-group">
        <label className="input-label">Email</label>
        <input 
          className="input-field" 
          type="email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          disabled={saving}
        />
      </div>

      <div className="input-group">
        <label className="input-label">Kata Sandi Baru</label>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input 
            className="input-field" 
            type={showPassword ? 'text' : 'password'} 
            placeholder="Kosongkan jika tidak diubah" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            disabled={saving}
            style={{ paddingRight: '2.75rem' }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={saving}
            style={{
              position: 'absolute',
              right: '0.75rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.25rem'
            }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <div className="settings-actions">
        <button 
          className="btn btn-secondary" 
          style={{ flex: 1 }} 
          onClick={onClose}
          disabled={saving}
        >
          Batal
        </button>
        <button 
          className="btn btn-primary" 
          style={{ flex: 1 }} 
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Menyimpan...' : (
            <>
              <Check size={15} /> Simpan
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/* ---------- Theme Modal content ---------- */
function ThemeContent({ onClose, theme, setTheme }) {
  const themes = [
    { id: 'light', label: 'Terang', desc: 'Latar belakang putih, teks gelap', icon: <Sun size={20} color="var(--color-warning)" /> },
    { id: 'dark', label: 'Gelap', desc: 'Latar belakang gelap, teks terang', icon: <Moon size={20} color="var(--color-text-muted)" /> },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <p className="caption">Pilih tampilan antarmuka yang kamu inginkan.</p>
      {themes.map(t => (
        <button
          key={t.id}
          onClick={() => { setTheme(t.id); }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)',
            border: `2px solid ${theme === t.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
            background: theme === t.id ? 'var(--color-primary-soft)' : 'var(--color-surface)',
            cursor: 'pointer', width: '100%', textAlign: 'left', transition: 'all var(--transition)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {t.icon}
            <div>
              <p style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--color-text-heading)' }}>{t.label}</p>
              <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>{t.desc}</p>
            </div>
          </div>
          {theme === t.id && <Check size={18} color="var(--color-primary)" />}
        </button>
      ))}
      <button className="btn btn-primary btn-full" style={{ marginTop: '0.5rem' }} onClick={onClose}>
        Terapkan
      </button>
    </div>
  );
}

/* ---------- Main Profile Page ---------- */
export function Profile() {
  const navigate = useNavigate();
  const { user } = useTransactions();
  const { theme, setTheme } = useTheme(); // real global theme

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Pengguna';
  const displayEmail = user?.email || '-';
  const avatarLetter = displayName.charAt(0).toUpperCase();

  const handleLogout = async () => {
    if (window.confirm('Yakin keluar dari akun?')) {
      await signOut(auth);
      navigate('/login');
    }
  };

  const [modal, setModal] = useState(null);

  const menus = [
    {
      icon: Settings,
      label: 'Pengaturan Akun',
      sub: 'Ubah nama, email, dan kata sandi',
      onClick: () => setModal('settings')
    },
    {
      icon: theme === 'light' ? Moon : Sun,
      label: 'Tampilan',
      sub: theme === 'light' ? 'Mode Terang aktif' : 'Mode Gelap aktif',
      onClick: () => setModal('theme')
    },
  ];

  return (
    <>
      {/* Modals */}
      {modal === 'settings' && (
        <Modal title="Pengaturan Akun" onClose={() => setModal(null)}>
          <SettingsContent onClose={() => setModal(null)} currentName={displayName} currentEmail={displayEmail} />
        </Modal>
      )}
      {modal === 'theme' && (
        <Modal title="Ubah Tampilan" onClose={() => setModal(null)}>
          <ThemeContent onClose={() => setModal(null)} theme={theme} setTheme={setTheme} />
        </Modal>
      )}

      <div style={{ maxWidth: '560px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '3rem' }}>
        <div>
          <h1 className="page-title">Profil</h1>
          <p className="caption" style={{ marginTop: '0.25rem' }}>Mengelola dan mengatur akun kamu</p>
        </div>

        {/* Avatar Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.75rem' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '18px',
            background: 'linear-gradient(135deg, var(--color-primary), #0EA5E9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '28px', fontWeight: 700, color: 'white', flexShrink: 0
          }}>{avatarLetter}</div>
          <div>
            <p style={{ fontSize: 'var(--fs-md)', fontWeight: 700, color: 'var(--color-text-heading)' }}>{displayName}</p>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-text-muted)', marginTop: '2px' }}>{displayEmail}</p>
          </div>
        </div>

        {/* Menu List */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {menus.map(({ icon: Icon, label, sub, onClick }, i) => (
            <button
              key={i}
              onClick={onClick}
              style={{
                width: '100%', display: 'flex', alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.125rem 1.5rem',
                borderBottom: i < menus.length - 1 ? '1px solid var(--color-border)' : 'none',
                background: 'transparent', border: 'none',
                cursor: 'pointer', textAlign: 'left',
                transition: 'background var(--transition)'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--color-surface-muted)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '10px',
                  background: 'var(--color-primary-soft)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon size={18} color="var(--color-primary)" strokeWidth={1.8} />
                </div>
                <div>
                  <p style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--color-text-heading)' }}>{label}</p>
                  <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)', marginTop: '1px' }}>{sub}</p>
                </div>
              </div>
              <ChevronRight size={18} color="var(--color-text-faint)" />
            </button>
          ))}
        </div>

        {/* Logout — icon only, right-aligned */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={handleLogout}
            title="Keluar dari Akun"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: '44px', height: '44px',
              borderRadius: 'var(--radius-md)', border: 'none',
              background: 'var(--color-expense-bg)', color: 'var(--color-expense)',
              cursor: 'pointer', transition: 'all var(--transition)'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FFE4E8'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-expense-bg)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <LogOut size={18} strokeWidth={2} />
          </button>
        </div>
      </div>
    </>
  );
}
