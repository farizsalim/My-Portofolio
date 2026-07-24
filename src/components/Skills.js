"use client";

import useLandingLanguageStore from '@/stores/useLandingLanguageStore';
import { getLandingCopy } from '@/lib/siteCopy';
import { getLocalizedText } from '@/lib/localization';

export default function Skills({ data }) {
  const lang = useLandingLanguageStore((state) => state.lang);
  const copy = getLandingCopy(lang);
  const categories = (data || []).map((c, i) => ({
    ...c,
    delay: i * 50,
    title: getLocalizedText(c.title, lang, ''),
    desc: getLocalizedText(c.desc, lang, ''),
    skills: (c.items || []).map((item) => ({
      ...item,
      name: getLocalizedText(item.name, lang, ''),
      level: getLocalizedText(item.level, lang, ''),
    })),
  }));
  return (
    <section id="skills">
      <div className="container">
        <div data-aos="fade-up">
          <div className="section-kicker">{copy.skills.kicker}</div>
          <h2 className="section-title">{copy.skills.title}</h2>
          <p className="section-sub">{copy.skills.subtitle}</p>
        </div>

        {categories.map(({ icon, title, desc, delay, skills }) => (
          <div
            className="skills-category"
            key={title}
            data-aos="fade-up"
            data-aos-delay={delay}
          >
            <div className="category-header">
              <div className="category-icon">
                <i className={icon} />
              </div>
              <div className="category-title">{title}</div>
            </div>
            <div className="category-desc">{desc}</div>
            <div className="skills-grid">
              {skills.map(({ icon: si, name, level }) => (
                <div className="skill-card" key={name}>
                  <i className={si} />
                  <span>{name}</span>
                  <div className="skill-badge">{level}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
