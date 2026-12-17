'use client';
import { useCallback, useEffect, useState } from 'react';
import Icon from '../Icons';
import ImageUpload from './ImageUpload';
import { adminFetch, clearToken } from '@/lib/adminApi';

// Generic list + form for one admin resource. Each tab passes its own field config.
export default function AdminCrud({ resource, title, fields, titleOf, subOf, imageOf, readOnly }) {
  const empty = Object.fromEntries(fields.map((f) => [f.name, f.def ?? '']));
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await adminFetch(`/${resource}`);
    if (r.status === 401) { clearToken(); return location.reload(); }
    const j = await r.json();
    setItems(j.items || []);
  }, [resource]);
  useEffect(() => { load(); }, [load]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const reset = () => { setForm(empty); setEditId(null); };

  async function save(e) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const r = await adminFetch(`/${resource}${editId ? `/${editId}` : ''}`, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { setMsg({ t: 'ok', m: editId ? 'Updated' : 'Added' }); reset(); load(); } else setMsg({ t: 'err', m: j.error || 'Failed' });
    setBusy(false);
  }
  async function remove(id) {
    if (!confirm('Delete this item?')) return;
    await adminFetch(`/${resource}/${id}`, { method: 'DELETE' });
    if (editId === id) reset();
    load();
  }
  function edit(it) {
    setEditId(it.id);
    setForm(Object.fromEntries(fields.map((f) => [f.name, it[f.name] ?? ''])));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="adm__grid">
      {!readOnly && (
        <div className="adm__panel">
          <h2>{editId ? `Edit ${title}` : `Add ${title}`}</h2>
          <form className="adm__form" onSubmit={save}>
            {fields.map((f) => (
              <label key={f.name}>
                <span>{f.label}{f.required ? ' *' : ''} {f.hint && <small>({f.hint})</small>}</span>
                {f.type === 'image' ? <ImageUpload value={form[f.name]} onChange={(v) => set(f.name, v)} />
                  : f.type === 'textarea' ? <textarea rows={4} value={form[f.name]} onChange={(e) => set(f.name, e.target.value)} required={f.required} maxLength={f.max || 3000} />
                  : <input type={f.type === 'number' ? 'number' : 'text'} value={form[f.name]} onChange={(e) => set(f.name, e.target.value)} required={f.required} maxLength={f.max || 255} min={f.min} max={f.type === 'number' ? f.maxv : undefined} />}
              </label>
            ))}
            {msg && <p className={`adm__msg ${msg.t}`}>{msg.m}</p>}
            <div className="adm__row">
              <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : editId ? 'Save changes' : 'Add'}</button>
              {editId && <button type="button" className="btn btn-outline" onClick={reset}>Cancel</button>}
            </div>
          </form>
        </div>
      )}
      <div className="adm__panel" style={readOnly ? { gridColumn: '1/-1' } : undefined}>
        <h2>{items.length} {title}</h2>
        <div className="adm__list">
          {items.map((it) => (
            <div className="adm__item" key={it.id}>
              {imageOf && (imageOf(it) ? <img src={imageOf(it)} alt="" /> : <span className="adm__thumb">{String(titleOf(it))[0]}</span>)}
              <div><strong>{titleOf(it)}</strong><small>{subOf?.(it)}</small></div>
              {!readOnly && <button className="adm__icon" onClick={() => edit(it)} aria-label="Edit"><Icon name="edit" size={16} /></button>}
              <button className="adm__icon adm__icon--del" onClick={() => remove(it.id)} aria-label="Delete"><Icon name="trash" size={16} /></button>
            </div>
          ))}
          {!items.length && <p style={{ color: 'var(--muted)' }}>Nothing here yet.</p>}
        </div>
      </div>
    </div>
  );
}
