"use client";

import useLandingLanguageStore from '@/stores/useLandingLanguageStore';
import { getLandingCopy } from '@/lib/siteCopy';
import { getLocalizedText } from '@/lib/localization';

export default function Experience({ data }) {
  const timeline = data || [];
  const lang = useLandingLanguageStore((state) => state.lang);
  const copy = getLandingCopy(lang);
  return (
    <section id="experience">
      <div className="container">
        <div data-aos="fade-up">
          <div className="section-kicker">{copy.experience.kicker}</div>
          <h2 className="section-title">{copy.experience.title}</h2>
          <p className="section-sub">{copy.experience.subtitle}</p>
        </div>

        <div className="timeline">
          {timeline.map(({ title, date, desc, certificateUrl }, i) => (
            <div
              className="timeline-item"
              key={i}
              data-aos="fade-right"
              data-aos-delay={i * 100}
            >
              <h3>{getLocalizedText(title, lang, '')}</h3>
              <div className="timeline-date">
                <i className="far fa-calendar-alt" /> {getLocalizedText(date, lang, '')}
              </div>
              <p>{getLocalizedText(desc, lang, '')}</p>
              {certificateUrl ? (
                <a
                  href={certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                  style={{ marginTop: '18px', width: 'fit-content' }}
                >
                  <i className="fas fa-eye" /> {copy.experience.previewCertificate}
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
