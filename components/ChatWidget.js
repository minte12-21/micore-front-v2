'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icons';
import { useApp } from './Providers';
import { API } from '@/lib/api';
import './ChatWidget.css';

export default function ChatWidget() {
  const { t, lang } = useApp();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const sid = useRef('');
  const body = useRef(null);

  useEffect(() => {
    try {
      sid.current = localStorage.getItem('micore_sid') || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
      localStorage.setItem('micore_sid', sid.current);
    } catch { sid.current = String(Date.now()); }
  }, []);

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: 'smooth' }); }, [msgs, busy, open]);

  async function send(v) {
    const content = (v ?? text).trim();
    if (!content || busy) return;
    const next = [...msgs, { role: 'user', content }];
    setMsgs(next); setText(''); setBusy(true);
    try {
      const r = await fetch(`${API}/api/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sessionId: sid.current, lang, messages: next }) });
      const j = await r.json();
      setMsgs([...next, { role: 'assistant', content: j.reply || t('chat.error') }]);
    } catch { setMsgs([...next, { role: 'assistant', content: t('chat.error') }]); }
    setBusy(false);
  }

  return (
    <>
      {open && (
        <div className="chat" role="dialog" aria-label={t('chat.title')}>
          <div className="chat__head">
            <span className="chat__av"><Icon name="bot" size={19} /></span>
            <div><strong>{t('chat.title')}</strong><small><i />{t('chat.online')}</small></div>
            <button onClick={() => setOpen(false)} aria-label={t('chat.close')}><Icon name="close" size={18} /></button>
          </div>
          <div className="chat__body" ref={body}>
            <div className="chat__msg chat__msg--assistant">{t('chat.greeting')}</div>
            {msgs.map((m, i) => <div key={i} className={`chat__msg chat__msg--${m.role}`}>{m.content}</div>)}
            {msgs.length === 0 && t('chat.chips').map((c) => <button key={c} className="chat__chip" onClick={() => send(c)}>{c}</button>)}
            {busy && <div className="chat__msg chat__msg--assistant chat__typing"><i /><i /><i /></div>}
          </div>
          <form className="chat__input" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t('chat.placeholder')} maxLength={500} aria-label={t('chat.placeholder')} />
            <button aria-label={t('chat.send')} disabled={busy}><Icon name="send" size={16} /></button>
          </form>
        </div>
      )}
      <button className="chat-fab" onClick={() => setOpen(!open)} aria-label={open ? t('chat.close') : t('chat.open')}><Icon name={open ? 'close' : 'bot'} size={26} /></button>
    </>
  );
}
