'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';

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
      <div className="adm-card">
        <div className="adm-card-title"><i className="fas fa-envelope" /> Contact Info</div>
        <div className="adm-form">
          <div className="adm-field">
            <label className="adm-label">WhatsApp</label>
            <input className="adm-input" value={data.whatsapp || ''} onChange={(e) => set('whatsapp', e.target.value)} />
          </div>
          <div className="adm-field">
            <label className="adm-label">Email</label>
            <input className="adm-input" value={data.email || ''} onChange={(e) => set('email', e.target.value)} />
          </div>
          <div className="adm-field">
            <label className="adm-label">LinkedIn</label>
            <input className="adm-input" value={data.linkedin || ''} onChange={(e) => set('linkedin', e.target.value)} />
          </div>
          <div className="adm-field">
            <label className="adm-label">GitHub</label>
            <input className="adm-input" value={data.github || ''} onChange={(e) => set('github', e.target.value)} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="adm-btn adm-btn-primary" onClick={save} disabled={saving}>
              <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
