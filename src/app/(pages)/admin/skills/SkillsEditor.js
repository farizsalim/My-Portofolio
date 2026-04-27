'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';

function norm(category) {
  if (!category || typeof category !== 'object') return null;

  return {
    icon: '',
    title: '',
    desc: '',
    ...category,
    items: Array.isArray(category.items)
      ? category.items.map((item) => ({
          icon: '',
          name: '',
          level: '',
          ...(item || {}),
        }))
      : [],
  };
}

export default function SkillsEditor({ initial }) {
  const [categories, setCategories] = useState(() =>
    (Array.isArray(initial) ? initial : []).map(norm).filter(Boolean)
  );
  const [editData, setEditData] = useState(null);
  const [saving, setSaving] = useState(false);
  const { show } = useToast();

  const startEdit = (category) => setEditData(norm(category));
  const cancelEdit = () => setEditData(null);

  const setField = (key, value) => {
    setEditData((current) => ({ ...current, [key]: value }));
  };

  const setItem = (index, key, value) => {
    setEditData((current) => {
      const items = [...(current?.items || [])];
      items[index] = { ...(items[index] || {}), [key]: value };
      return { ...current, items };
    });
  };

  const addItem = () => {
    setEditData((current) => ({
      ...current,
      items: [...(current?.items || []), { icon: '', name: '', level: '' }],
    }));
  };

  const removeItem = (index) => {
    setEditData((current) => ({
      ...current,
      items: (current?.items || []).filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const saveEdit = async () => {
    if (!editData) return;

    setSaving(true);
    const isNew = !editData._id || editData._id === 'new';
    const payload = { ...editData };

    if (isNew) delete payload._id;

    const response = await fetch(
      isNew ? '/api/portfolio/skills' : `/api/portfolio/skills/${editData._id}`,
      {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );

    setSaving(false);

    if (!response.ok) {
      show('Gagal menyimpan.', 'error');
      return;
    }

    const saved = norm(await response.json());
    setCategories((current) =>
      isNew
        ? [...current, saved]
        : current.map((category) => (category._id === saved._id ? saved : category))
    );
    cancelEdit();
    show('Tersimpan!', 'success');
  };

  const deleteCategory = async (id) => {
    if (!confirm('Hapus kategori ini?')) return;

    const response = await fetch(`/api/portfolio/skills/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      show('Gagal menghapus.', 'error');
      return;
    }

    setCategories((current) => current.filter((category) => category._id !== id));
    show('Dihapus.', 'success');
  };

  if (editData) {
    return (
      <>
        <div className="adm-card">
          <div className="adm-card-title">
            <i className="fas fa-pen" />{' '}
            {!editData._id || editData._id === 'new' ? 'Tambah' : 'Edit'} Kategori
          </div>

          <div className="adm-form">
            <div className="adm-form-row">
              <div className="adm-field">
                <label className="adm-label">Icon Class (FA)</label>
                <input
                  className="adm-input"
                  value={editData.icon}
                  onChange={(event) => setField('icon', event.target.value)}
                />
              </div>
              <div className="adm-field">
                <label className="adm-label">Judul Kategori</label>
                <input
                  className="adm-input"
                  value={editData.title}
                  onChange={(event) => setField('title', event.target.value)}
                />
              </div>
            </div>

            <div className="adm-field">
              <label className="adm-label">Deskripsi</label>
              <input
                className="adm-input"
                value={editData.desc}
                onChange={(event) => setField('desc', event.target.value)}
              />
            </div>

            <div className="adm-card-title" style={{ marginBottom: 8 }}>
              <i className="fas fa-list" /> Skills
            </div>

            {(editData.items || []).map((item, index) => (
              <div key={index} className="adm-form-row" style={{ alignItems: 'flex-end' }}>
                <div className="adm-field">
                  <label className="adm-label">Icon</label>
                  <input
                    className="adm-input"
                    value={item.icon}
                    onChange={(event) => setItem(index, 'icon', event.target.value)}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Nama</label>
                  <input
                    className="adm-input"
                    value={item.name}
                    onChange={(event) => setItem(index, 'name', event.target.value)}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Level</label>
                  <input
                    className="adm-input"
                    value={item.level}
                    onChange={(event) => setItem(index, 'level', event.target.value)}
                  />
                </div>
                <button
                  type="button"
                  className="adm-btn adm-btn-danger"
                  onClick={() => removeItem(index)}
                  style={{ alignSelf: 'flex-end' }}
                >
                  <i className="fas fa-trash" />
                </button>
              </div>
            ))}

            <button type="button" className="adm-btn adm-btn-ghost" onClick={addItem}>
              <i className="fas fa-plus" /> Tambah Skill
            </button>

            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
              <button type="button" className="adm-btn adm-btn-ghost" onClick={cancelEdit}>
                Batal
              </button>
              <button
                type="button"
                className="adm-btn adm-btn-primary"
                onClick={saveEdit}
                disabled={saving}
              >
                <i className="fas fa-save" />
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-title">
          <i className="fas fa-code" /> Skill Categories
        </div>
        <table className="adm-table">
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Jumlah Skill</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr key={category._id || index}>
                <td>
                  <i className={category.icon} style={{ marginRight: 8, color: '#A78BFA' }} />
                  {category.title}
                </td>
                <td>{(category.items || []).length} skills</td>
                <td>
                  <div className="adm-actions">
                    <button
                      type="button"
                      className="adm-btn adm-btn-ghost"
                      onClick={() => startEdit(category)}
                    >
                      <i className="fas fa-pen" />
                    </button>
                    {category._id ? (
                      <button
                        type="button"
                        className="adm-btn adm-btn-danger"
                        onClick={() => deleteCategory(category._id)}
                      >
                        <i className="fas fa-trash" />
                      </button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: 16 }}>
          <button
            type="button"
            className="adm-btn adm-btn-ghost"
            onClick={() =>
              startEdit({ _id: 'new', icon: 'fas fa-code', title: '', desc: '', items: [] })
            }
          >
            <i className="fas fa-plus" /> Tambah Kategori
          </button>
        </div>
      </div>
    </>
  );
}
