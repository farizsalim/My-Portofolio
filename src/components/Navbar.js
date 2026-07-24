'use client';

import { useEffect } from 'react';
import useLandingNavbarStore from '@/stores/useLandingNavbarStore';
import useLandingLanguageStore from '@/stores/useLandingLanguageStore';
import { getLandingCopy } from '@/lib/siteCopy';

const MOBILE_BREAKPOINT = 860;

export default function Navbar() {
  const scrolled = useLandingNavbarStore((state) => state.scrolled);
  const menuOpen = useLandingNavbarStore((state) => state.menuOpen);
  const setScrolled = useLandingNavbarStore((state) => state.setScrolled);
  const toggleMenu = useLandingNavbarStore((state) => state.toggleMenu);
  const closeMenu = useLandingNavbarStore((state) => state.closeMenu);
  const lang = useLandingLanguageStore((state) => state.lang);
  const toggleLang = useLandingLanguageStore((state) => state.toggleLang);
  const copy = getLandingCopy(lang);

  const navItems = [
    { label: copy.nav.home, href: '#home' },
    { label: copy.nav.about, href: '#about' },
    { label: copy.nav.skills, href: '#skills' },
    { label: copy.nav.projects, href: '#projects' },
    { label: copy.nav.experience, href: '#experience' },
  ];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [setScrolled]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        closeMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeMenu]);

  const handleNav = (e, href) => {
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className="fixed left-0 right-0 top-0 z-[1000]"
      >
        <div
          className={`mx-3 mt-2 flex w-auto max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 sm:mx-auto sm:w-full sm:px-6 sm:py-3 ${
            scrolled
              ? 'bg-slate-950/80 shadow-[0_12px_34px_-20px_rgba(2,6,23,0.95)]'
              : 'bg-slate-950/70 shadow-[0_10px_28px_-18px_rgba(2,6,23,0.9)]'
          }`}
        >
          <a
            className="group inline-flex items-center text-[1.02rem] font-bold tracking-tight text-slate-100 sm:text-[1.08rem]"
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
          >
            <span className="text-cyan-300 transition-colors group-hover:text-cyan-200">&lt;</span>
            <span className="mx-0.5 bg-gradient-to-r from-cyan-200 to-sky-300 bg-clip-text text-transparent">fariz</span>
            <span className="text-fuchsia-300">/</span>
            <span className="text-cyan-300 transition-colors group-hover:text-cyan-200">&gt;</span>
          </a>

          <div className="hidden items-center gap-7 text-[0.84rem] font-medium text-slate-300 md:flex">
            {navItems.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleNav(e, href)}
                className="relative pb-1 transition hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-300 after:transition-all hover:after:w-full"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 px-5 py-2 text-[0.8rem] font-semibold text-slate-950 transition hover:brightness-110"
              onClick={(e) => handleNav(e, '#contact')}
            >
              {copy.nav.contact}
            </a>
            <div className="ml-1 inline-flex overflow-hidden rounded-full border border-white/10 bg-white/[0.03] text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-slate-100">
              <button
                type="button"
                onClick={() => lang !== 'id' && toggleLang()}
                className={`px-3 py-2 transition ${lang === 'id' ? 'bg-cyan-300 text-slate-950' : 'hover:bg-white/5'}`}
                aria-pressed={lang === 'id'}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => lang !== 'en' && toggleLang()}
                className={`px-3 py-2 transition ${lang === 'en' ? 'bg-cyan-300 text-slate-950' : 'hover:bg-white/5'}`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <div className="inline-flex overflow-hidden rounded-full border border-white/10 bg-white/[0.03] text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-slate-100">
              <button
                type="button"
                onClick={() => lang !== 'id' && toggleLang()}
                className={`px-2.5 py-2 transition ${lang === 'id' ? 'bg-cyan-300 text-slate-950' : 'hover:bg-white/5'}`}
                aria-pressed={lang === 'id'}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => lang !== 'en' && toggleLang()}
                className={`px-2.5 py-2 transition ${lang === 'en' ? 'bg-cyan-300 text-slate-950' : 'hover:bg-white/5'}`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.03] text-slate-100 transition hover:bg-cyan-400/10"
              aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={toggleMenu}
            >
              <i className={`fas ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} />
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-[999] transition md:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-slate-950/65 transition-opacity ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeMenu}
        />
        <div
          className={`absolute left-3 right-3 top-[64px] rounded-3xl bg-slate-950 p-5 shadow-2xl shadow-slate-950/80 backdrop-blur-md transition-all ${
            menuOpen ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-cyan-300">
              {copy.nav.menuTitle}
            </span>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.03] text-slate-100"
              onClick={closeMenu}
              aria-label={copy.nav.closeMenu}
            >
              <i className="fas fa-xmark" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {navItems.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleNav(e, href)}
                className="flex items-center justify-between rounded-2xl bg-slate-900/95 px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-slate-800"
              >
                {label}
                <i className="fas fa-arrow-right text-[0.7rem] text-cyan-300" />
              </a>
            ))}
            <a
              href="#contact"
              className="mt-1 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-300 to-sky-400 px-4 py-3 text-sm font-semibold text-slate-950"
              onClick={(e) => handleNav(e, '#contact')}
            >
              {copy.nav.contact}
            </a>
            <div className="mt-2 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-slate-100">
              <span className="pl-1 text-slate-300">{copy.nav.language}</span>
              <div className="inline-flex overflow-hidden rounded-full border border-white/10 bg-slate-950/40">
                <button
                  type="button"
                  onClick={() => lang !== 'id' && toggleLang()}
                  className={`px-3 py-1.5 transition ${lang === 'id' ? 'bg-cyan-300 text-slate-950' : 'hover:bg-white/5'}`}
                  aria-pressed={lang === 'id'}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => lang !== 'en' && toggleLang()}
                  className={`px-3 py-1.5 transition ${lang === 'en' ? 'bg-cyan-300 text-slate-950' : 'hover:bg-white/5'}`}
                  aria-pressed={lang === 'en'}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
