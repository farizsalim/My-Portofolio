'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import LocalizedTextField from '../_components/LocalizedTextField';
import { normalizeLocalizedText, getLocalizedText } from '@/lib/localization';
import { ui } from '../_components/AdminUi';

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
        <div className={ui.card}>
          <div className={ui.cardTitle}><i className="fas fa-pen" /> {editData._id === 'new' ? 'Tambah' : 'Edit'} Experience</div>
          <div className={ui.form}>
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
            <div className={ui.field}>
              <label className={ui.label}>Link Sertifikat</label>
              <input
                className={ui.input}
                value={editData.certificateUrl || ''}
                onChange={(e) => setEditData((d) => ({ ...d, certificateUrl: e.target.value }))}
                placeholder="https://..."
              />
            </div>
            <div className={ui.saveRow}>
              <button className={`${ui.btn} ${ui.btnGhost}`} onClick={() => setEditData(null)}>Batal</button>
              <button className={`${ui.btn} ${ui.btnPrimary}`} onClick={save} disabled={saving}>
                <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className={ui.card}>
          <div className={ui.cardTitle}><i className="fas fa-briefcase" /> Experience</div>
          <div className={ui.tableWrap}>
          <table className={ui.table}>
            <thead><tr><th className={ui.th}>Judul</th><th className={ui.th}>Periode</th><th className={ui.th}>Sertifikat</th><th className={ui.th}>Aksi</th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id || item.title}>
                  <td className={ui.td}>{getLocalizedText(item.title, 'id', '')}</td>
                  <td className={`${ui.td} whitespace-nowrap text-cyan-300`}>{getLocalizedText(item.date, 'id', '')}</td>
                  <td className={ui.td}>
                    {item.certificateUrl ? (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`${ui.btn} ${ui.btnGhost}`}
                      >
                        <i className="fas fa-eye" /> Preview
                      </a>
                    ) : (
                      <span className="text-sm text-[#A4886B]">-</span>
                    )}
                  </td>
                  <td className={ui.td}>
                    <div className={ui.actions}>
                      <button className={`${ui.btn} ${ui.btnGhost}`} onClick={() => setEditData({ ...item })}><i className="fas fa-pen" /></button>
                      {item._id && <button className={`${ui.btn} ${ui.btnDanger}`} onClick={() => del(item._id)}><i className="fas fa-trash" /></button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <div className="mt-4">
            <button className={`${ui.btn} ${ui.btnGhost}`}
              onClick={() => setEditData({ _id: 'new', title: '', date: '', desc: '', certificateUrl: '' })}>
              <i className="fas fa-plus" /> Tambah Experience
            </button>
          </div>
        </div>
      )}
    </>
  );
}
