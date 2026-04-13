import PublicFolksonomyApp from '@/components/PublicFolksonomyApp';
import { getPublicBootstrap } from '@/lib/server-service';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const initialData = await getPublicBootstrap();
  return <PublicFolksonomyApp initialData={initialData} />;
}
