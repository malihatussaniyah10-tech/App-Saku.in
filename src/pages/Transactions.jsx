import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useTransactions } from '../context/TransactionContext';

const CATEGORIES = [
  { id: 'Food', label: 'Makanan & Minuman' },
  { id: 'Transport', label: 'Transportasi' },
  { id: 'Shopping', label: 'Belanja' },
  { id: 'Housing', label: 'Kebutuhan Rumah' },
  { id: 'Coffee', label: 'Cafe & Lifestyle' },
  { id: 'Bills', label: 'Tagihan & Utilitas' },
  { id: 'Salary', label: 'Pendapatan Utama' },
  { id: 'Others', label: 'Lainnya' },
];

export function Transactions() {
  const { addTransaction, editTransaction, transactions } = useTransactions();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [selectedCategory, setSelectedCategory] = useState('Food');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Load data transaksi jika dalam mode edit
  useEffect(() => {
    if (editId && transactions.length > 0) {
      const tx = transactions.find(t => t.id === editId);
      if (tx) {
        setAmount(String(Math.abs(tx.amount)));
        setType(tx.type);
        setSelectedCategory(tx.category);
        setTitle(tx.title || '');
        setDate(tx.date ? tx.date.split('T')[0] : new Date().toISOString().split('T')[0]);
      }
    } else if (!editId) {
      // Reset form jika bukan mode edit
      setAmount('');
      setType('expense');
      setSelectedCategory('Food');
      setTitle('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [editId, transactions]);

  const handleSave = async (e) => {
    e.preventDefault();
    const numAmount = parseInt(amount, 10);
    if (!numAmount || isNaN(numAmount)) {
      alert("Masukkan nominal yang valid.");
      return;
    }

    const txData = {
      title: title || CATEGORIES.find(c => c.id === selectedCategory)?.label,
      category: selectedCategory,
      amount: type === 'expense' ? -Math.abs(numAmount) : Math.abs(numAmount),
      type,
      date: new Date(date).toISOString()
    };

    if (editId) {
      await editTransaction(editId, txData);
    } else {
      await addTransaction(txData);
    }
    navigate('/history');
  };

  const typeButton = (t, icon, label, color) => (
    <button
      type="button"
      onClick={() => setType(t)}
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        padding: '0.875rem',
        borderRadius: 'var(--radius-md)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 600,
        cursor: 'pointer',
        border: 'none',
        transition: 'all var(--transition)',
        background: type === t ? color.bg : 'transparent',
        color: type === t ? color.text : 'var(--color-text-muted)',
        boxShadow: type === t ? 'var(--shadow-sm)' : 'none'
      }}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div style={{ maxWidth: '560px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '3rem' }}>
      <div>
        <h1 className="page-title">{editId ? 'Edit Transaksi' : 'Tambah Transaksi'}</h1>
        <p className="caption" style={{ marginTop: '0.25rem' }}>
          {editId ? 'Ubah detail pengeluaran atau pemasukan kamu' : 'Catat pengeluaran atau pemasukan baru'}
        </p>
      </div>

      <div className="card">
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Type Toggle */}
          <div>
            <p className="card-label" style={{ marginBottom: '0.75rem' }}>TIPE TRANSAKSI</p>
            <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--color-background)', padding: '0.375rem', borderRadius: 'var(--radius-md)' }}>
              {typeButton('expense',
                <ArrowDownRight size={16} />,
                'Pengeluaran',
                { bg: 'var(--color-expense-bg)', text: 'var(--color-expense)' }
              )}
              {typeButton('income',
                <ArrowUpRight size={16} />,
                'Pemasukan',
                { bg: 'var(--color-income-bg)', text: 'var(--color-income)' }
              )}
            </div>
          </div>

          {/* Amount */}
          <div className="input-group">
            <label className="card-label">NOMINAL (IDR)</label>
            <input
              className="input-field"
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-text-heading)', padding: '1rem 1.25rem' }}
            />
          </div>

          <div className="grid-auto" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {/* Category */}
            <div className="input-group">
              <label className="card-label">KATEGORI</label>
              <select
                className="input-field"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div className="input-group">
              <label className="card-label">TANGGAL</label>
              <input
                className="input-field"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Note */}
          <div className="input-group">
            <label className="card-label">CATATAN <span style={{ opacity: 0.5, textTransform: 'none', fontWeight: 400 }}>(opsional)</span></label>
            <input
              className="input-field"
              type="text"
              placeholder="Tambahkan catatan..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ padding: '1rem', fontSize: 'var(--fs-base)', marginTop: '0.5rem' }}>
            {editId ? 'Perbarui Transaksi' : 'Simpan Transaksi'}
          </button>
          
          {editId && (
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={() => navigate('/history')}
              style={{ padding: '1rem', fontSize: 'var(--fs-base)', marginTop: '0.25rem' }}
            >
              Batal
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
