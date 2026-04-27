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
    <section
      id="home"
      className="relative overflow-hidden px-0 pb-10 pt-28 sm:pb-14 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div className="pointer-events-none absolute right-[-35%] top-0 h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.14),transparent_70%)] blur-3xl sm:right-[-20%] sm:h-[340px] sm:w-[340px] lg:right-[-8%] lg:top-[-8%] lg:h-[560px] lg:w-[560px]" />

      <div className="mx-auto grid w-full max-w-7xl items-start gap-6 px-5 sm:gap-8 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:items-center lg:gap-14 lg:px-10">
        <div data-aos="fade-right" data-aos-duration="800" className="min-w-0 text-center lg:text-left">
          {badge && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200 sm:mb-5 sm:px-4 sm:py-2 sm:text-xs">
              <i className="fas fa-bolt" />{' '}{badge}
            </div>
          )}

          <h1 className="mx-auto max-w-[14ch] text-[1.95rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#FFF8ED] sm:max-w-[12ch] sm:text-[2.55rem] lg:mx-0 lg:max-w-[13ch] lg:text-[3.9rem]">
            {name && <><span className="gradient-text">{name}</span><br /></>}
            {tagline}
          </h1>

          {description ? (
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#B8A99A] sm:mt-5 sm:text-[15px] lg:mx-0 lg:max-w-[58ch]">
              {description}
            </p>
          ) : null}

          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-16px_rgba(245,158,11,0.95)] transition hover:translate-y-[-2px] hover:brightness-105 sm:w-auto"
              onClick={(event) => scrollToSection(event, '#projects')}
            >
              <i className="fas fa-arrow-right" />{' '}Eksplorasi Karya
            </a>

            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5C4A2E] bg-[rgba(30,25,18,0.55)] px-5 py-3 text-sm font-semibold text-[#FFEDD5] transition hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300 sm:w-auto"
              onClick={(event) => scrollToSection(event, '#contact')}
            >
              <i className="fas fa-paper-plane" />{' '}Ngobrol Yuk
            </a>
          </div>

          {stats.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-3 text-left sm:mt-8 sm:grid-cols-2 lg:flex lg:flex-wrap lg:gap-8">
              {stats.map((s, i) => (
                <div key={i} className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 lg:min-w-[120px] lg:border-0 lg:bg-transparent lg:px-0 lg:py-0">
                  <h3 className="text-2xl font-bold leading-none text-[#FFF1DA] sm:text-[1.75rem] lg:text-[2rem]">{s.value}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#9C8A78] sm:text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div data-aos="fade-left" data-aos-duration="800" data-aos-delay="150" className="hidden lg:block">
          <div className="rounded-[30px] border border-amber-400/25 bg-[rgba(20,16,10,0.62)] p-7 shadow-[0_26px_40px_-18px_rgba(0,0,0,0.58)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-amber-400/45">
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <div style={{ width: 12, height: 12, background: '#FF5F56', borderRadius: '50%' }} />
              <div style={{ width: 12, height: 12, background: '#FFBD2E', borderRadius: '50%' }} />
              <div style={{ width: 12, height: 12, background: '#27C93F', borderRadius: '50%' }} />
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap break-words text-left font-mono text-[0.79rem] leading-7 text-[#F5E6D3]">
              <span className="text-[#8B7355]">{'// Full-stack developer & IT ops'}</span>{'\n'}
              <span className="text-[#FCD34D]">const</span>{' profile = {\n'}
              {'  name: '}<span className="text-[#FDE68A]">{`"${name || '...'}"`}</span>{',\n'}
              {'  role: '}<span className="text-[#FDE68A]">{`"${tagline || '...'}"`}</span>{',\n'}
              {'  coreStack: ['}<span className="text-[#FDE68A]">"React.js"</span>{', '}
              <span className="text-[#FDE68A]">"Node.js"</span>{', '}
              <span className="text-[#FDE68A]">"Express"</span>{', '}
              <span className="text-[#FDE68A]">"MongoDB"</span>{']}' + ',\n'}
              {'  itExpertise: ['}<span className="text-[#FDE68A]">"LAN/WLAN"</span>{', '}
              <span className="text-[#FDE68A]">"Managed Switch"</span>{', '}
              <span className="text-[#FDE68A]">"HW Upgrade"</span>{']}' + '\n'}
              {'};\n'}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
