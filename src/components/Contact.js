'use client';

import useLandingLanguageStore from '@/stores/useLandingLanguageStore';
import { getLandingCopy } from '@/lib/siteCopy';

export default function Contact({ data = {} }) {
  const lang = useLandingLanguageStore((state) => state.lang);
  const copy = getLandingCopy(lang);
  const {
    whatsapp = '',
    email = '',
    linkedin = '',
    github = '',
  } = data;

  const handleWhatsApp = () => {
    const waNumber = whatsapp.replace(/\D/g, '');
    if (waNumber) {
      window.open(`https://wa.me/${waNumber}`, '_blank');
    }
  };

  const handleEmail = () => {
    const resolvedEmail = String(email || '').replace(/^mailto:/i, '').trim();
    if (resolvedEmail) {
      window.location.href = `mailto:${resolvedEmail}`;
    }
  };

  const handleLinkedIn = () => {
    if (linkedin) {
      window.open(linkedin, '_blank');
    }
  };

  const handleGitHub = () => {
    if (github) {
      window.open(github, '_blank');
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-wrapper" data-aos="zoom-in">
          <div className="section-kicker">{copy.contact.kicker}</div>
          <h2>{copy.contact.title}</h2>
          <div className="contact-desc">{copy.contact.subtitle}</div>

          <div className="contact-actions">
            <button 
              className="contact-btn contact-btn-primary"
              onClick={handleWhatsApp}
              disabled={!whatsapp?.trim()}
            >
              <i className="fab fa-whatsapp" /> WhatsApp
            </button>
            <button
              className="contact-btn"
              onClick={handleEmail}
              disabled={!email?.trim()}
            >
              <i className="fas fa-envelope" /> Email
            </button>
            <button 
              className="contact-btn"
              onClick={handleLinkedIn}
              disabled={!linkedin}
            >
              <i className="fab fa-linkedin-in" /> LinkedIn
            </button>
            <button 
              className="contact-btn"
              onClick={handleGitHub}
              disabled={!github}
            >
              <i className="fab fa-github" /> GitHub
            </button>
          </div>

          <div className="contact-note">
            <i className="fas fa-lock" /> {copy.contact.safeNote}
          </div>
        </div>
      </div>
    </section>
  );
}
