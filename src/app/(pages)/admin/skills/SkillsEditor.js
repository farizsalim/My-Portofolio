'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import LocalizedTextField from '../_components/LocalizedTextField';
import { normalizeLocalizedText, getLocalizedText } from '@/lib/localization';
import { ui } from '../_components/AdminUi';

function norm(category) {
  if (!category || typeof category !== 'object') return null;

  return {
    ...category,
    icon: category.icon || '',
    title: normalizeLocalizedText(category.title, ''),
    desc: normalizeLocalizedText(category.desc, ''),
    items: Array.isArray(category.items)
      ? category.items.map((item) => ({
          ...(item || {}),
          icon: item?.icon || '',
          name: normalizeLocalizedText(item?.name, ''),
          level: normalizeLocalizedText(item?.level, ''),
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
      items: [...(current?.items || []), { icon: '', name: { id: '', en: '' }, level: { id: '', en: '' } }],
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
        <div className={ui.card}>
          <div className={ui.cardTitle}>
            <i className="fas fa-pen" />{' '}
            {!editData._id || editData._id === 'new' ? 'Tambah' : 'Edit'} Kategori
          </div>

          <div className={ui.form}>
            <div className={ui.row}>
              <div className={ui.field}>
                <label className={ui.label}>Icon Class (FA)</label>
                <input
                  className={ui.input}
                  value={editData.icon}
                  onChange={(event) => setField('icon', event.target.value)}
                />
              </div>
            </div>

            <LocalizedTextField
              label="Judul Kategori"
              value={editData.title}
              onChange={(value) => setField('title', value)}
            />

            <LocalizedTextField
              label="Deskripsi"
              value={editData.desc}
              onChange={(value) => setField('desc', value)}
            />

            <div className={ui.sectionTitle}>
              <i className="fas fa-list" /> Skills
            </div>

            {(editData.items || []).map((item, index) => (
              <div key={index} className="grid items-end gap-3 xl:grid-cols-[1fr_1fr_1fr_auto]">
                <div className={ui.field}>
                  <label className={ui.label}>Icon</label>
                  <input
                    className={ui.input}
                    value={item.icon}
                    onChange={(event) => setItem(index, 'icon', event.target.value)}
                  />
                </div>
                <LocalizedTextField
                  label="Nama"
                  value={item.name}
                  onChange={(value) => setItem(index, 'name', value)}
                />
                <LocalizedTextField
                  label="Level"
                  value={item.level}
                  onChange={(value) => setItem(index, 'level', value)}
                />
                <button
                  type="button"
                  className={`${ui.btn} ${ui.btnDanger} self-end`}
                  onClick={() => removeItem(index)}
                >
                  <i className="fas fa-trash" />
                </button>
              </div>
            ))}

            <button type="button" className={`${ui.btn} ${ui.btnGhost} w-fit`} onClick={addItem}>
              <i className="fas fa-plus" /> Tambah Skill
            </button>

            <div className={ui.saveRow}>
              <button type="button" className={`${ui.btn} ${ui.btnGhost}`} onClick={cancelEdit}>
                Batal
              </button>
              <button
                type="button"
                className={`${ui.btn} ${ui.btnPrimary}`}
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
      <div className={ui.card}>
        <div className={ui.cardTitle}>
          <i className="fas fa-code" /> Skill Categories
        </div>
        <div className={ui.tableWrap}>
        <table className={ui.table}>
          <thead>
            <tr>
              <th className={ui.th}>Kategori</th>
              <th className={ui.th}>Jumlah Skill</th>
              <th className={ui.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr key={category._id || index}>
                <td className={ui.td}>
                  <i className={`${category.icon} mr-2 text-cyan-300`} />
                  {getLocalizedText(category.title, 'id', '')}
                </td>
                <td className={ui.td}>{(category.items || []).length} skills</td>
                <td className={ui.td}>
                  <div className={ui.actions}>
                    <button
                      type="button"
                      className={`${ui.btn} ${ui.btnGhost}`}
                      onClick={() => startEdit(category)}
                    >
                      <i className="fas fa-pen" />
                    </button>
                    {category._id ? (
                      <button
                        type="button"
                        className={`${ui.btn} ${ui.btnDanger}`}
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
        </div>

        <div className="mt-4">
          <button
            type="button"
            className={`${ui.btn} ${ui.btnGhost}`}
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
