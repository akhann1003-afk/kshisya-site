import { ukUALocale } from '@sanity/locale-uk-ua';
import { defineConfig, defineSingleton } from 'sanity';
import { structureTool } from 'sanity/structure';
import { dataset, projectId } from './lib/env';
import { types } from './sanity/schema';

export default defineConfig({
  name: 'default', title: 'KSHISYA', projectId: projectId || 'missing', dataset, basePath: '/admin',
  plugins: [
    structureTool({ title: 'Сайт', structure: (S) => S.list().id('site').title('Сайт').items([S.listItem().singleton('france'), S.listItem().singleton('settings')]) }),
    ukUALocale(),
  ],
  schema: { types },
  document: {
    productionUrl: async () => 'https://kshisya-site.vercel.app',
    singletons: [
      defineSingleton({ documentId: 'france', schemaType: 'retreat', title: 'Франція · Сеньосс' }),
      defineSingleton({ documentId: 'settings', schemaType: 'settings', title: 'Контакти й реквізити' }),
    ],
    // сторінку не можна випадково видалити чи зняти з сайту
    actions: (prev, c) => (c.singleton ? prev.filter((a) => a.action && ['publish', 'discardChanges', 'restore'].includes(a.action)) : prev),
  },
});
