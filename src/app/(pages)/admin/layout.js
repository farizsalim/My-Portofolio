import AdminShell from './_components/AdminShell';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Panel – Portfolio' };

export default async function AdminLayout({ children }) {
  const session = await getServerSession(authOptions);

  // No session = login page (middleware blocks everything else). Render without sidebar.
  if (!session) return <>{children}</>;

  return <AdminShell username={session.user?.name || 'Admin'}>{children}</AdminShell>;
}
