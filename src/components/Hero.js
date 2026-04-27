"use client";

function scrollToSection(event, href) {
  if (!href || href === '#') return;

  const target = document.querySelector(href);
  if (target) {
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Hero({ data = {} }) {
  const { badge, name, tagline, description, stats = [] } = data;
  return (
    <section id="home" className="hero">
      <div className="hero-bg-shape" />
      <div className="container hero-grid">
        <div data-aos="fade-right" data-aos-duration="800">
          {badge && (
            <div className="hero-badge">
              <i className="fas fa-bolt" />{' '}{badge}
            </div>
          )}
          <h1>
            {name && <><span className="gradient-text">{name}</span><br /></>}
            {tagline}
          </h1>
          {description && <p>{description}</p>}
          <div className="btn-group">
            <a href="#projects" className="btn btn-primary" onClick={(event) => scrollToSection(event, '#projects')}>
              <i className="fas fa-arrow-right" />{' '}Eksplorasi Karya
            </a>
            <a href="#contact" className="btn btn-outline" onClick={(event) => scrollToSection(event, '#contact')}>
              <i className="fas fa-paper-plane" />{' '}Ngobrol Yuk
            </a>
          </div>
          {stats.length > 0 && (
            <div className="hero-stats">
              {stats.map((s, i) => (
                <div className="stat-item" key={i}><h3>{s.value}</h3><p>{s.label}</p></div>
              ))}
            </div>
          )}
        </div>

        <div data-aos="fade-left" data-aos-duration="800" data-aos-delay="150">
          <div className="code-card">
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <div style={{ width: 12, height: 12, background: '#FF5F56', borderRadius: '50%' }} />
              <div style={{ width: 12, height: 12, background: '#FFBD2E', borderRadius: '50%' }} />
              <div style={{ width: 12, height: 12, background: '#27C93F', borderRadius: '50%' }} />
            </div>
            <pre>
              <span className="comment">{'// Full-stack developer & IT ops'}</span>{'\n'}
              <span className="keyword">const</span>{' profile = {\n'}
              {'  name: '}<span className="string">{`"${name || '...'}"`}</span>{',\n'}
              {'  role: '}<span className="string">{`"${tagline || '...'}"`}</span>{',\n'}
              {'  coreStack: ['}<span className="string">"React.js"</span>{', '}
              <span className="string">"Node.js"</span>{', '}
              <span className="string">"Express"</span>{', '}
              <span className="string">"MongoDB"</span>{']}' + ',\n'}
              {'  itExpertise: ['}<span className="string">"LAN/WLAN"</span>{', '}
              <span className="string">"Managed Switch"</span>{', '}
              <span className="string">"HW Upgrade"</span>{']}' + '\n'}
              {'};\n'}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
