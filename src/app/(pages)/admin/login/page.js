'use client';

export const dynamic = 'force-dynamic';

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
    <div className="min-h-screen bg-[#0A0C12] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="rounded-3xl border border-[#2B3242] bg-[#111620] p-6 sm:p-8">
          <span className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-200">Private Workspace</span>
          <h1 className="mt-4 max-w-[18ch] text-3xl font-semibold leading-tight tracking-tight text-[#EFF2F8] sm:text-4xl">Masuk ke control center untuk mengelola semua section landing page.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A7B2C8] sm:text-[15px]">
            Area admin ini dipakai untuk mengatur hero, about, skills, projects, experience,
            contact, dan footer tanpa menyentuh komponen public secara manual.
          </p>
          <div className="mt-6 grid gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-[#2B3242] bg-[#111827] px-4 py-3 text-sm text-[#D8E3F3]">
              <i className="fas fa-sparkles text-cyan-300" />
              <span>Edit konten dengan struktur yang sudah rapi</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-[#2B3242] bg-[#111827] px-4 py-3 text-sm text-[#D8E3F3]">
              <i className="fas fa-chart-line text-cyan-300" />
              <span>Pantau kesiapan isi landing page dari dashboard</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-[#2B3242] bg-[#111827] px-4 py-3 text-sm text-[#D8E3F3]">
              <i className="fas fa-globe text-cyan-300" />
              <span>Perubahan langsung terhubung ke website utama</span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#2B3242] bg-[#0F1624] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#97A3BC]">CMS Features</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div>
                <strong className="block text-base text-[#EFF2F8]">7</strong>
                <span className="text-xs text-[#97A3BC]">Editor section</span>
              </div>
              <div>
                <strong className="block text-base text-[#EFF2F8]">Live</strong>
                <span className="text-xs text-[#97A3BC]">Linked to landing page</span>
              </div>
              <div>
                <strong className="block text-base text-[#EFF2F8]">MongoDB</strong>
                <span className="text-xs text-[#97A3BC]">Single source of truth</span>
              </div>
            </div>
          </div>

          <div className="mt-4 text-sm text-[#97A3BC]">Hanya akun admin yang memiliki akses ke area ini.</div>
        </div>

        <div className="rounded-3xl border border-[#2B3242] bg-[#111620] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#5EEAD4] to-[#60A5FA] text-[#020617]">
              <i className="fas fa-code" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-[#EFF2F8]">Portfolio CMS</h1>
              <p className="text-sm text-[#97A3BC]">Masuk untuk mengelola konten</p>
            </div>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#A3B2C9]">Username</label>
              <input
                className="w-full rounded-xl border border-[#34445E] bg-[#0B111C] px-3 py-2.5 text-sm text-[#EFF2F8] placeholder:text-[#7E8CA5] outline-none transition focus:border-[#5EEAD4] focus:ring-2 focus:ring-[#5EEAD4]/25"
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
                autoComplete="username"
                placeholder="admin"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#A3B2C9]">Password</label>
              <input
                className="w-full rounded-xl border border-[#34445E] bg-[#0B111C] px-3 py-2.5 text-sm text-[#EFF2F8] placeholder:text-[#7E8CA5] outline-none transition focus:border-[#5EEAD4] focus:ring-2 focus:ring-[#5EEAD4]/25"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>
            {error && <p className="inline-flex items-center gap-2 text-sm text-rose-300"><i className="fas fa-circle-exclamation" />{error}</p>}
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5EEAD4] to-[#60A5FA] px-3.5 py-2.5 text-sm font-semibold text-[#020617] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50" type="submit" disabled={loading}>
              {loading ? <><i className="fas fa-spinner fa-spin" /> Masuk...</> : <><i className="fas fa-arrow-right-to-bracket" /> Masuk</>}
            </button>
          </form>

          <div className="mt-5 grid gap-2 border-t border-[#2B3242] pt-4 text-xs text-[#97A3BC]">
            <span><i className="fas fa-shield-halved" /> Authenticated with NextAuth</span>
            <span><i className="fas fa-database" /> Connected to MongoDB content store</span>
          </div>
        </div>
      </div>
    </div>
  );
}
