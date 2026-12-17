'use client';
import { useEffect, useState } from 'react';
import { adminFetch, setToken } from '@/lib/adminApi';

const empty = { currentPassword: '', newPassword: '', confirm: '' };

export default function AdminSettings() {
  const [username, setUsername] = useState('');
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    adminFetch('/account')
      .then((r) => r.json())
      .then((d) => setUsername(d.username || ''))
      .catch(() => setMsg({ type: 'err', text: 'Could not load account' }));
  }, []);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function save(e) {
    e.preventDefault();
    setMsg(null);
    if (form.newPassword !== form.confirm) return setMsg({ type: 'err', text: 'New passwords do not match' });
    setBusy(true);
    try {
      const res = await adminFetch('/account', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, currentPassword: form.currentPassword, newPassword: form.newPassword }),
      });
      const data = await res.json();
      if (!res.ok) return setMsg({ type: 'err', text: data.error || 'Could not save' });
      setToken(data.token);
      setForm(empty);
      setMsg({ type: 'ok', text: 'Saved. Use the new details next time you log in.' });
    } catch {
      setMsg({ type: 'err', text: 'Could not reach the server' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="adm__panel" style={{ maxWidth: 480 }}>
      <h2>Account settings</h2>
      <form className="adm__form" onSubmit={save}>
        <label>Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
        </label>
        <label>Current password
          <input type="password" value={form.currentPassword} onChange={set('currentPassword')} autoComplete="current-password" required />
        </label>
        <label>New password <small>(leave empty to keep the current one)</small>
          <input type="password" value={form.newPassword} onChange={set('newPassword')} autoComplete="new-password" />
        </label>
        <label>Confirm new password
          <input type="password" value={form.confirm} onChange={set('confirm')} autoComplete="new-password" />
        </label>
        {msg && <div className={`adm__msg ${msg.type}`}>{msg.text}</div>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Save changes'}</button>
      </form>
    </div>
  );
}