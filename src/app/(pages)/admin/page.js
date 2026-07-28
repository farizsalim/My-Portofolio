import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { getPortfolioData } from '@/lib/portfolio';
import Link from 'next/link';
import AdminPageIntro from './_components/AdminPageIntro';
import SeedButton from './_components/SeedButton';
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
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <AdminPageIntro
        eyebrow="Admin Overview"
        title="Dashboard"
        description="Ringkasan singkat untuk memantau isi landing page dan membuka editor utama."
        actions={
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-[#34445E] bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#EFF2F8] transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
          >
            <i className="fas fa-arrow-up-right-from-square text-xs" /> Preview Website
          </Link>
        }
      />

      <section className="mb-6 flex flex-wrap items-center gap-3 rounded-[20px] border border-[#2B3242] bg-[#111620] p-4">
        <SeedButton />
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#5EEAD4] to-[#60A5FA] px-4 py-2.5 text-sm font-semibold text-[#020617] shadow-lg shadow-cyan-950/30 transition hover:brightness-105"
        >
          <i className="fas fa-wand-magic-sparkles text-xs" /> Edit Projects
        </Link>
        <div className="ml-auto inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {readyCount}/{sections.length} section ready
        </div>
      </section>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            className="relative overflow-hidden rounded-[20px] border border-[#2B3242] bg-[#111620] p-5"
            key={item.label}
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-200">
              <i className={item.icon} />
            </div>
            <div className="text-3xl font-semibold tracking-tight text-[#EFF2F8]">{item.value}</div>
            <div className="mt-1 text-sm font-medium text-[#A3B2C9]">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-[22px] border border-[#2B3242] bg-[#111620] p-6">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-cyan-200">
            <i className="fas fa-bolt text-xs" /> Quick Actions
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-2xl border border-[#2B3242] bg-[#111827] p-4 transition hover:border-cyan-300/30 hover:bg-cyan-400/10"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-200">
                  <i className={item.icon} />
                </div>
                <h3 className="text-sm font-semibold text-[#EFF2F8]">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[22px] border border-[#2B3242] bg-[#111620] p-6">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-cyan-200">
            <i className="fas fa-list-check text-xs" /> Section Status
          </div>
          <div className="space-y-3">
            {sections.map((section) => (
              <div
                key={section.label}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#2B3242] bg-[#111827] p-4"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#EFF2F8]">{section.label}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex min-w-[70px] items-center justify-center rounded-full border px-3 py-1.5 text-xs font-semibold ${
                      section.ready
                        ? 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200'
                        : 'border-cyan-300/20 bg-cyan-400/10 text-cyan-200'
                    }`}
                  >
                    {section.ready ? 'Ready' : 'Empty'}
                  </span>
                  <Link href={section.href} className="text-xs font-semibold text-cyan-200 transition hover:text-cyan-100">
                    Open
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


