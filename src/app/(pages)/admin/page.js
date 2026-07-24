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
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#F0EBF8] transition hover:border-violet-400/30 hover:bg-violet-500/10"
          >
            <i className="fas fa-arrow-up-right-from-square text-xs" /> Preview Website
          </Link>
        }
      />

      <section className="mb-6 flex flex-wrap items-center gap-3 rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-4 shadow-[0_20px_40px_rgba(0,0,0,0.22)]">
        <SeedButton />
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:brightness-110"
        >
          <i className="fas fa-wand-magic-sparkles text-xs" /> Edit Projects
        </Link>
        <div className="ml-auto inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {readyCount}/{sections.length} section ready
        </div>
      </section>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            className="relative overflow-hidden rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.22)]"
            key={item.label}
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-200">
              <i className={item.icon} />
            </div>
            <div className="text-3xl font-semibold tracking-tight text-[#F0EBF8]">{item.value}</div>
            <div className="mt-1 text-sm font-medium text-[#F0EBF8]">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.22)]">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-violet-200">
            <i className="fas fa-bolt text-xs" /> Quick Actions
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition hover:border-violet-400/25 hover:bg-violet-500/8"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-200">
                  <i className={item.icon} />
                </div>
                <h3 className="text-sm font-semibold text-[#F0EBF8]">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.22)]">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-violet-200">
            <i className="fas fa-list-check text-xs" /> Section Status
          </div>
          <div className="space-y-3">
            {sections.map((section) => (
              <div
                key={section.label}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.025] p-4"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#F0EBF8]">{section.label}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex min-w-[70px] items-center justify-center rounded-full border px-3 py-1.5 text-xs font-semibold ${
                      section.ready
                        ? 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200'
                        : 'border-amber-400/20 bg-amber-500/10 text-amber-200'
                    }`}
                  >
                    {section.ready ? 'Ready' : 'Empty'}
                  </span>
                  <Link href={section.href} className="text-xs font-semibold text-violet-200 transition hover:text-violet-100">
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


