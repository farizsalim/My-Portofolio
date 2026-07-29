"use client";

import { useEffect, useState } from 'react';
import useLandingLanguageStore from '@/stores/useLandingLanguageStore';
import { getLandingCopy } from '@/lib/siteCopy';
import { getLocalizedText } from '@/lib/localization';

function scrollToSection(event, href) {
  if (!href || href === '#') return;

  const target = document.querySelector(href);
  if (target) {
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Hero({ data = {}, photoUrl = '' }) {
  const [livePhotoUrl, setLivePhotoUrl] = useState(photoUrl || '');
  const { name, tagline, description, roleDev, roleOps, heroPills = [], stats = [] } = data;
  const lang = useLandingLanguageStore((state) => state.lang);
  const copy = getLandingCopy(lang);
  const sanitizeText = (text) => {
    const value = String(text || '').trim();
    return value.toLowerCase() === 'test' ? '' : value;
  };

  const heroName = sanitizeText(getLocalizedText(name, lang, ''));
  const heroTagline = sanitizeText(getLocalizedText(tagline, lang, ''));
  const heroDescription = sanitizeText(getLocalizedText(description, lang, ''));
  const heroRoleDev = sanitizeText(getLocalizedText(roleDev, lang, copy.hero.roleDev));
  const heroRoleOps = sanitizeText(getLocalizedText(roleOps, lang, copy.hero.roleOps));

  const resolvedHeroPills = (heroPills || [])
    .map((pill, index) => ({
      icon: pill?.icon || (index === 0 ? 'fas fa-code' : index === 1 ? 'fas fa-server' : 'fas fa-circle'),
      label: sanitizeText(getLocalizedText(pill?.label, lang, '')),
    }))
    .filter((pill) => pill.label?.trim());
  const fallbackHeroPills = [
    { icon: 'fas fa-code', label: heroRoleDev },
    { icon: 'fas fa-server', label: heroRoleOps },
  ].filter((pill) => pill.label?.trim());
  const pillsToShow = resolvedHeroPills.length > 0 ? resolvedHeroPills : fallbackHeroPills;
  const heroStats = (stats || []).map((stat) => ({
    ...stat,
    value: sanitizeText(stat?.value || ''),
    label: sanitizeText(getLocalizedText(stat?.label, lang, '')),
  })).filter((stat) => stat.value || stat.label);

  useEffect(() => {
    setLivePhotoUrl(photoUrl || '');
  }, [photoUrl]);

  useEffect(() => {
    let cancelled = false;

    const refreshPhoto = async () => {
      try {
        const res = await fetch('/api/portfolio/about', { cache: 'no-store' });
        if (!res.ok) return;
        const latest = await res.json();
        if (!cancelled && latest?.photoUrl) {
          setLivePhotoUrl(latest.photoUrl);
        }
      } catch {
        // No-op: keep current image if refresh fails.
      }
    };

    const onVisibleOrFocus = () => {
      if (document.visibilityState === 'visible') refreshPhoto();
    };

    const onStorage = (event) => {
      if (event.key === 'portfolio:about-updated') {
        refreshPhoto();
      }
    };

    const intervalId = window.setInterval(refreshPhoto, 15000);
    window.addEventListener('focus', onVisibleOrFocus);
    document.addEventListener('visibilitychange', onVisibleOrFocus);
    window.addEventListener('storage', onStorage);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', onVisibleOrFocus);
      document.removeEventListener('visibilitychange', onVisibleOrFocus);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden px-0 pb-10 pt-[16rem] sm:pb-14 sm:pt-[15rem] lg:pb-20 lg:pt-[10rem]"
    >
      <div className="pointer-events-none absolute right-[-35%] top-0 h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.14),transparent_70%)] blur-3xl sm:right-[-20%] sm:h-[340px] sm:w-[340px] lg:right-[-8%] lg:top-[-8%] lg:h-[560px] lg:w-[560px]" />

      <div className="mx-auto grid w-full max-w-7xl items-start gap-6 px-5 sm:gap-8 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:items-center lg:gap-14 lg:px-10">
        <div data-aos="fade-right" data-aos-duration="800" className="min-w-0 text-center lg:text-left">
          <div className="hero-role-pills" aria-label="Fokus utama">
            {pillsToShow.map((pill, index) => (
              <span key={`${pill.icon}-${index}`}>
                <i className={pill.icon} /> {pill.label}
              </span>
            ))}
          </div>

          <h1 className="mx-auto max-w-[14ch] text-[1.95rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#FFF8ED] sm:max-w-[12ch] sm:text-[2.55rem] lg:mx-0 lg:max-w-[13ch] lg:text-[3.9rem]">
            {heroName && <><span className="gradient-text">{heroName}</span><br /></>}
            {heroTagline}
          </h1>

          {heroDescription ? (
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#B8A99A] sm:mt-5 sm:text-[15px] lg:mx-0 lg:max-w-[58ch]">
              {heroDescription}
            </p>
          ) : null}

          <p className="hero-quick-summary">
            {copy.hero.summary}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-16px_rgba(245,158,11,0.95)] transition hover:translate-y-[-2px] hover:brightness-105 sm:w-auto"
              onClick={(event) => scrollToSection(event, '#projects')}
            >
              <i className="fas fa-arrow-right" />{' '}{copy.hero.primary}
            </a>

            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5C4A2E] bg-[rgba(30,25,18,0.55)] px-5 py-3 text-sm font-semibold text-[#FFEDD5] transition hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300 sm:w-auto"
              onClick={(event) => scrollToSection(event, '#contact')}
            >
              <i className="fas fa-paper-plane" />{' '}{copy.hero.secondary}
            </a>
          </div>

          {heroStats.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-3 text-left sm:mt-8 sm:grid-cols-2 lg:flex lg:flex-wrap lg:gap-8">
              {heroStats.map((s, i) => (
                <div key={i} className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 lg:min-w-[120px] lg:border-0 lg:bg-transparent lg:px-0 lg:py-0">
                  <h3 className="text-2xl font-bold leading-none text-[#FFF1DA] sm:text-[1.75rem] lg:text-[2rem]">{s.value}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#9C8A78] sm:text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div data-aos="fade-left" data-aos-duration="800" data-aos-delay="150" className="mx-auto w-full max-w-[360px] lg:max-w-[420px]">
          <div className="relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[380px]">
            <div className="pointer-events-none absolute inset-[-10%] rounded-full border border-cyan-300/20 animate-[spin_26s_linear_infinite]" />
            <div className="pointer-events-none absolute inset-[-16%] rounded-full border border-fuchsia-300/15 animate-[spin_18s_linear_infinite_reverse]" />
            <div className="pointer-events-none absolute inset-[-22%] rounded-full border border-sky-300/15 animate-[spin_32s_linear_infinite]" />

            <span className="absolute right-[-8%] top-[10%] z-20 inline-flex items-center gap-1 rounded-full border border-cyan-300/35 bg-cyan-300/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-cyan-100 backdrop-blur">
              <i className="fas fa-code" /> Dev
            </span>
            <span className="absolute bottom-[8%] left-[-8%] z-20 inline-flex items-center gap-1 rounded-full border border-fuchsia-300/35 bg-fuchsia-300/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-fuchsia-100 backdrop-blur">
              <i className="fas fa-server" /> Ops
            </span>

            <div className="relative z-10 h-full w-full overflow-hidden rounded-full border-4 border-slate-800/90 bg-slate-900 shadow-[0_24px_60px_-22px_rgba(34,211,238,0.45)]">
              {livePhotoUrl ? (
                <img
                  src={livePhotoUrl}
                  alt={heroName ? `Foto profil ${heroName}` : 'Foto profil'}
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-cyan-200">
                  <i className="fas fa-user text-6xl" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
