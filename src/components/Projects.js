'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Projects({ data }) {
  const projects = data || [];
  return (
    <section id="projects">
      <div className="container">
        <div data-aos="fade-up">
          <h2 className="section-title">✨ Featured Projects</h2>
          <p className="section-sub">
            Dari tugas bootcamp hingga solusi internal perusahaan — geser untuk eksplorasi lebih
            banyak karya
          </p>
        </div>

        {projects.length > 0 && (
          <div className="projects-carousel" data-aos="fade-up" data-aos-delay="100">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={24}
              loop
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              breakpoints={{
                768: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 3, spaceBetween: 28 },
              }}
              className="projectSwiper"
            >
              {projects.map(({ icon, title, desc, tags, repo, demo, demoLabel }, i) => (
                <SwiperSlide key={i}>
                  <div className="project-card">
                    <div className="project-img">
                      <i className={icon} />
                    </div>
                    <div className="project-info">
                      <h3>{title}</h3>
                      <p>{desc}</p>
                      <div className="tech-stack">
                        {(tags || []).map((t) => (
                          <span className="tech-tag" key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="project-links">
                        <a href={repo}>
                          <i className="fab fa-github" />{' '}Repo
                        </a>
                        <a href={demo}>
                          <i className="fas fa-external-link-alt" />{' '}{demoLabel}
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
