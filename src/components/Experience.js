export default function Experience({ data }) {
  const timeline = data || [];
  return (
    <section id="experience">
      <div className="container">
        <div data-aos="fade-up">
          <h2 className="section-title">📌 Professional Footprint</h2>
          <p className="section-sub">
            Pengalaman magang korporasi, bootcamp intensif, dan program sertifikasi
          </p>
        </div>

        <div className="timeline">
          {timeline.map(({ title, date, desc, certificateUrl }, i) => (
            <div
              className="timeline-item"
              key={i}
              data-aos="fade-right"
              data-aos-delay={i * 100}
            >
              <h3>{title}</h3>
              <div className="timeline-date">
                <i className="far fa-calendar-alt" /> {date}
              </div>
              <p>{desc}</p>
              {certificateUrl ? (
                <a
                  href={certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                  style={{ marginTop: '18px', width: 'fit-content' }}
                >
                  <i className="fas fa-eye" /> Preview Sertifikat
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
