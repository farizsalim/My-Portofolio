import { getPortfolioData } from '@/lib/portfolio';
import AdminPageIntro from '../_components/AdminPageIntro';
import ProjectsEditor from './ProjectsEditor';
import { ui } from '../_components/AdminUi';

export const dynamic = 'force-dynamic';
export default async function ProjectsPage() {
  const { projects } = await getPortfolioData();
  return (
    <div className={ui.content}>
      <AdminPageIntro
        eyebrow="Landing Page"
        title="Edit Projects"
        description="Kelola showcase karya, tag teknologi, dan tautan repo atau demo yang tampil di carousel."
      />
      <ProjectsEditor initial={projects} />
    </div>
  );
}
