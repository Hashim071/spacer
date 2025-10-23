// ✅ YEH LINE THEEK KAR DI GAYI HAI
import { getSession } from '../../lib/auth'; 
import AdminLayoutClient from './AdminLayoutClient';

export const metadata = {
  title: 'Spacr Admin Dashboard',
  description: 'Manage your Spacr application.',
};

export default async function AdminLayout({ children }) {
  const session = await getSession();

  return (
    <AdminLayoutClient user={session?.user}>
      {children}
    </AdminLayoutClient>
  );
}