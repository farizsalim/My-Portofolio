import { getPortfolioData } from '@/lib/portfolio';
import AdminPageIntro from '../_components/AdminPageIntro';
import HeroEditor from './HeroEditor';
import { ui } from '../_components/AdminUi';

export const dynamic = 'force-dynamic';
export default async function HeroPage() {
  const { hero } = await getPortfolioData();
  return (
    <div className={ui.content}>
      <AdminPageIntro
        eyebrow="Landing Page"
        title="Edit Hero"
        description="Kelola headline utama, deskripsi, hero pills, dan angka highlight yang muncul pertama kali."
      />
      <HeroEditor initial={hero} />
    </div>
  );
}
