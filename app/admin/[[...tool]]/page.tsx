import { projectId } from '@/lib/env';
import Studio from './studio';

export { metadata, viewport } from 'next-sanity/studio';
export const dynamic = 'force-static';
export default function Admin() {
  if (!projectId) return <main style={{ padding: 40, font: '16px/1.6 system-ui' }}><h1>Адмінку ще не підключено</h1><p>Додайте NEXT_PUBLIC_SANITY_PROJECT_ID у налаштуваннях Vercel і зберіть сайт ще раз.</p></main>;
  return <Studio />;
}
