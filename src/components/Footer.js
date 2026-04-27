export default function Footer({ data = {} }) {
  const {
    github = '#',
    linkedin = '#',
    instagram = '#',
    copyright = '',
  } = data;

  const externalProps = {
    target: '_blank',
    rel: 'noreferrer noopener',
  };

  return (
    <footer>
      <div className="container">
        <div className="social-links">
          <a href={github} aria-label="GitHub" {...externalProps}><i className="fab fa-github" /></a>
          <a href={linkedin} aria-label="LinkedIn" {...externalProps}><i className="fab fa-linkedin-in" /></a>
          <a href={instagram} aria-label="Instagram" {...externalProps}><i className="fab fa-instagram" /></a>
        </div>
        <p>{copyright}</p>
      </div>
    </footer>
  );
}
