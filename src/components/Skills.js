export default function Skills({ data }) {
  const categories = (data || []).map((c, i) => ({ ...c, delay: i * 50, skills: c.items || [] }));
  return (
    <section id="skills">
      <div className="container">
        <div data-aos="fade-up">
          <h2 className="section-title">⚡ Tech Arsenal</h2>
          <p className="section-sub">
            Menggabungkan pengembangan web modern dengan hands-on IT operations — terstruktur & rapi.
          </p>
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
