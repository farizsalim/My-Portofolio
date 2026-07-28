import { getPortfolioData } from '@/lib/portfolio';
import AdminPageIntro from '../_components/AdminPageIntro';
import ExperienceEditor from './ExperienceEditor';
import { ui } from '../_components/AdminUi';

export const dynamic = 'force-dynamic';
export default async function ExperiencePage() {
  const { experience } = await getPortfolioData();
  return (
    <div className={ui.content}>
      <AdminPageIntro
        eyebrow="Landing Page"
        title="Edit Experience"
        description="Isi perjalanan kerja, magang, dan program intensif yang membentuk profil profesional Anda."
      />
      <ExperienceEditor initial={experience} />
    </div>
  );
}
