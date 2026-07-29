import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { getPortfolioData } from '@/lib/portfolio';
import Link from 'next/link';
import AdminPageIntro from './_components/AdminPageIntro';
import { getLocalizedText } from '@/lib/localization';

function hasLocalizedValue(value) {
  const resolved = getLocalizedText(value, 'id', '');
  return Boolean(resolved && resolved.trim());
}

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/admin/login');
  }

  const { hero, about, projects, skills, experience, contact, footer } = await getPortfolioData();
  const readyCount = [
    hasLocalizedValue(hero?.name) || hasLocalizedValue(hero?.tagline) || hasLocalizedValue(hero?.description),
    hasLocalizedValue(about?.name) || hasLocalizedValue(about?.bio),
    projects.length > 0,
    contact?.email || contact?.linkedin || contact?.whatsapp,
    hasLocalizedValue(footer?.copyright) || footer?.github || footer?.linkedin,
  ].filter(Boolean).length;
  const stats = [
    {
      label: 'Projects',
      value: projects.length,
      icon: 'fas fa-folder-open',
    },
    {
      label: 'Skill Categories',
      value: skills.length,
      icon: 'fas fa-layer-group',
    },
    {
      label: 'Experiences',
      value: experience.length,
      icon: 'fas fa-briefcase',
    },
    {
      label: 'Ready Sections',
      value: `${readyCount}/5`,
      icon: 'fas fa-circle-check',
    },
  ];
  const sections = [
    {
      label: 'Hero',
      href: '/admin/hero',
      ready: hasLocalizedValue(hero?.name) || hasLocalizedValue(hero?.tagline) || hasLocalizedValue(hero?.description),
      helper: 'Headline utama dan first impression.',
    },
    {
      label: 'About',
      href: '/admin/about',
      ready: hasLocalizedValue(about?.name) || hasLocalizedValue(about?.bio),
      helper: 'Profil, gallery, dan social links.',
    },
    {
      label: 'Projects',
      href: '/admin/projects',
      ready: projects.length > 0,
      helper: 'Showcase pekerjaan terbaik.',
    },
    {
      label: 'Contact',
      href: '/admin/contact',
      ready: Boolean(contact?.email || contact?.linkedin || contact?.whatsapp),
      helper: 'Arahkan pengunjung untuk menghubungi Anda.',
    },
    {
      label: 'Footer',
      href: '/admin/footer',
      ready: hasLocalizedValue(footer?.copyright) || footer?.github || footer?.linkedin,
      helper: 'Sentuhan akhir dan link global.',
    },
  ];
  const quickLinks = [
    { href: '/admin/hero', icon: 'fas fa-house', title: 'Hero' },
    { href: '/admin/about', icon: 'fas fa-user-circle', title: 'About' },
    { href: '/admin/projects', icon: 'fas fa-folder-open', title: 'Projects' },
    { href: '/admin/skills', icon: 'fas fa-layer-group', title: 'Skills' },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <AdminPageIntro
        eyebrow="Admin Overview"
        title="Dashboard"
        description="Ringkasan konten dan akses cepat ke editor utama."
        actions={
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#34445E] bg-[#111827] px-3.5 py-2 text-sm font-medium text-[#EFF2F8] transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
          >
            <i className="fas fa-arrow-up-right-from-square text-xs" /> Preview Website
          </Link>
        }
      />

      <section className="mb-4 flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#2B3242] bg-[#111620] p-3">
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5EEAD4] to-[#60A5FA] px-3.5 py-2 text-sm font-semibold text-[#020617] shadow-lg shadow-cyan-950/30 transition hover:brightness-105"
        >
          <i className="fas fa-wand-magic-sparkles text-xs" /> Edit Projects
        </Link>
        {quickLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="inline-flex items-center gap-2 rounded-xl border border-[#34445E] bg-[#111827] px-3 py-2 text-xs font-semibold text-[#D8E3F3] transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
          >
            <i className={`${item.icon} text-[11px] text-cyan-200`} /> {item.title}
          </Link>
        ))}
        <div className="ml-auto inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {readyCount}/{sections.length} section ready
        </div>
      </section>

      <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            className="relative overflow-hidden rounded-2xl border border-[#2B3242] bg-[#111620] p-4"
            key={item.label}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-200">
              <i className={item.icon} />
            </div>
            <div className="text-2xl font-semibold tracking-tight text-[#EFF2F8]">{item.value}</div>
            <div className="mt-1 text-sm font-medium text-[#A3B2C9]">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#2B3242] bg-[#111620] p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
          <i className="fas fa-list-check text-[11px]" /> Section Status
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((section) => (
            <div
              key={section.label}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#2B3242] bg-[#111827] px-3 py-2.5"
            >
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-[#EFF2F8]">{section.label}</h3>
                <p className="truncate text-[11px] text-[#8FA0BC]">{section.helper}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span
                  className={`inline-flex min-w-[62px] items-center justify-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    section.ready
                      ? 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200'
                      : 'border-cyan-300/20 bg-cyan-400/10 text-cyan-200'
                  }`}
                >
                  {section.ready ? 'Ready' : 'Empty'}
                </span>
                <Link
                  href={section.href}
                  className="rounded-lg border border-[#34445E] px-2.5 py-1 text-[11px] font-semibold text-cyan-200 transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
                >
                  Open
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


