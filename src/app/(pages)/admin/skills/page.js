import { getPortfolioData } from '@/lib/portfolio';
import AdminPageIntro from '../_components/AdminPageIntro';
import SkillsEditor from './SkillsEditor';
import { ui } from '../_components/AdminUi';

export const dynamic = 'force-dynamic';
export default async function SkillsPage() {
  const { skills } = await getPortfolioData();
  return (
    <div className={ui.content}>
      <AdminPageIntro
        eyebrow="Landing Page"
        title="Edit Skills"
        description="Susun kategori skill, icon, dan level kemampuan agar section kompetensi lebih mudah dibaca."
      />
      <SkillsEditor initial={skills} />
    </div>
  );
}
