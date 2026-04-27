'use client';

import { useEffect } from 'react';
import useLandingNavbarStore from '@/stores/useLandingNavbarStore';

const MOBILE_BREAKPOINT = 860;

export default function Navbar() {
  const scrolled = useLandingNavbarStore((state) => state.scrolled);
  const menuOpen = useLandingNavbarStore((state) => state.menuOpen);
  const setScrolled = useLandingNavbarStore((state) => state.setScrolled);
  const toggleMenu = useLandingNavbarStore((state) => state.toggleMenu);
  const closeMenu = useLandingNavbarStore((state) => state.closeMenu);

  const navItems = [
    { label: 'Beranda', href: '#home' },
    { label: 'Tentang', href: '#about' },
    { label: 'Keahlian', href: '#skills' },
    { label: 'Karya', href: '#projects' },
    { label: 'Jejak', href: '#experience' },
  ];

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
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <div className="nav-container">
          <a className="logo" href="#home" onClick={(e) => handleNav(e, '#home')}>
            ✦ fariz<span>salim</span>
          </a>

          <div className="nav-links nav-links-desktop">
            {navItems.map(({ label, href }) => (
              <a key={href} href={href} onClick={(e) => handleNav(e, href)}>
                {label}
              </a>
            ))}
            <a href="#contact" className="nav-btn" onClick={(e) => handleNav(e, '#contact')}>
              Hubungi
            </a>
          </div>

          <button
            type="button"
            className={`nav-toggle ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div id="mobile-navigation" className={`nav-mobile-panel ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <div className="nav-mobile-backdrop" onClick={closeMenu} />
        <div className="nav-mobile-menu">
          <div className="nav-mobile-header">
            <span className="nav-mobile-title">Navigasi</span>
            <button type="button" className="nav-mobile-close" onClick={closeMenu} aria-label="Tutup menu">
              <i className="fas fa-xmark" />
            </button>
          </div>

          <div className="nav-mobile-links">
            {navItems.map(({ label, href }) => (
              <a key={href} href={href} onClick={(e) => handleNav(e, href)}>
                {label}
              </a>
            ))}
            <a href="#contact" className="nav-btn nav-mobile-cta" onClick={(e) => handleNav(e, '#contact')}>
              Hubungi
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
