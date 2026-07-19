import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, TrendingUp, PlusCircle } from 'lucide-react';
import { useTransactions, formatRupiah } from '../context/TransactionContext';

export function Dashboard() {
  const navigate = useNavigate();
  const { totalIncome, totalExpense, totalBalance, transactions, user } = useTransactions();

  const firstName = user?.displayName?.split(' ')[0] || user?.email?.split('@')[0] || 'Pengguna';
  const recentTx = [...transactions].slice(0, 5);

  const formatDate = (iso) =>
    new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short' }).format(new Date(iso));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '900px' }}>

      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 className="page-title welcome-title">Halo, {firstName}! 👋</h1>
          <p className="caption" style={{ marginTop: '0.25rem' }}>Ringkasan keuangan Kamu</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/transactions')}>
          <PlusCircle size={16} strokeWidth={2} />
          Tambah
        </button>
      </div>

      {/* Balance Card */}
      <div className="balance-card">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p className="card-label" style={{ color: 'rgba(148, 163, 184, 0.9)' }}>TOTAL SALDO</p>
          <div className="amount-display" style={{ color: 'white', marginTop: '0.5rem', fontSize: '42px' }}>
            {formatRupiah(totalBalance)}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', position: 'relative', zIndex: 1 }}>
          <div>
            <p style={{ fontSize: 'var(--fs-xs)', color: 'rgba(148,163,184,0.8)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>PEMASUKAN</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ArrowUpRight size={16} color="var(--color-income)" />
              <span style={{ fontSize: 'var(--fs-md)', fontWeight: 700, color: 'white' }}>{formatRupiah(totalIncome)}</span>
            </div>
          </div>
          <div>
            <p style={{ fontSize: 'var(--fs-xs)', color: 'rgba(148,163,184,0.8)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>PENGELUARAN</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ArrowDownRight size={16} color="var(--color-expense)" />
              <span style={{ fontSize: 'var(--fs-md)', fontWeight: 700, color: 'white' }}>{formatRupiah(totalExpense)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid-auto" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
          <div style={{ width: 40, height: 40, borderRadius: '12px', background: 'var(--color-income-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowUpRight size={20} color="var(--color-income)" strokeWidth={2} />
          </div>
          <div>
            <p className="card-label">Pemasukan</p>
            <p style={{ fontSize: 'var(--fs-md)', fontWeight: 700, color: 'var(--color-income)', marginTop: '0.2rem' }}>{formatRupiah(totalIncome)}</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
          <div style={{ width: 40, height: 40, borderRadius: '12px', background: 'var(--color-expense-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowDownRight size={20} color="var(--color-expense)" strokeWidth={2} />
          </div>
          <div>
            <p className="card-label">Pengeluaran</p>
            <p style={{ fontSize: 'var(--fs-md)', fontWeight: 700, color: 'var(--color-expense)', marginTop: '0.2rem' }}>{formatRupiah(totalExpense)}</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
          <div style={{ width: 40, height: 40, borderRadius: '12px', background: 'var(--color-primary-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp size={20} color="var(--color-primary)" strokeWidth={2} />
          </div>
          <div>
            <p className="card-label">Transaksi</p>
            <p style={{ fontSize: 'var(--fs-md)', fontWeight: 700, color: 'var(--color-text-heading)', marginTop: '0.2rem' }}>{transactions.length}</p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      {recentTx.length > 0 && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border)' }}>
            <h2 className="section-title">Transaksi Terbaru</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/history')}>Lihat semua →</button>
          </div>
          <div>
            {recentTx.map((tx, i) => (
              <div key={tx.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '1rem 1.5rem',
                borderBottom: i < recentTx.length - 1 ? '1px solid var(--color-border)' : 'none',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '10px',
                    background: tx.type === 'income' ? 'var(--color-income-bg)' : 'var(--color-expense-bg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {tx.type === 'income'
                      ? <ArrowUpRight size={18} color="var(--color-income)" />
                      : <ArrowDownRight size={18} color="var(--color-expense)" />}
                  </div>
                  <div>
                    <p style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--color-text-heading)' }}>{tx.title}</p>
                    <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)', marginTop: '1px' }}>{formatDate(tx.date)}</p>
                  </div>
                </div>
                <span style={{
                  fontSize: 'var(--fs-sm)', fontWeight: 700,
                  color: tx.type === 'income' ? 'var(--color-income)' : 'var(--color-expense)'
                }}>
                  {tx.type === 'expense' ? '-' : '+'}{formatRupiah(Math.abs(tx.amount))}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
