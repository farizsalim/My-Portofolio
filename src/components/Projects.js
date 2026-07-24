'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import useLandingLanguageStore from '@/stores/useLandingLanguageStore';
import { getLandingCopy } from '@/lib/siteCopy';
import { getLocalizedText } from '@/lib/localization';

export default function Projects({ data }) {
  const projects = data || [];
  const lang = useLandingLanguageStore((state) => state.lang);
  const copy = getLandingCopy(lang);
  return (
    <section id="projects">
      <div className="container">
        <div data-aos="fade-up">
          <div className="section-kicker">{copy.projects.kicker}</div>
          <h2 className="section-title">{copy.projects.title}</h2>
          <p className="section-sub">{copy.projects.subtitle}</p>
        </div>

        {projects.length > 0 && (
          <div className="projects-carousel" data-aos="fade-up" data-aos-delay="100">
            <Swiper
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={24}
              loop
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              breakpoints={{
                768: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 3, spaceBetween: 28 },
              }}
              className="projectSwiper"
            >
              {projects.map(({ imageUrl, title, desc, tags, repo, demo, demoLabel }, i) => (
                <SwiperSlide key={i}>
                  <div className="project-card">
                    <div className="project-img">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={getLocalizedText(title, lang, '') || 'Project image'}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="project-img-placeholder">
                          <i className="fas fa-image" />
                          <span>{copy.projects.imageUnavailable}</span>
                        </div>
                      )}
                    </div>
                    <div className="project-info">
                      <h3>{getLocalizedText(title, lang, '')}</h3>
                      <p>{getLocalizedText(desc, lang, '')}</p>
                      <div className="tech-stack">
                        {(tags || []).map((t) => (
                          <span className="tech-tag" key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="project-links">
                        <a href={repo}>
                          <i className="fab fa-github" />{' '}{copy.projects.repo}
                        </a>
                        <a href={demo}>
                          <i className="fas fa-external-link-alt" />{' '}{getLocalizedText(demoLabel, lang, '') || copy.projects.demo}
                        </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
}
