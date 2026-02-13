import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';

export default async function CommunityLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }
  return <>{children}</>;
}
