import React, { createContext, useState, useContext, useEffect } from 'react';
import {
  collection, addDoc, deleteDoc, doc,
  onSnapshot, query, updateDoc
} from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { db, auth } from '../firebase';

const TransactionContext = createContext();

export const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number);
};

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Pantau status login Firebase Auth
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  // Ambil transaksi dari Firestore saat user login
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      return;
    }

    const txRef = collection(db, 'users', user.uid, 'transactions');
    const q = query(txRef); // No orderBy - sort client-side to avoid needing Firestore index

    const unsubscribeFirestore = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(docSnap => ({
        id: docSnap.id,
        ...docSnap.data()
      }));
      // Sort by date descending (newest first) in memory
      data.sort((a, b) => new Date(b.date) - new Date(a.date));
      setTransactions(data);
    }, (err) => {
      console.error('Firestore error:', err);
    });

    return () => unsubscribeFirestore();
  }, [user]);

  // Refresh user data after profile updates
  const refreshUser = async () => {
    if (auth.currentUser) {
      await auth.currentUser.reload();
      setUser(Object.create(auth.currentUser));
    }
  };

  // Tambah transaksi baru ke Firestore
  const addTransaction = async (transaction) => {
    if (!user) {
      alert('Error: Kamu belum login. Silakan login ulang.');
      return;
    }
    try {
      const txRef = collection(db, 'users', user.uid, 'transactions');
      await addDoc(txRef, {
        ...transaction,
        date: transaction.date || new Date().toISOString(),
        createdAt: new Date().toISOString()
      });
    } catch (err) {
      console.error('Gagal menambah transaksi:', err);
      alert(`Gagal menyimpan transaksi:\n\n${err.message}\n\nKode: ${err.code}`);
    }
  };

  // Hapus transaksi dari Firestore
  const deleteTransaction = async (id) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'transactions', id));
    } catch (err) {
      console.error('Gagal menghapus transaksi:', err);
    }
  };

  // Edit transaksi di Firestore
  const editTransaction = async (id, updatedData) => {
    if (!user) {
      alert('Error: Kamu belum login. Silakan login ulang.');
      return;
    }
    try {
      await updateDoc(doc(db, 'users', user.uid, 'transactions', id), updatedData);
    } catch (err) {
      console.error('Gagal mengupdate transaksi:', err);
      alert(`Gagal mengupdate transaksi:\n\n${err.message}\n\nKode: ${err.code}`);
    }
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + Math.abs(curr.amount), 0);

  const totalBalance = totalIncome - totalExpense;

  return (
    <TransactionContext.Provider value={{
      transactions,
      user,
      loading,
      refreshUser,
      addTransaction,
      deleteTransaction,
      editTransaction,
      totalIncome,
      totalExpense,
      totalBalance
    }}>
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => useContext(TransactionContext);
