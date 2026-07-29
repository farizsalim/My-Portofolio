"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';
import useLandingLanguageStore from '@/stores/useLandingLanguageStore';
import { getLandingCopy } from '@/lib/siteCopy';
import { getLocalizedText } from '@/lib/localization';

const externalProps = {
  target: '_blank',
  rel: 'noreferrer noopener',
};

function OptimizedAboutImage({ src, alt, className, sizes, width, height, priority = false }) {
  if (!src) return null;

  // Gambar dari /uploads/* atau /api/uploads/* adalah dynamic content
  if (src.startsWith('/uploads/') || src.startsWith('/api/uploads/')) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
      />
    );
  }

  // Gambar static di /public/* → gunakan <Image> component untuk optimasi
  if (src.startsWith('/')) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? undefined : 'lazy'}
        priority={priority}
        className={className}
      />
    );
  }

  // External URLs → gunakan <img> biasa
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  );
}

export default function About({ data = {} }) {
  const [aboutData, setAboutData] = useState(data || {});
  const [expandedCards, setExpandedCards] = useState({});
  const lang = useLandingLanguageStore((state) => state.lang);
  const copy = getLandingCopy(lang);

  const toggleCardExpand = (index) => {
    setExpandedCards((current) => ({ ...current, [index]: !current[index] }));
  };

  useEffect(() => {
    setAboutData(data || {});
  }, [data]);

  useEffect(() => {
    let cancelled = false;

    const refreshAbout = async () => {
      try {
        const res = await fetch('/api/portfolio/about', { cache: 'no-store' });
        if (!res.ok) return;
        const latest = await res.json();
        if (!cancelled) setAboutData(latest || {});
      } catch {
        // Biarkan UI existing tetap tampil jika refetch gagal.
      }
    };

    const onVisibleOrFocus = () => {
      if (document.visibilityState === 'visible') refreshAbout();
    };

    const onStorage = (event) => {
      if (event.key === 'portfolio:about-updated') {
        refreshAbout();
      }
    };

    const intervalId = window.setInterval(refreshAbout, 15000);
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

  const {
    name = '',
    title = '',
    bio = '',
    photoUrl = '',
    github = '#',
    linkedin = '#',
    instagram = '#',
    email = '#',
    gallery = [],
  } = aboutData;
  const aboutName = getLocalizedText(name, lang, '');
  const aboutTitle = getLocalizedText(title, lang, '');
  const aboutBio = getLocalizedText(bio, lang, '');
  return (
    <section id="about">
      <div className="container">
        <div data-aos="fade-up">
          <div className="section-kicker">{copy.about.kicker}</div>
          <h2 className="section-title">{copy.about.title}</h2>
          <p className="section-sub">{copy.about.subtitle}</p>
        </div>

        <div className="profile-section">
          {/* Profile Card */}
          <div className="profile-card" data-aos="fade-right">
            {photoUrl ? (
              <div className="profile-avatar">
                <OptimizedAboutImage
                  src={photoUrl}
                  alt={aboutName || 'Foto profil'}
                  width={180}
                  height={180}
                  sizes="180px"
                />
              </div>
            ) : null}
            <h3>{aboutName}</h3>
            <div className="profile-title">{aboutTitle}</div>
            <div className="profile-bio">{aboutBio}</div>
            <div className="profile-contact-info">
              <a href={github} aria-label="GitHub" {...externalProps}><i className="fab fa-github" /></a>
              <a href={linkedin} aria-label="LinkedIn" {...externalProps}><i className="fab fa-linkedin-in" /></a>
              <a href={instagram} aria-label="Instagram" {...externalProps}><i className="fab fa-instagram" /></a>
              <a href={email} aria-label="Email"><i className="far fa-envelope" /></a>
            </div>
          </div>

          {/* Company Logo Grid */}
          <div className="gallery-grid" data-aos="fade-left">
            {gallery.map((item, i) => (
              <div className={`gallery-item ${expandedCards[i] ? 'is-expanded' : ''}`} key={i}>
                <div className={`gallery-img ${item.imageUrl ? 'gallery-img-logo' : ''}`}>
                  {item.imageUrl ? (
                    <OptimizedAboutImage
                      src={item.imageUrl}
                      alt={getLocalizedText(item.label, lang, '')}
                      width={320}
                      height={160}
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="gallery-logo-image"
                    />
                  ) : (
                    <div className="gallery-placeholder">
                      <i className={item.icon} />
                      <span>{getLocalizedText(item.label, lang, '')}</span>
                    </div>
                  )}
                </div>
                {(() => {
                  const labelText = getLocalizedText(item.label, lang, '');
                  const captionText = getLocalizedText(item.caption, lang, '');
                  const shouldShowToggle = labelText.length > 64 || captionText.length > 120;

                  return (
                    <>
                      <div className="gallery-company-name">{labelText}</div>
                      <div className="gallery-caption">{captionText}</div>
                      {shouldShowToggle ? (
                        <button
                          type="button"
                          className="gallery-readmore"
                          onClick={() => toggleCardExpand(i)}
                        >
                          {expandedCards[i] ? 'Read less' : 'Read more'}
                        </button>
                      ) : null}
                    </>
                  );
                })()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
