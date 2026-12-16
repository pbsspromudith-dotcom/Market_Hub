import { redirect } from 'next/navigation';
import AdminDashboard from '@/old_pages/AdminDashboard';
import AdminRoute from '@/components/AdminRoute';
import { getSessionUser } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const user = await getSessionUser();
  if (!user) {
    redirect('/login');
  }
  if (user.role !== 'admin' && user.role !== 'seo') {
    redirect('/');
  }

  return (
    <AdminRoute isAdmin={true}>
      <AdminDashboard initialRole={user.role} initialName={user.name} />
    </AdminRoute>
  );
}
