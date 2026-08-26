'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import LocalizedTextField from '../_components/LocalizedTextField';
import { normalizeLocalizedText, getLocalizedText } from '@/lib/localization';
import { ui } from '../_components/AdminUi';

const blank = () => ({
  imageUrl: '',
  title: { id: '', en: '' },
  desc: { id: '', en: '' },
  tags: [],
  repo: '#',
  demo: '#',
  demoLabel: { id: 'Demo', en: 'Demo' },
});

function normalizeProject(project = {}) {
  return {
    ...project,
    title: normalizeLocalizedText(project.title, ''),
    desc: normalizeLocalizedText(project.desc, ''),
    demoLabel: normalizeLocalizedText(project.demoLabel, 'Demo'),
    tags: [...(project.tags || [])],
  };
}

export default function ProjectsEditor({ initial }) {
  const [projects, setProjects] = useState((initial || []).map(normalizeProject));
  const [editData, setEditData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const { show } = useToast();

  const startEdit = (p) => setEditData(normalizeProject(p));
  const cancelEdit = () => setEditData(null);

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('variant', 'project');

    const res = await fetch('/api/portfolio/projects/upload', {
      method: 'POST',
      body: formData,
    });

    const payload = await res.json();
    if (!res.ok) {
      throw new Error(payload.error || 'Upload gagal.');
    }

    return payload.url;
  };

  const onImageFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const url = await uploadImage(file);
      setEditData((d) => ({ ...d, imageUrl: url }));
      show('Gambar project berhasil diupload.', 'success');
    } catch (error) {
      show(error.message || 'Upload gambar project gagal.', 'error');
    } finally {
      setUploadingImage(false);
      event.target.value = '';
    }
  };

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
        isNew
          ? [...prev, normalizeProject(saved)]
          : prev.map((p) => (p._id === saved._id ? normalizeProject(saved) : p))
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
        <div className={ui.card}>
          <div className={ui.cardTitle}><i className="fas fa-pen" /> {editData._id === 'new' ? 'Tambah' : 'Edit'} Project</div>
          <div className={ui.form}>
            <div className={ui.field}>
              <label className={ui.label}>Gambar Project</label>
              <input
                className={ui.input}
                value={editData.imageUrl || ''}
                onChange={(e) => setEditData((d) => ({ ...d, imageUrl: e.target.value }))}
                placeholder="/api/uploads/projects/project-...webp atau URL gambar"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2.5">
                <label className={`${ui.btn} ${ui.btnGhost} ${uploadingImage ? 'cursor-wait opacity-70' : 'cursor-pointer'}`}>
                  <i className="fas fa-upload" /> {uploadingImage ? 'Mengupload...' : 'Upload Gambar'}
                  <input type="file" accept="image/*" onChange={onImageFileChange} disabled={uploadingImage} hidden />
                </label>
                {editData.imageUrl ? (
                  <a href={editData.imageUrl} target="_blank" rel="noreferrer" className={`${ui.btn} ${ui.btnGhost}`}>
                    <i className="fas fa-eye" /> Preview
                  </a>
                ) : null}
              </div>
            </div>
            <div className={ui.row}>
              <div className={ui.field}>
                <LocalizedTextField
                  label="Judul"
                  value={editData.title}
                  onChange={(value) => setEditData((d) => ({ ...d, title: value }))}
                />
              </div>
            </div>
            <LocalizedTextField
              label="Deskripsi"
              value={editData.desc}
              onChange={(value) => setEditData((d) => ({ ...d, desc: value }))}
              multiline
            />
            <div className={ui.field}>
              <label className={ui.label}>Tags (pisah koma)</label>
              <input className={ui.input} value={(editData.tags || []).join(', ')}
                onChange={(e) => setEditData((d) => ({ ...d, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) }))} />
            </div>
            <div className={ui.row}>
              <div className={ui.field}>
                <label className={ui.label}>Repo URL</label>
                <input className={ui.input} value={editData.repo} onChange={(e) => setEditData((d) => ({ ...d, repo: e.target.value }))} />
              </div>
              <div className={ui.field}>
                <label className={ui.label}>Demo URL</label>
                <input className={ui.input} value={editData.demo} onChange={(e) => setEditData((d) => ({ ...d, demo: e.target.value }))} />
              </div>
            </div>
            <LocalizedTextField
              label="Label Tombol Demo"
              value={editData.demoLabel}
              onChange={(value) => setEditData((d) => ({ ...d, demoLabel: value }))}
            />
            <div className={ui.saveRow}>
              <button className={`${ui.btn} ${ui.btnGhost}`} onClick={cancelEdit}>Batal</button>
              <button className={`${ui.btn} ${ui.btnPrimary}`} onClick={save} disabled={saving}>
                <i className="fas fa-save" />{saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className={ui.card}>
          <div className={ui.cardTitle}><i className="fas fa-folder" /> Projects</div>
          <div className={ui.tableWrap}>
          <table className={ui.table}>
            <thead><tr><th>Judul</th><th>Tags</th><th>Aksi</th></tr></thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id || p.title}>
                  <td className={ui.td}>
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt={p.title || 'Project'}
                        className="mr-2 inline h-10 w-10 rounded-lg object-cover align-middle"
                      />
                    ) : (
                      <span className="mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#111827] text-[10px] font-bold text-cyan-300 align-middle">
                        N/A
                      </span>
                    )}
                    {getLocalizedText(p.title, 'id', '')}
                  </td>
                  <td className={ui.td}>{(p.tags || []).map((t) => <span className={ui.tag} key={t}>{t}</span>)}</td>
                  <td className={ui.td}>
                    <div className={ui.actions}>
                      <button className={`${ui.btn} ${ui.btnGhost}`} onClick={() => startEdit(p)}><i className="fas fa-pen" /></button>
                      {p._id && <button className={`${ui.btn} ${ui.btnDanger}`} onClick={() => del(p._id)}><i className="fas fa-trash" /></button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <div className="mt-4">
            <button className={`${ui.btn} ${ui.btnGhost}`} onClick={() => startEdit({ ...blank(), _id: 'new' })}>
              <i className="fas fa-plus" /> Tambah Project
            </button>
          </div>
        </div>
      )}
    </>
  );
}
