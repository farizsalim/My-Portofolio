'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import LocalizedTextField from '../_components/LocalizedTextField';
import IconClassPicker from '../_components/IconClassPicker';
import { normalizeLocalizedText } from '@/lib/localization';
import { ui } from '../_components/AdminUi';

function normalizeStat(stat = {}) {
  return {
    value: sanitizePlainText(stat.value || ''),
    label: sanitizeLocalizedText(normalizeLocalizedText(stat.label, '')),
  };
}

function normalizeHeroPill(pill = {}) {
  return {
    icon: pill.icon || 'fas fa-code',
    label: sanitizeLocalizedText(normalizeLocalizedText(pill.label, '')),
  };
}

function sanitizePlainText(value) {
  const text = String(value || '').trim();
  return text.toLowerCase() === 'test' ? '' : text;
}

function sanitizeLocalizedText(value) {
  const normalized = normalizeLocalizedText(value, '');
  return {
    id: sanitizePlainText(normalized.id),
    en: sanitizePlainText(normalized.en),
  };
}

function hasLocalizedValue(value) {
  return Boolean(value?.id?.trim() || value?.en?.trim());
}

function isPlaceholderTest(value) {
  const idText = value?.id?.trim().toLowerCase();
  const enText = value?.en?.trim().toLowerCase();
  return idText === 'test' || enText === 'test';
}

export default function HeroEditor({ initial }) {
  const legacyPills = [
    { icon: 'fas fa-code', label: normalizeLocalizedText(initial?.roleDev, '') },
    { icon: 'fas fa-server', label: normalizeLocalizedText(initial?.roleOps, '') },
  ].filter((pill) => hasLocalizedValue(pill.label));

  const sourcePills =
    Array.isArray(initial?.heroPills) && initial.heroPills.length > 0
      ? initial.heroPills
      : legacyPills;

  const [data, setData] = useState(() => ({
    name: sanitizeLocalizedText(normalizeLocalizedText(initial?.name, '')),
    tagline: sanitizeLocalizedText(normalizeLocalizedText(initial?.tagline, '')),
    description: sanitizeLocalizedText(normalizeLocalizedText(initial?.description, '')),
    heroPills: sourcePills
      .map(normalizeHeroPill)
      .filter((pill) => hasLocalizedValue(pill.label) && !isPlaceholderTest(pill.label)),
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
  const setPill = (i, key, val) => {
    const heroPills = [...(data.heroPills || [])];
    heroPills[i] = { ...heroPills[i], [key]: val };
    setData((d) => ({ ...d, heroPills }));
  };
  const addPill = () => setData((d) => ({
    ...d,
    heroPills: [...(d.heroPills || []), { icon: 'fas fa-code', label: { id: '', en: '' } }],
  }));
  const removePill = (i) => setData((d) => ({
    ...d,
    heroPills: (d.heroPills || []).filter((_, idx) => idx !== i),
  }));

  const save = async () => {
    setSaving(true);
    const payload = {
      name: sanitizeLocalizedText(data.name),
      tagline: sanitizeLocalizedText(data.tagline),
      description: sanitizeLocalizedText(data.description),
      roleDev: sanitizeLocalizedText(data.heroPills?.[0]?.label),
      roleOps: sanitizeLocalizedText(data.heroPills?.[1]?.label),
      heroPills: (data.heroPills || [])
        .map((pill) => ({
          icon: pill?.icon || 'fas fa-code',
          label: sanitizeLocalizedText(pill?.label),
        }))
        .filter((pill) => hasLocalizedValue(pill.label) && !isPlaceholderTest(pill.label)),
      stats: (data.stats || []).map((stat) => ({
        value: sanitizePlainText(stat?.value || ''),
        label: sanitizeLocalizedText(stat?.label),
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
      <div className={ui.card}>
        <div className={ui.cardTitle}><i className="fas fa-star" /> Hero Section</div>
        <div className={ui.form}>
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
          <div className={ui.sectionTitle}><i className="fas fa-tags" /> Hero Pills</div>
          {(data.heroPills || []).map((pill, index) => (
            <div key={index} className="grid items-end gap-3 rounded-xl border border-[#2B3242] bg-[#111827] p-3 lg:grid-cols-[1fr_1fr_auto]">
              <IconClassPicker
                label="Icon"
                value={pill.icon || ''}
                onChange={(value) => setPill(index, 'icon', value)}
              />
              <LocalizedTextField
                label={`Label Pill ${index + 1}`}
                value={pill.label}
                onChange={(value) => setPill(index, 'label', value)}
                placeholderId="Full Stack Developer"
                placeholderEn="Full Stack Developer"
              />
              <button
                type="button"
                className={`${ui.btn} ${ui.btnDanger} self-end`}
                onClick={() => removePill(index)}
              >
                <i className="fas fa-trash" />
              </button>
            </div>
          ))}
          <button type="button" className={`${ui.btn} ${ui.btnGhost} w-fit`} onClick={addPill}>
            <i className="fas fa-plus" /> Tambah Pill
          </button>
          <div className={ui.sectionTitle}><i className="fas fa-chart-bar" /> Stats</div>
          {(data.stats || []).map((s, i) => (
            <div key={i} className="grid items-end gap-3 lg:grid-cols-[1fr_1fr_auto]">
              <div className={ui.field}>
                <label className={ui.label}>Nilai</label>
                <input className={ui.input} value={s.value} onChange={(e) => setStat(i, 'value', e.target.value)} />
              </div>
              <LocalizedTextField
                label="Label"
                value={s.label}
                onChange={(value) => setStat(i, 'label', value)}
              />
              <button type="button" className={`${ui.btn} ${ui.btnDanger} self-end`} onClick={() => removeStat(i)}>
                <i className="fas fa-trash" />
              </button>
            </div>
          ))}
          <button type="button" className={`${ui.btn} ${ui.btnGhost} w-fit`} onClick={addStat}><i className="fas fa-plus" /> Tambah Stat</button>
          <div className={ui.saveRow}>
            <button type="button" className={`${ui.btn} ${ui.btnPrimary}`} onClick={save} disabled={saving}>
              <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
