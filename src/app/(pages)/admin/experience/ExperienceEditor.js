'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import LocalizedTextField from '../_components/LocalizedTextField';
import { normalizeLocalizedText, getLocalizedText } from '@/lib/localization';

function normalizeExperience(item = {}) {
  return {
    ...item,
    title: normalizeLocalizedText(item.title, ''),
    date: normalizeLocalizedText(item.date, ''),
    desc: normalizeLocalizedText(item.desc, ''),
  };
}

export default function ExperienceEditor({ initial }) {
  const [items, setItems] = useState((initial || []).map(normalizeExperience));
  const [editData, setEditData] = useState(null);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  const save = async () => {
    setSaving(true);
    const isNew = !editData._id || editData._id === 'new';
    const url = isNew ? '/api/portfolio/experience' : `/api/portfolio/experience/${editData._id}`;
    const res = await fetch(url, {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editData),
    });
    setSaving(false);
    if (res.ok) {
      const saved = await res.json();
      setItems((prev) =>
        isNew
          ? [...prev, normalizeExperience(saved)]
          : prev.map((i) => (i._id === saved._id ? normalizeExperience(saved) : i))
      );
      setEditData(null);
      show('Tersimpan!', 'success');
    } else show('Gagal menyimpan.', 'error');
  };

  const del = async (id) => {
    if (!confirm('Hapus?')) return;
    const res = await fetch(`/api/portfolio/experience/${id}`, { method: 'DELETE' });
    if (res.ok) { setItems((prev) => prev.filter((i) => i._id !== id)); show('Dihapus.', 'success'); }
  };

  return (
    <>
      {editData ? (
        <div className="adm-card">
          <div className="adm-card-title"><i className="fas fa-pen" /> {editData._id === 'new' ? 'Tambah' : 'Edit'} Experience</div>
          <div className="adm-form">
            <LocalizedTextField
              label="Judul / Posisi"
              value={editData.title}
              onChange={(value) => setEditData((d) => ({ ...d, title: value }))}
            />
            <LocalizedTextField
              label="Periode"
              value={editData.date}
              onChange={(value) => setEditData((d) => ({ ...d, date: value }))}
            />
            <LocalizedTextField
              label="Deskripsi"
              value={editData.desc}
              onChange={(value) => setEditData((d) => ({ ...d, desc: value }))}
              multiline
            />
            <div className="adm-field">
              <label className="adm-label">Link Sertifikat</label>
              <input
                className="adm-input"
                value={editData.certificateUrl || ''}
                onChange={(e) => setEditData((d) => ({ ...d, certificateUrl: e.target.value }))}
                placeholder="https://..."
              />
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button className="adm-btn adm-btn-ghost" onClick={() => setEditData(null)}>Batal</button>
              <button className="adm-btn adm-btn-primary" onClick={save} disabled={saving}>
                <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="adm-card">
          <div className="adm-card-title"><i className="fas fa-briefcase" /> Experience</div>
          <table className="adm-table">
            <thead><tr><th>Judul</th><th>Periode</th><th>Sertifikat</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id || item.title}>
                  <td>{getLocalizedText(item.title, 'id', '')}</td>
                  <td style={{ color: '#F59E0B', whiteSpace: 'nowrap' }}>{getLocalizedText(item.date, 'id', '')}</td>
                  <td>
                    {item.certificateUrl ? (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="adm-btn adm-btn-ghost"
                        style={{ display: 'inline-flex' }}
                      >
                        <i className="fas fa-eye" /> Preview
                      </a>
                    ) : (
                      <span style={{ color: '#9C8A78', fontSize: '0.8rem' }}>-</span>
                    )}
                  </td>
                  <td>
                    <div className="adm-actions">
                      <button className="adm-btn adm-btn-ghost" onClick={() => setEditData({ ...item })}><i className="fas fa-pen" /></button>
                      {item._id && <button className="adm-btn adm-btn-danger" onClick={() => del(item._id)}><i className="fas fa-trash" /></button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 16 }}>
            <button className="adm-btn adm-btn-ghost"
              onClick={() => setEditData({ _id: 'new', title: '', date: '', desc: '', certificateUrl: '' })}>
              <i className="fas fa-plus" /> Tambah Experience
            </button>
          </div>
        </div>
      )}
    </>
  );
}
