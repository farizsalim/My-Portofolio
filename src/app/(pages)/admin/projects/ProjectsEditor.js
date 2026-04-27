'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';

const blank = () => ({ icon: 'fas fa-folder', title: '', desc: '', tags: [], repo: '#', demo: '#', demoLabel: 'Demo' });

export default function ProjectsEditor({ initial }) {
  const [projects, setProjects] = useState(initial || []);
  const [editData, setEditData] = useState(null);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  const startEdit = (p) => setEditData({ ...p, tags: [...(p.tags || [])] });
  const cancelEdit = () => setEditData(null);

  const save = async () => {
    setSaving(true);
    const isNew = !editData._id || editData._id === 'new';
    const url = isNew ? '/api/portfolio/projects' : `/api/portfolio/projects/${editData._id}`;
    const res = await fetch(url, {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editData),
    });
    setSaving(false);
    if (res.ok) {
      const saved = await res.json();
      setProjects((prev) =>
        isNew ? [...prev, saved] : prev.map((p) => (p._id === saved._id ? saved : p))
      );
      cancelEdit();
      show('Tersimpan!', 'success');
    } else show('Gagal menyimpan.', 'error');
  };

  const del = async (id) => {
    if (!confirm('Hapus project ini?')) return;
    const res = await fetch(`/api/portfolio/projects/${id}`, { method: 'DELETE' });
    if (res.ok) { setProjects((prev) => prev.filter((p) => p._id !== id)); show('Dihapus.', 'success'); }
  };

  return (
    <>
      {editData ? (
        <div className="adm-card">
          <div className="adm-card-title"><i className="fas fa-pen" /> {editData._id === 'new' ? 'Tambah' : 'Edit'} Project</div>
          <div className="adm-form">
            <div className="adm-form-row">
              <div className="adm-field">
                <label className="adm-label">Icon Class (FA)</label>
                <input className="adm-input" value={editData.icon} onChange={(e) => setEditData((d) => ({ ...d, icon: e.target.value }))} />
              </div>
              <div className="adm-field">
                <label className="adm-label">Judul</label>
                <input className="adm-input" value={editData.title} onChange={(e) => setEditData((d) => ({ ...d, title: e.target.value }))} />
              </div>
            </div>
            <div className="adm-field">
              <label className="adm-label">Deskripsi</label>
              <textarea className="adm-textarea" value={editData.desc} onChange={(e) => setEditData((d) => ({ ...d, desc: e.target.value }))} />
            </div>
            <div className="adm-field">
              <label className="adm-label">Tags (pisah koma)</label>
              <input className="adm-input" value={(editData.tags || []).join(', ')}
                onChange={(e) => setEditData((d) => ({ ...d, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) }))} />
            </div>
            <div className="adm-form-row">
              <div className="adm-field">
                <label className="adm-label">Repo URL</label>
                <input className="adm-input" value={editData.repo} onChange={(e) => setEditData((d) => ({ ...d, repo: e.target.value }))} />
              </div>
              <div className="adm-field">
                <label className="adm-label">Demo URL</label>
                <input className="adm-input" value={editData.demo} onChange={(e) => setEditData((d) => ({ ...d, demo: e.target.value }))} />
              </div>
            </div>
            <div className="adm-field">
              <label className="adm-label">Label Tombol Demo</label>
              <input className="adm-input" value={editData.demoLabel} onChange={(e) => setEditData((d) => ({ ...d, demoLabel: e.target.value }))} />
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
              <button className="adm-btn adm-btn-ghost" onClick={cancelEdit}>Batal</button>
              <button className="adm-btn adm-btn-primary" onClick={save} disabled={saving}>
                <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="adm-card">
          <div className="adm-card-title"><i className="fas fa-folder" /> Projects</div>
          <table className="adm-table">
            <thead><tr><th>Judul</th><th>Tags</th><th>Aksi</th></tr></thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id || p.title}>
                  <td><i className={p.icon} style={{ marginRight: 8, color: '#F59E0B' }} />{p.title}</td>
                  <td>{(p.tags || []).map((t) => <span className="adm-tag" key={t}>{t}</span>)}</td>
                  <td>
                    <div className="adm-actions">
                      <button className="adm-btn adm-btn-ghost" onClick={() => startEdit(p)}><i className="fas fa-pen" /></button>
                      {p._id && <button className="adm-btn adm-btn-danger" onClick={() => del(p._id)}><i className="fas fa-trash" /></button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 16 }}>
            <button className="adm-btn adm-btn-ghost" onClick={() => startEdit({ ...blank(), _id: 'new' })}>
              <i className="fas fa-plus" /> Tambah Project
            </button>
          </div>
        </div>
      )}
    </>
  );
}
