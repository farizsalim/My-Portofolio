'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';

export default function FooterEditor({ initial }) {
  const [data, setData] = useState(initial);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/portfolio/footer', {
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
        <div className="adm-card-title"><i className="fas fa-shoe-prints" /> Footer</div>
        <div className="adm-form">
          <div className="adm-field">
            <label className="adm-label">GitHub URL</label>
            <input className="adm-input" value={data.github || ''} onChange={(e) => set('github', e.target.value)} />
          </div>
          <div className="adm-field">
            <label className="adm-label">LinkedIn URL</label>
            <input className="adm-input" value={data.linkedin || ''} onChange={(e) => set('linkedin', e.target.value)} />
          </div>
          <div className="adm-field">
            <label className="adm-label">Instagram URL</label>
            <input className="adm-input" value={data.instagram || ''} onChange={(e) => set('instagram', e.target.value)} />
          </div>
          <div className="adm-field">
            <label className="adm-label">Teks Copyright</label>
            <input className="adm-input" value={data.copyright || ''} onChange={(e) => set('copyright', e.target.value)} />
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
