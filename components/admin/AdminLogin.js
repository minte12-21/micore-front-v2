'use client';
import { useState } from 'react';
import Logo from '../Logo';
import { API } from '@/lib/api';
import { setToken } from '@/lib/adminApi';
import './Admin.css';

export default function AdminLogin() {
  const [user, setUser] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('');
    let r;
    try { r = await fetch(`${API}/api/admin/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: user, password: pw }) }); } catch { setErr('Cannot reach the server. Is it running?'); setBusy(false); return; }
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.token) { setToken(j.token); location.reload(); } else { setErr(j.error || 'Login failed'); setBusy(false); }
  }
  return (
    <div className="adm__login">
      <form onSubmit={submit}>
        <div className="adm__brand"><Logo /></div>
        <h1>Admin</h1>
        <input type="text" value={user} onChange={(e) => setUser(e.target.value)} placeholder="Username" autoComplete="username" required />
        <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password" autoComplete="current-password" required />
        {err && <p className="adm__msg err">{err}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? '…' : 'Login'}</button>
      </form>
    </div>
  );
}