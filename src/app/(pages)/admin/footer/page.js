import { getPortfolioData } from '@/lib/portfolio';
import AdminPageIntro from '../_components/AdminPageIntro';
import FooterEditor from './FooterEditor';
import { ui } from '../_components/AdminUi';

export const dynamic = 'force-dynamic';
export default async function FooterPage() {
  const { footer } = await getPortfolioData();
  return (
    <div className={ui.content}>
      <AdminPageIntro
        eyebrow="Settings"
        title="Edit Footer"
        description="Rapikan tautan sosial dan copy footer agar bagian akhir website tetap terasa polished."
      />
      <FooterEditor initial={footer} />
    </div>
  );
}
