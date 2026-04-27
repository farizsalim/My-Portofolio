'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await signIn('credentials', {
      redirect: false,
      username: form.username,
      password: form.password,
    });
    setLoading(false);
    if (res?.ok) {
      router.replace('/admin');
      router.refresh();
    } else {
      setError('Username atau password salah.');
    }
  };

  return (
    <div className="adm-login-page">
      <div className="adm-login-shell">
        <div className="adm-login-showcase">
          <span className="adm-login-kicker">Private Workspace</span>
          <h1>Masuk ke control center untuk mengelola semua section landing page.</h1>
          <p>
            Area admin ini dipakai untuk mengatur hero, about, skills, projects, experience,
            contact, dan footer tanpa menyentuh komponen public secara manual.
          </p>
          <div className="adm-login-points">
            <div className="adm-login-point">
              <i className="fas fa-sparkles" />
              <span>Edit konten dengan struktur yang sudah rapi</span>
            </div>
            <div className="adm-login-point">
              <i className="fas fa-chart-line" />
              <span>Pantau kesiapan isi landing page dari dashboard</span>
            </div>
            <div className="adm-login-point">
              <i className="fas fa-globe" />
              <span>Perubahan langsung terhubung ke website utama</span>
            </div>
          </div>

          <div className="adm-login-preview-card">
            <div className="adm-login-preview-label">CMS Features</div>
            <div className="adm-login-preview-grid">
              <div>
                <strong>7</strong>
                <span>Editor section</span>
              </div>
              <div>
                <strong>Live</strong>
                <span>Linked to landing page</span>
              </div>
              <div>
                <strong>MongoDB</strong>
                <span>Single source of truth</span>
              </div>
            </div>
          </div>

          <div className="adm-login-footnote">Hanya akun admin yang memiliki akses ke area ini.</div>
        </div>

        <div className="adm-login-card">
          <div className="adm-login-logo">
            <div className="adm-login-logo-icon">
              <i className="fas fa-code" />
            </div>
            <div className="adm-login-logo-text">
              <h1>Portfolio CMS</h1>
              <p>Masuk untuk mengelola konten</p>
            </div>
          </div>

          <form className="adm-form" onSubmit={handleSubmit}>
            <div className="adm-field">
              <label className="adm-label">Username</label>
              <input
                className="adm-input"
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
                autoComplete="username"
                placeholder="admin"
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">Password</label>
              <input
                className="adm-input"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>
            {error && <p className="adm-error"><i className="fas fa-circle-exclamation" />{error}</p>}
            <button className="adm-btn adm-btn-primary adm-login-submit" type="submit" disabled={loading}>
              {loading ? <><i className="fas fa-spinner fa-spin" /> Masuk...</> : <><i className="fas fa-arrow-right-to-bracket" /> Masuk</>}
            </button>
          </form>

          <div className="adm-login-help">
            <span><i className="fas fa-shield-halved" /> Authenticated with NextAuth</span>
            <span><i className="fas fa-database" /> Connected to MongoDB content store</span>
          </div>
        </div>
      </div>
    </div>
  );
}
