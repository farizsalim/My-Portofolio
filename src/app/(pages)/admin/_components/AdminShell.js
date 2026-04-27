'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import Toast from './Toast';
import AdminNavbar from './AdminNavbar';
import useAdminShellStore from '@/stores/useAdminShellStore';

const sections = [
  {
    label: 'Overview',
    links: [{ href: '/admin', label: 'Dashboard', icon: 'fas fa-gauge-high' }],
  },
  {
    label: 'Content',
    links: [
      { href: '/admin/hero', label: 'Hero', icon: 'fas fa-house' },
      { href: '/admin/about', label: 'About & Gallery', icon: 'fas fa-user-circle' },
      { href: '/admin/skills', label: 'Skills', icon: 'fas fa-layer-group' },
      { href: '/admin/projects', label: 'Projects', icon: 'fas fa-folder-open' },
      { href: '/admin/experience', label: 'Experience', icon: 'fas fa-briefcase' },
    ],
  },
  {
    label: 'Settings',
    links: [
      { href: '/admin/contact', label: 'Contact', icon: 'fas fa-envelope' },
      { href: '/admin/footer', label: 'Footer', icon: 'fas fa-grip-lines' },
    ],
  },
];

function SidebarContent({ pathname, username, initials, onNavigate, collapsed = false }) {
  return (
    <>
      <div className={`border-b border-white/8 ${collapsed ? 'px-3 py-5' : 'px-5 py-5'}`}>
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-400 text-white shadow-lg shadow-violet-950/40">
            <i className="fas fa-code text-sm" />
          </div>
          {!collapsed ? (
            <div>
              <div className="text-sm font-semibold tracking-wide text-[#F0EBF8]">Portfolio CMS</div>
              <div className="text-xs text-[#9D90B8]">Admin control center</div>
            </div>
          ) : null}
        </div>

        {!collapsed ? (
          <div className="mt-5 rounded-3xl border border-violet-400/15 bg-gradient-to-br from-violet-500/10 via-white/[0.03] to-transparent p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5478]">
              Publishing State
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm font-medium text-[#F0EBF8]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.65)]" />
              Tersambung ke landing page
            </div>
            <p className="mt-2 text-xs leading-5 text-[#9D90B8]">
              Semua perubahan dari panel ini menjadi sumber data utama website publik.
            </p>
          </div>
        ) : (
          <div className="mt-4 flex justify-center">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
              title="Live CMS"
            >
              <i className="fas fa-wifi text-xs" />
            </div>
          </div>
        )}
      </div>

      <nav className={`flex-1 overflow-y-auto ${collapsed ? 'px-2 py-4' : 'px-3 py-4'}`}>
        {sections.map((section) => (
          <div key={section.label} className="mb-5 last:mb-0">
            {!collapsed ? (
              <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5478]">
                {section.label}
              </div>
            ) : null}
            <div className="space-y-1.5">
              {section.links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onNavigate}
                    title={link.label}
                    className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                      active
                        ? 'bg-violet-500/12 text-violet-200 ring-1 ring-violet-400/20'
                        : 'text-[#B8AFCB] hover:bg-white/5 hover:text-[#F0EBF8]'
                    } ${collapsed ? 'justify-center' : ''}`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border text-xs transition ${
                        active
                          ? 'border-violet-400/20 bg-violet-500/10 text-violet-200'
                          : 'border-white/8 bg-white/5 text-[#9D90B8] group-hover:border-violet-400/20 group-hover:text-violet-200'
                      }`}
                    >
                      <i className={link.icon} />
                    </span>
                    {!collapsed ? <span className="truncate">{link.label}</span> : null}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className={`border-t border-white/8 ${collapsed ? 'p-3' : 'p-4'}`}>
        <div className={`mb-3 flex rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3 ${collapsed ? 'justify-center' : 'items-center gap-3'}`}>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-400 text-xs font-bold text-white">
            {initials}
          </div>
          {!collapsed ? (
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-[#F0EBF8]">{username}</div>
              <div className="text-xs text-[#9D90B8]">Administrator</div>
            </div>
          ) : null}
        </div>

        <div className="space-y-2">
          <Link
            href="/"
            onClick={onNavigate}
            title="Buka Landing Page"
            className={`flex items-center rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-medium text-[#F0EBF8] transition hover:border-violet-400/30 hover:bg-violet-500/10 ${collapsed ? 'justify-center' : 'gap-3'}`}
          >
            <i className="fas fa-globe text-xs text-violet-200" />
            {!collapsed ? 'Buka Landing Page' : null}
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            title="Sign Out"
            className={`flex w-full items-center rounded-2xl border border-rose-400/15 bg-rose-500/8 px-3 py-3 text-left text-sm font-medium text-rose-200 transition hover:bg-rose-500/15 ${collapsed ? 'justify-center' : 'gap-3'}`}
          >
            <i className="fas fa-arrow-right-from-bracket text-xs" />
            {!collapsed ? 'Sign Out' : null}
          </button>
        </div>
      </div>
    </>
  );
}

export default function AdminShell({ children, username = 'Admin' }) {
  const pathname = usePathname();
  const isOpen = useAdminShellStore((state) => state.isMobileOpen);
  const isCollapsed = useAdminShellStore((state) => state.isCollapsed);
  const openMobileMenu = useAdminShellStore((state) => state.openMobileMenu);
  const closeMobileMenu = useAdminShellStore((state) => state.closeMobileMenu);
  const toggleDesktopSidebar = useAdminShellStore((state) => state.toggleDesktopSidebar);
  const initials = username.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-[#08070A] text-[#F0EBF8]">
      <Toast />
      <div className="flex min-h-screen">
        <aside
          className={`hidden shrink-0 border-r border-white/8 bg-[#0E0C12] transition-[width] duration-200 lg:flex lg:flex-col ${
            isCollapsed ? 'w-[96px]' : 'w-[296px]'
          }`}
        >
          <SidebarContent
            pathname={pathname}
            username={username}
            initials={initials}
            collapsed={isCollapsed}
          />
        </aside>

        {isOpen ? (
          <div className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm lg:hidden" onClick={closeMobileMenu} />
        ) : null}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[296px] flex-col border-r border-white/8 bg-[#0E0C12] shadow-2xl shadow-black/40 transition-transform duration-200 lg:hidden ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
            <div className="text-sm font-semibold tracking-wide text-[#F0EBF8]">Portfolio CMS</div>
            <button
              type="button"
              onClick={closeMobileMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[#F0EBF8]"
            >
              <i className="fas fa-xmark" />
            </button>
          </div>
          <SidebarContent
            pathname={pathname}
            username={username}
            initials={initials}
            onNavigate={closeMobileMenu}
          />
        </aside>

        <div className="min-w-0 flex-1">
          <AdminNavbar
            onMenuClick={openMobileMenu}
            onToggleDesktopSidebar={toggleDesktopSidebar}
            isSidebarCollapsed={isCollapsed}
          />
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}