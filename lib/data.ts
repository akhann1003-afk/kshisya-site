import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { france, settings as base, type Photo, type Retreat, type Settings } from './content';
import { apiVersion, dataset, projectId } from './env';

const client = projectId ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: 'published' }) : null;
const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null;

// Порожнє поле в адмінці не ламає сторінку: лишається початковий текст.
const merge = <T extends object>(b: T, d?: Partial<T> | null): T => {
  const out = { ...b };
  for (const [k, v] of Object.entries(d ?? {})) if (v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && !v.length)) (out as any)[k] = v;
  return out;
};

export async function getPage(): Promise<{ r: Retreat; s: Settings }> {
  if (!client) return { r: france, s: base };
  const d = await client.fetch<{ r: Partial<Retreat> | null; s: Partial<Settings> | null }>(
    '{"r":*[_id=="france"][0],"s":*[_id=="settings"][0]}', {}, { next: { revalidate: 60 } } as any,
  );
  return { r: merge(france, d.r), s: merge(base, d.s) };
}

export const src = (p: Photo | undefined, w: number) =>
  p?.image?.asset && builder ? builder.image(p.image).width(w).fit('max').auto('format').quality(80).url() : p?.localPhoto || '/img/ocean.jpg';
// Точка, яку поставили в адмінці на фото, лишається в кадрі
export const focus = (p: Photo | undefined) => { const h = p?.image?.hotspot; return h ? { objectPosition: `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` } : undefined; };
export const euro = (n: number) => `${String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0')} €`;
