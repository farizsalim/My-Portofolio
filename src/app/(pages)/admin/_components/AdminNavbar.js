'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const routeMeta = {
  '/admin': {
    title: 'Dashboard',
    description: 'Ringkasan konten, status pengisian, dan shortcut editor utama.',
    icon: 'fas fa-chart-line',
  },
  '/admin/hero': {
    title: 'Hero',
    description: 'Edit headline utama, badge, deskripsi, dan stat hero section.',
    icon: 'fas fa-house',
  },
  '/admin/about': {
    title: 'About & Gallery',
    description: 'Atur profil, bio, foto, gallery, dan social links.',
    icon: 'fas fa-user-circle',
  },
  '/admin/skills': {
    title: 'Skills',
    description: 'Susun kategori skill dan item kompetensi agar rapi dibaca.',
    icon: 'fas fa-layer-group',
  },
  '/admin/projects': {
    title: 'Projects',
    description: 'Kelola showcase project, tag teknologi, dan tautan repo/demo.',
    icon: 'fas fa-folder-open',
  },
  '/admin/experience': {
    title: 'Experience',
    description: 'Perbarui jejak profesional, magang, dan pengalaman relevan.',
    icon: 'fas fa-briefcase',
  },
  '/admin/contact': {
    title: 'Contact',
    description: 'Pastikan detail kontak publik valid dan siap dipakai.',
    icon: 'fas fa-envelope',
  },
  '/admin/footer': {
    title: 'Footer',
    description: 'Rapikan link sosial dan copy penutup website.',
    icon: 'fas fa-grip-lines',
  },
};

export default function AdminNavbar({ onMenuClick, onToggleDesktopSidebar, isSidebarCollapsed }) {
  const pathname = usePathname();
  const meta = routeMeta[pathname] || routeMeta['/admin'];

  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-[#08070A]/90 backdrop-blur-xl">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <button
              type="button"
              onClick={onMenuClick}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[#F0EBF8] transition hover:border-violet-400/40 hover:bg-violet-500/10 lg:hidden"
              aria-label="Open admin navigation"
            >
              <i className="fas fa-bars text-sm" />
            </button>

            <div className="min-w-0">
              <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-200">
                <i className={`${meta.icon} text-[10px]`} />
                Admin Workspace
              </div>
              <h1 className="truncate text-xl font-semibold tracking-tight text-[#F0EBF8] sm:text-2xl">
                {meta.title}
              </h1>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-[#9D90B8]">
                {meta.description}
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={onToggleDesktopSidebar}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[#F0EBF8] transition hover:border-violet-400/40 hover:bg-violet-500/10"
              aria-label={isSidebarCollapsed ? 'Expand admin sidebar' : 'Collapse admin sidebar'}
              title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <i className={`fas ${isSidebarCollapsed ? 'fa-angles-right' : 'fa-angles-left'} text-sm`} />
            </button>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Live CMS
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#F0EBF8] transition hover:border-violet-400/40 hover:bg-violet-500/10"
            >
              <i className="fas fa-arrow-up-right-from-square text-xs" />
              Lihat Website
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}