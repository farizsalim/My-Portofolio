'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import LocalizedTextField from '../_components/LocalizedTextField';
import { normalizeLocalizedText } from '@/lib/localization';
import { ui } from '../_components/AdminUi';

export default function FooterEditor({ initial }) {
  const [data, setData] = useState(() => ({
    ...initial,
    copyright: normalizeLocalizedText(initial?.copyright, ''),
  }));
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
      <div className={ui.card}>
        <div className={ui.cardTitle}><i className="fas fa-shoe-prints" /> Footer</div>
        <div className={ui.form}>
          <div className={ui.field}>
            <label className={ui.label}>GitHub URL</label>
            <input className={ui.input} value={data.github || ''} onChange={(e) => set('github', e.target.value)} />
          </div>
          <div className={ui.field}>
            <label className={ui.label}>LinkedIn URL</label>
            <input className={ui.input} value={data.linkedin || ''} onChange={(e) => set('linkedin', e.target.value)} />
          </div>
          <div className={ui.field}>
            <label className={ui.label}>Instagram URL</label>
            <input className={ui.input} value={data.instagram || ''} onChange={(e) => set('instagram', e.target.value)} />
          </div>
          <LocalizedTextField
            label="Teks Copyright"
            value={data.copyright}
            onChange={(value) => set('copyright', value)}
          />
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
