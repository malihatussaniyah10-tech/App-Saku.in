import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Pencil, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useTransactions, formatRupiah } from '../context/TransactionContext';

export function History() {
  const { transactions, deleteTransaction } = useTransactions();
  const navigate = useNavigate();

  const handleDelete = (id) => {
    if (window.confirm('Hapus transaksi ini?')) deleteTransaction(id);
  };

  const handleEdit = (tx) => {
    navigate(`/transactions?edit=${tx.id}`);
  };

  const formatDate = (iso) =>
    new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(iso));

  return (
    <div style={{ maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '3rem' }}>
      <div>
        <h1 className="page-title">Riwayat Transaksi</h1>
        <p className="caption" style={{ marginTop: '0.25rem' }}>Semua pemasukan dan pengeluaran kamu</p>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface-muted)' }}>
          <p style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--color-text-muted)' }}>
            {transactions.length} transaksi
          </p>
        </div>

        {transactions.length === 0 ? (
          <div style={{ padding: '4rem', textAlign: 'center' }}>
            <p style={{ fontSize: 'var(--fs-base)', color: 'var(--color-text-muted)' }}>Belum ada transaksi</p>
          </div>
        ) : (
          <div>
            {transactions.map((tx, i) => (
              <div
                key={tx.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem 1.5rem',
                  borderBottom: i < transactions.length - 1 ? '1px solid var(--color-border)' : 'none',
                  transition: 'background var(--transition)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-surface-muted)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                {/* Left: Icon + Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: 0 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '12px', flexShrink: 0,
                    background: tx.type === 'income' ? 'var(--color-income-bg)' : 'var(--color-expense-bg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {tx.type === 'income'
                      ? <ArrowUpRight size={20} color="var(--color-income)" strokeWidth={2} />
                      : <ArrowDownRight size={20} color="var(--color-expense)" strokeWidth={2} />}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--color-text-heading)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {tx.title}
                    </p>
                    <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                      {formatDate(tx.date)} · {tx.category}
                    </p>
                  </div>
                </div>

                {/* Right: Amount + Edit + Delete */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                  <span style={{
                    fontSize: 'var(--fs-sm)', fontWeight: 700,
                    color: tx.type === 'income' ? 'var(--color-income)' : 'var(--color-expense)',
                    marginRight: '0.5rem'
                  }}>
                    {tx.type === 'expense' ? '-' : '+'}{formatRupiah(Math.abs(tx.amount))}
                  </span>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleEdit(tx)}
                    style={{ color: 'var(--color-text-faint)', padding: '0.35rem' }}
                    title="Ubah Transaksi"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleDelete(tx.id)}
                    style={{ color: 'var(--color-text-faint)', padding: '0.35rem' }}
                    title="Hapus Transaksi"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
