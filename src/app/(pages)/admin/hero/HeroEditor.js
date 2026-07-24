'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import LocalizedTextField from '../_components/LocalizedTextField';
import { normalizeLocalizedText } from '@/lib/localization';

function normalizeStat(stat = {}) {
  return {
    value: stat.value || '',
    label: normalizeLocalizedText(stat.label, ''),
  };
}

export default function HeroEditor({ initial }) {
  const [data, setData] = useState(() => ({
    badge: initial?.badge || '',
    name: normalizeLocalizedText(initial?.name, ''),
    tagline: normalizeLocalizedText(initial?.tagline, ''),
    description: normalizeLocalizedText(initial?.description, ''),
    stats: (initial?.stats || []).map(normalizeStat),
  }));
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  const set = (key, val) => setData((d) => ({ ...d, [key]: val }));
  const setStat = (i, key, val) => {
    const stats = [...(data.stats || [])];
    stats[i] = { ...stats[i], [key]: val };
    setData((d) => ({ ...d, stats }));
  };
  const addStat = () => setData((d) => ({ ...d, stats: [...(d.stats || []), { value: '', label: { id: '', en: '' } }] }));
  const removeStat = (i) => setData((d) => ({ ...d, stats: d.stats.filter((_, idx) => idx !== i) }));

  const save = async () => {
    setSaving(true);
    const payload = {
      badge: data.badge || '',
      name: normalizeLocalizedText(data.name, ''),
      tagline: normalizeLocalizedText(data.tagline, ''),
      description: normalizeLocalizedText(data.description, ''),
      stats: (data.stats || []).map((stat) => ({
        value: stat?.value || '',
        label: normalizeLocalizedText(stat?.label, ''),
      })),
    };

    const res = await fetch('/api/portfolio/hero', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    let errorMessage = 'Gagal menyimpan.';
    if (!res.ok) {
      try {
        const json = await res.json();
        if (json?.error) errorMessage = json.error;
      } catch {
        // no-op
      }
    }
    setSaving(false);
    show(res.ok ? 'Hero tersimpan!' : errorMessage, res.ok ? 'success' : 'error');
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
          </div>
            <LocalizedTextField
              label="Nama"
              value={data.name}
              onChange={(value) => set('name', value)}
            />
            <LocalizedTextField
              label="Tagline"
              value={data.tagline}
              onChange={(value) => set('tagline', value)}
            />
            <LocalizedTextField
              label="Deskripsi"
              value={data.description}
              onChange={(value) => set('description', value)}
              multiline
            />
          <div className="adm-card-title" style={{ marginBottom: 12 }}><i className="fas fa-chart-bar" /> Stats</div>
          {(data.stats || []).map((s, i) => (
            <div key={i} className="adm-form-row" style={{ alignItems: 'flex-end' }}>
              <div className="adm-field">
                <label className="adm-label">Nilai</label>
                <input className="adm-input" value={s.value} onChange={(e) => setStat(i, 'value', e.target.value)} />
              </div>
              <LocalizedTextField
                label="Label"
                value={s.label}
                onChange={(value) => setStat(i, 'label', value)}
              />
              <button type="button" className="adm-btn adm-btn-danger" onClick={() => removeStat(i)} style={{ marginBottom: 0, alignSelf: 'flex-end' }}>
                <i className="fas fa-trash" />
              </button>
            </div>
          ))}
          <button type="button" className="adm-btn adm-btn-ghost" onClick={addStat}><i className="fas fa-plus" /> Tambah Stat</button>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button type="button" className="adm-btn adm-btn-primary" onClick={save} disabled={saving}>
              <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
