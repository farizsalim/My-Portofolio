'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import { ui } from '../_components/AdminUi';

export default function ContactEditor({ initial }) {
  const [data, setData] = useState(initial);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/portfolio/contact', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setSaving(false);
    show(res.ok ? 'Tersimpan!' : 'Gagal.', res.ok ? 'success' : 'error');
  };

  return (
    <>
      <div className={ui.card}>
        <div className={ui.cardTitle}><i className="fas fa-envelope" /> Contact Info</div>
        <div className={ui.form}>
          <div className={ui.field}>
            <label className={ui.label}>WhatsApp</label>
            <input className={ui.input} value={data.whatsapp || ''} onChange={(e) => set('whatsapp', e.target.value)} />
          </div>
          <div className={ui.field}>
            <label className={ui.label}>Email</label>
            <input className={ui.input} value={data.email || ''} onChange={(e) => set('email', e.target.value)} />
          </div>
          <div className={ui.field}>
            <label className={ui.label}>LinkedIn</label>
            <input className={ui.input} value={data.linkedin || ''} onChange={(e) => set('linkedin', e.target.value)} />
          </div>
          <div className={ui.field}>
            <label className={ui.label}>GitHub</label>
            <input className={ui.input} value={data.github || ''} onChange={(e) => set('github', e.target.value)} />
          </div>
          <div className={ui.saveRow}>
            <button className={`${ui.btn} ${ui.btnPrimary}`} onClick={save} disabled={saving}>
              <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
