'use client';

import { useState } from 'react';
import { useToast } from '../_components/Toast';
import LocalizedTextField from '../_components/LocalizedTextField';
import IconClassPicker from '../_components/IconClassPicker';
import { normalizeLocalizedText } from '@/lib/localization';
import { ui } from '../_components/AdminUi';

function normalizeGalleryItem(item = {}) {
  return {
    icon: item.icon || 'fas fa-building',
    label: normalizeLocalizedText(item.label, ''),
    caption: normalizeLocalizedText(item.caption, ''),
    imageUrl: item.imageUrl || '',
  };
}

export default function AboutEditor({ initial }) {
  const [data, setData] = useState(() => ({
    ...initial,
    name: normalizeLocalizedText(initial?.name, ''),
    title: normalizeLocalizedText(initial?.title, ''),
    bio: normalizeLocalizedText(initial?.bio, ''),
    gallery: (initial?.gallery || []).map(normalizeGalleryItem),
  }));
  const [saving, setSaving] = useState(false);
  const [uploadingProfile, setUploadingProfile] = useState(false);
  const [uploadingGalleryIndex, setUploadingGalleryIndex] = useState(null);
  const { show } = useToast();

  const notifyAboutUpdated = () => {
    const stamp = String(Date.now());
    try {
      localStorage.setItem('portfolio:about-updated', stamp);
    } catch {
      // Ignore if storage is blocked by browser policy.
    }
  };

  const set = (key, val) => setData((d) => ({ ...d, [key]: val }));
  const setGallery = (i, key, val) => {
    const gallery = [...(data.gallery || [])];
    gallery[i] = { ...gallery[i], [key]: val };
    setData((d) => ({ ...d, gallery }));
  };
  const addGallery = () =>
    setData((d) => ({ ...d, gallery: [...(d.gallery || []), normalizeGalleryItem()] }));
  const removeGallery = (i) =>
    setData((d) => ({ ...d, gallery: d.gallery.filter((_, idx) => idx !== i) }));

  const uploadImage = async (file, variant) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('variant', variant);

    const res = await fetch('/api/portfolio/about/upload', {
      method: 'POST',
      body: formData,
    });

    const payload = await res.json();
    if (!res.ok) {
      throw new Error(payload.error || 'Upload gagal.');
    }

    return payload.url;
  };

  const onProfileFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingProfile(true);
      const url = await uploadImage(file, 'profile');
      set('photoUrl', url);
      notifyAboutUpdated();
      show('Foto profil berhasil diupload.', 'success');
    } catch (error) {
      show(error.message || 'Upload foto profil gagal.', 'error');
    } finally {
      setUploadingProfile(false);
      event.target.value = '';
    }
  };

  const onGalleryFileChange = async (index, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingGalleryIndex(index);
      const url = await uploadImage(file, 'gallery');
      setGallery(index, 'imageUrl', url);
      notifyAboutUpdated();
      show('Logo berhasil diupload.', 'success');
    } catch (error) {
      show(error.message || 'Upload logo gagal.', 'error');
    } finally {
      setUploadingGalleryIndex(null);
      event.target.value = '';
    }
  };

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/portfolio/about', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setSaving(false);
    if (res.ok) notifyAboutUpdated();
    show(res.ok ? 'About tersimpan!' : 'Gagal menyimpan.', res.ok ? 'success' : 'error');
  };

  return (
    <>
      <div className={ui.card}>
        <div className={ui.cardTitle}><i className="fas fa-user" /> Profile</div>
        <div className={ui.form}>
          <LocalizedTextField label="Nama" value={data.name} onChange={(value) => set('name', value)} />
          <LocalizedTextField label="Title / Role" value={data.title} onChange={(value) => set('title', value)} />
          <LocalizedTextField label="Bio" value={data.bio} onChange={(value) => set('bio', value)} multiline />
          <div className={ui.field}>
            <label className={ui.label}>Foto Profil</label>
            <input className={ui.input} value={data.photoUrl || ''} onChange={(e) => set('photoUrl', e.target.value)} placeholder="/api/uploads/about/profile-...webp atau URL gambar" />
            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <label className={`${ui.btn} ${ui.btnGhost} ${uploadingProfile ? 'cursor-wait opacity-70' : 'cursor-pointer'}`}>
                <i className="fas fa-upload" /> {uploadingProfile ? 'Mengupload...' : 'Upload Foto Profil'}
                <input type="file" accept="image/*" onChange={onProfileFileChange} disabled={uploadingProfile} hidden />
              </label>
              {data.photoUrl ? (
                <a href={data.photoUrl} target="_blank" rel="noreferrer" className={`${ui.btn} ${ui.btnGhost}`}>
                  <i className="fas fa-eye" /> Preview
                </a>
              ) : null}
            </div>
          </div>
          <div className={ui.row}>
            <div className={ui.field}>
              <label className={ui.label}>GitHub</label>
              <input className={ui.input} value={data.github || ''} onChange={(e) => set('github', e.target.value)} />
            </div>
            <div className={ui.field}>
              <label className={ui.label}>LinkedIn</label>
              <input className={ui.input} value={data.linkedin || ''} onChange={(e) => set('linkedin', e.target.value)} />
            </div>
          </div>
          <div className={ui.row}>
            <div className={ui.field}>
              <label className={ui.label}>Instagram</label>
              <input className={ui.input} value={data.instagram || ''} onChange={(e) => set('instagram', e.target.value)} />
            </div>
            <div className={ui.field}>
              <label className={ui.label}>Email (mailto:)</label>
              <input className={ui.input} value={data.email || ''} onChange={(e) => set('email', e.target.value)} />
            </div>
          </div>
        </div>
      </div>

      <div className={ui.card}>
        <div className={ui.cardTitle}><i className="fas fa-building" /> Company Logos</div>
        <div className={ui.form}>
          {(data.gallery || []).map((g, i) => (
            <div key={i} className="rounded-xl border border-[#2B3242] bg-[#111827] p-4">
              <IconClassPicker
                label="Icon Fallback"
                value={g.icon || ''}
                onChange={(value) => setGallery(i, 'icon', value)}
              />
              <LocalizedTextField
                label="Nama Perusahaan / Organisasi"
                value={g.label}
                onChange={(value) => setGallery(i, 'label', value)}
              />
              <LocalizedTextField
                label="Keterangan Singkat"
                value={g.caption}
                onChange={(value) => setGallery(i, 'caption', value)}
                multiline
              />
              <div className={`${ui.field} mt-2`}>
                <label className={ui.label}>URL Logo (opsional)</label>
                <input className={ui.input} value={g.imageUrl} onChange={(e) => setGallery(i, 'imageUrl', e.target.value)} />
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <label className={`${ui.btn} ${ui.btnGhost} ${uploadingGalleryIndex === i ? 'cursor-wait opacity-70' : 'cursor-pointer'}`}>
                    <i className="fas fa-image" /> {uploadingGalleryIndex === i ? 'Mengupload...' : 'Upload Logo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => onGalleryFileChange(i, e)}
                      disabled={uploadingGalleryIndex === i}
                      hidden
                    />
                  </label>
                  {g.imageUrl ? (
                    <a href={g.imageUrl} target="_blank" rel="noreferrer" className={`${ui.btn} ${ui.btnGhost}`}>
                      <i className="fas fa-eye" /> Preview
                    </a>
                  ) : null}
                </div>
              </div>
              <div className="mt-2">
                <button className={`${ui.btn} ${ui.btnDanger}`} onClick={() => removeGallery(i)}>
                  <i className="fas fa-trash" /> Hapus
                </button>
              </div>
            </div>
          ))}
          <button className={`${ui.btn} ${ui.btnGhost} w-fit`} onClick={addGallery}><i className="fas fa-plus" /> Tambah Logo</button>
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
