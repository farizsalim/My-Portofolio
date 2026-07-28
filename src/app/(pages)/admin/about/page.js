import { getPortfolioData } from '@/lib/portfolio';
import AdminPageIntro from '../_components/AdminPageIntro';
import AboutEditor from './AboutEditor';
import { ui } from '../_components/AdminUi';

export const dynamic = 'force-dynamic';
export default async function AboutPage() {
  const { about } = await getPortfolioData();
  return (
    <div className={ui.content}>
      <AdminPageIntro
        eyebrow="Landing Page"
        title="Edit About & Company Logos"
        description="Perbarui profil singkat, foto profil, bio, dan daftar perusahaan atau organisasi beserta logonya."
      />
      <AboutEditor initial={about} />
    </div>
  );
}
