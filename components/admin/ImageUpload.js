'use client';
import { useState } from 'react';
import Icon from '../Icons';
import { adminFetch } from '@/lib/adminApi';

export default function ImageUpload({ value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function pick(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true); setErr('');
    const fd = new FormData(); fd.append('file', file);
    try {
      const r = await adminFetch('/upload', { method: 'POST', body: fd });
      const j = await r.json();
      if (r.ok) onChange(j.url); else setErr(j.error || 'Upload failed');
    } catch { setErr('Upload failed'); }
    setBusy(false); e.target.value = '';
  }
  return (
    <div className="adm__form">
      <div className="adm__upload">
        {value && <img src={value} alt="" />}
        <span className="btn btn-outline adm__file"><Icon name="upload" size={16} />{busy ? 'Uploading…' : 'Upload image'}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={pick} disabled={busy} /></span>
        {value && <button type="button" className="btn btn-outline" onClick={() => onChange('')}>Remove</button>}
      </div>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="or paste an image link (https://...)" maxLength={500} />
      {err && <p className="adm__msg err">{err}</p>}
    </div>
  );
}
