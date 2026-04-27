'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';

export default function HeroEditor({ initial }) {
  const [data, setData] = useState(initial);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  const set = (key, val) => setData((d) => ({ ...d, [key]: val }));
  const setStat = (i, key, val) => {
    const stats = [...(data.stats || [])];
    stats[i] = { ...stats[i], [key]: val };
    setData((d) => ({ ...d, stats }));
  };
  const addStat = () => setData((d) => ({ ...d, stats: [...(d.stats || []), { value: '', label: '' }] }));
  const removeStat = (i) => setData((d) => ({ ...d, stats: d.stats.filter((_, idx) => idx !== i) }));

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/portfolio/hero', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setSaving(false);
    show(res.ok ? 'Hero tersimpan!' : 'Gagal menyimpan.', res.ok ? 'success' : 'error');
  };

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-title"><i className="fas fa-star" /> Hero Section</div>
        <div className="adm-form">
          <div className="adm-form-row">
            <div className="adm-field">
              <label className="adm-label">Badge Text</label>
              <input className="adm-input" value={data.badge || ''} onChange={(e) => set('badge', e.target.value)} />
            </div>
            <div className="adm-field">
              <label className="adm-label">Nama</label>
              <input className="adm-input" value={data.name || ''} onChange={(e) => set('name', e.target.value)} />
            </div>
          </div>
          <div className="adm-field">
            <label className="adm-label">Tagline</label>
            <input className="adm-input" value={data.tagline || ''} onChange={(e) => set('tagline', e.target.value)} />
          </div>
          <div className="adm-field">
            <label className="adm-label">Deskripsi</label>
            <textarea className="adm-textarea" value={data.description || ''} onChange={(e) => set('description', e.target.value)} />
          </div>
          <div className="adm-card-title" style={{ marginBottom: 12 }}><i className="fas fa-chart-bar" /> Stats</div>
          {(data.stats || []).map((s, i) => (
            <div key={i} className="adm-form-row" style={{ alignItems: 'flex-end' }}>
              <div className="adm-field">
                <label className="adm-label">Nilai</label>
                <input className="adm-input" value={s.value} onChange={(e) => setStat(i, 'value', e.target.value)} />
              </div>
              <div className="adm-field">
                <label className="adm-label">Label</label>
                <input className="adm-input" value={s.label} onChange={(e) => setStat(i, 'label', e.target.value)} />
              </div>
              <button className="adm-btn adm-btn-danger" onClick={() => removeStat(i)} style={{ marginBottom: 0, alignSelf: 'flex-end' }}>
                <i className="fas fa-trash" />
              </button>
            </div>
          ))}
          <button className="adm-btn adm-btn-ghost" onClick={addStat}><i className="fas fa-plus" /> Tambah Stat</button>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button className="adm-btn adm-btn-primary" onClick={save} disabled={saving}>
              <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
