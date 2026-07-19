import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Transactions } from './pages/Transactions';
import { History } from './pages/History';
import { Report } from './pages/Report';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { TransactionProvider, useTransactions } from './context/TransactionContext';
import { ThemeProvider } from './context/ThemeContext';

function PrivateRoute({ children }) {
  const { user, loading } = useTransactions();

  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', flexDirection: 'column', gap: '1rem',
        background: 'var(--color-background)'
      }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '10px',
          background: 'var(--color-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '18px', fontWeight: 700, color: 'white'
        }}>S</div>
        <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-text-muted)' }}>Memuat...</p>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <ThemeProvider>
      <TransactionProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/" element={
              <PrivateRoute><AppLayout><Dashboard /></AppLayout></PrivateRoute>
            } />
            <Route path="/transactions" element={
              <PrivateRoute><AppLayout><Transactions /></AppLayout></PrivateRoute>
            } />
            <Route path="/history" element={
              <PrivateRoute><AppLayout><History /></AppLayout></PrivateRoute>
            } />
            <Route path="/report" element={
              <PrivateRoute><AppLayout><Report /></AppLayout></PrivateRoute>
            } />
            <Route path="/profile" element={
              <PrivateRoute><AppLayout><Profile /></AppLayout></PrivateRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </TransactionProvider>
    </ThemeProvider>
  );
}

export default App;
