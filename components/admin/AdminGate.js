'use client';
import { useEffect, useState } from 'react';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import { adminFetch, clearToken, getToken } from '@/lib/adminApi';

export default function AdminGate() {
  const [state, setState] = useState('loading');
  useEffect(() => {
    if (!getToken()) { setState('out'); return; }
    adminFetch('/me').then((r) => { if (r.ok) setState('in'); else { clearToken(); setState('out'); } }).catch(() => setState('out'));
  }, []);
  if (state === 'loading') return null;
  return state === 'in' ? <AdminDashboard /> : <AdminLogin />;
}
