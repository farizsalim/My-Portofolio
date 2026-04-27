import Image from 'next/image';

const externalProps = {
  target: '_blank',
  rel: 'noreferrer noopener',
};

function OptimizedAboutImage({ src, alt, className, sizes, width, height, priority = false }) {
  if (!src) return null;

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
  } = data;
  return (
    <section id="about">
      <div className="container">
        <div data-aos="fade-up">
          <h2 className="section-title">About</h2>
          <p className="section-sub">
            Kenali profil singkat saya beserta perusahaan, organisasi, atau brand yang pernah terkait dengan perjalanan karier.
          </p>
        </div>

        <div className="profile-section">
          {/* Profile Card */}
          <div className="profile-card" data-aos="fade-right">
            {photoUrl ? (
              <div className="profile-avatar">
                <OptimizedAboutImage
                  src={photoUrl}
                  alt={name || 'Foto profil'}
                  width={180}
                  height={180}
                  sizes="180px"
                />
              </div>
            ) : null}
            <h3>{name}</h3>
            <div className="profile-title">{title}</div>
            <div className="profile-bio">{bio}</div>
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
              <div className="gallery-item" key={i}>
                <div className={`gallery-img ${item.imageUrl ? 'gallery-img-logo' : ''}`}>
                  {item.imageUrl ? (
                    <OptimizedAboutImage
                      src={item.imageUrl}
                      alt={item.label}
                      width={320}
                      height={160}
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="gallery-logo-image"
                    />
                  ) : (
                    <div className="gallery-placeholder">
                      <i className={item.icon} />
                      <span>{item.label}</span>
                    </div>
                  )}
                </div>
                <div className="gallery-company-name">{item.label}</div>
                <div className="gallery-caption">{item.caption}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
