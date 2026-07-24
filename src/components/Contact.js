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
    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp.replace(/\D/g, '')}`, '_blank');
    }
  };

  const handleEmail = () => {
    if (email) {
      window.location.href = `mailto:${email}`;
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
              disabled={!whatsapp}
            >
              <i className="fas fa-envelope" /> {copy.contact.submit}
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
