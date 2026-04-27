import { getPortfolioData } from '@/lib/portfolio';
import AdminPageIntro from '../_components/AdminPageIntro';
import ContactEditor from './ContactEditor';

export const dynamic = 'force-dynamic';
export default async function ContactPage() {
  const { contact } = await getPortfolioData();
  return (
    <div className="adm-content">
      <AdminPageIntro
        eyebrow="Settings"
        title="Edit Contact"
        description="Pastikan kontak publik valid agar CTA di landing page benar-benar bisa dipakai pengunjung."
      />
      <ContactEditor initial={contact} />
    </div>
  );
}
