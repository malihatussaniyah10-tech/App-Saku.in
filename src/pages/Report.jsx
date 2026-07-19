import React from 'react';
import { Card } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTransactions, formatRupiah } from '../context/TransactionContext';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '0.75rem 1rem',
        boxShadow: 'var(--shadow-card)',
        fontSize: 'var(--fs-sm)'
      }}>
        <p style={{ fontWeight: 600, color: 'var(--color-text-heading)' }}>{payload[0].name}</p>
        <p style={{ color: 'var(--color-expense)', marginTop: '2px' }}>{formatRupiah(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export function Report() {
  const { transactions, totalIncome, totalExpense, totalBalance } = useTransactions();

  const expenses = transactions.filter(t => t.type === 'expense');
  const catMap = expenses.reduce((acc, curr) => {
    const label = curr.category;
    acc[label] = (acc[label] || 0) + Math.abs(curr.amount);
    return acc;
  }, {});

  const catLabels = {
    Food: 'Makanan', Transport: 'Transport', Shopping: 'Belanja',
    Housing: 'Rumah', Coffee: 'Cafe', Bills: 'Tagihan', Others: 'Lainnya', Salary: 'Gaji'
  };

  const data = Object.entries(catMap).map(([key, val]) => ({
    name: catLabels[key] || key,
    Pengeluaran: val
  }));

  return (
    <div style={{ maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '3rem' }}>
      <div>
        <h1 className="page-title">Laporan Keuangan</h1>
        <p className="caption" style={{ marginTop: '0.25rem' }}>Menganalisis pengeluaran dan pemasukan kamu</p>
      </div>

      {/* Summary Row */}
      <div className="grid-auto" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        <div className="card" style={{ padding: '1.5rem' }}>
          <p className="card-label">SALDO BERSIH</p>
          <p className="amount-lg" style={{ marginTop: '0.5rem', color: totalBalance >= 0 ? 'var(--color-income)' : 'var(--color-expense)' }}>
            {formatRupiah(totalBalance)}
          </p>
        </div>
        <div className="card" style={{ padding: '1.5rem' }}>
          <p className="card-label">TOTAL PEMASUKAN</p>
          <p className="amount-lg" style={{ marginTop: '0.5rem', color: 'var(--color-income)' }}>{formatRupiah(totalIncome)}</p>
        </div>
        <div className="card" style={{ padding: '1.5rem' }}>
          <p className="card-label">TOTAL PENGELUARAN</p>
          <p className="amount-lg" style={{ marginTop: '0.5rem', color: 'var(--color-expense)' }}>{formatRupiah(totalExpense)}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="card">
        <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Pengeluaran per Kategori</h2>
        {data.length > 0 ? (
          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'var(--color-text-muted)', fontFamily: 'Inter' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'var(--color-text-muted)', fontFamily: 'Inter' }}
                  tickFormatter={(v) => `${(v/1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-surface-muted)' }} />
                <Bar dataKey="Pengeluaran" fill="var(--color-expense)" radius={[6, 6, 0, 0]} barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-text-muted)' }}>Belum ada data pengeluaran</p>
          </div>
        )}
      </div>
    </div>
  );
}
