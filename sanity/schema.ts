import { defineArrayMember, defineField, defineType } from 'sanity';
import { france, settings } from '../lib/content';

let k = 0;
const key = () => `i${++k}`;
const ph = (p: any) => ({ _type: 'photo', ...p });
const keyed = (a: any[], type: string) => a.map((x) => ({ _type: type, _key: key(), ...x, ...(x.photo ? { photo: ph(x.photo) } : {}) }));
const str = (name: string, title: string, o: any = {}) => defineField({ name, title, type: 'string', ...o });
const txt = (name: string, title: string, o: any = {}) => defineField({ name, title, type: 'text', rows: 3, ...o });
const img = (name: string, title: string, o: any = {}) => defineField({ name, title, type: 'photo', ...o });
const list = (name: string, title: string, type: string, fields: any[], preview: any, o: any = {}) =>
  defineField({ name, title, type: 'array', of: [defineArrayMember({ type: 'object', name: type, title, fields, preview })], ...o });
const link = (name: string, title: string) =>
  defineField({ name, title, type: 'url', validation: (r: any) => r.uri({ scheme: ['https', 'http', 'mailto', 'tel'] }) });
const need = (r: any) => r.required();

const photo = defineType({
  name: 'photo', title: 'Фото', type: 'object', options: { collapsible: false },
  fields: [
    defineField({ name: 'image', title: 'Фото', type: 'image', options: { hotspot: true }, description: 'JPG від 2000 px по довшій стороні. Якщо обрізає обличчя, натисни на фото кнопку кадрування й постав коло на головне' }),
    str('alt', 'Що на фото', { description: 'Коротко, для незрячих гостей і пошуку' }),
    str('localPhoto', 'Початкове фото', { hidden: true, readOnly: true }),
  ],
});

const retreat = defineType({
  name: 'retreat', title: 'Ретрит', type: 'document',
  groups: [
    { name: 'main', title: 'Дати й ціни', default: true }, { name: 'top', title: 'Верх сторінки' }, { name: 'week', title: 'Розклад' },
    { name: 'mood', title: 'Команда, вайб, дача' }, { name: 'trust', title: 'Відгуки й питання' }, { name: 'end', title: 'Дорога, фінал, інші' },
  ],
  fields: [
    list('dates', 'Дати заїздів', 'tripDate', [
      str('label', 'Дати', { validation: need, description: 'Словами, як на сайті: 6–13 червня' }),
      str('status', 'Місця', { validation: need, initialValue: 'available', options: { layout: 'radio', list: [{ title: 'є місця', value: 'available' }, { title: 'мало місць', value: 'few' }, { title: 'місць немає', value: 'soldout' }] } }),
    ], { select: { title: 'label', s: 'status' }, prepare: ({ title, s }: any) => ({ title, subtitle: s === 'soldout' ? 'місць немає' : s === 'few' ? 'мало місць' : 'є місця' }) },
    { group: 'main', description: 'Міняються одразу вгорі, у фактах і у формі' }),
    list('prices', 'Ціни', 'price', [
      str('name', 'Формат проживання', { validation: need }), defineField({ name: 'price', title: 'Ціна, €', type: 'number', validation: (r: any) => r.required().positive().integer() }),
      txt('text', 'Опис'), str('badge', 'Позначка', { description: 'Наприклад: лише 2 місця. Можна лишити порожньою' }),
    ], { select: { title: 'name', p: 'price' }, prepare: ({ title, p }: any) => ({ title, subtitle: `${p ?? '—'} €` }) },
    { group: 'main', description: '«Від …» у фактах рахується саме, з найменшої ціни', validation: (r: any) => r.max(3) }),
    str('duration', 'Тривалість', { group: 'main' }), str('priceNote', 'Речення біля цін', { group: 'main' }),

    str('country', 'Країна', { group: 'top', validation: need }), str('place', 'Місце', { group: 'top', validation: need }),
    txt('heroText', 'Текст на першому екрані', { group: 'top' }), img('heroPhoto', 'Фото першого екрана', { group: 'top', description: 'Видно, поки вантажиться відео, або якщо відео вимкнено' }),
    defineField({ name: 'heroVideo', title: 'Відео на першому екрані', type: 'boolean', group: 'top', initialValue: true, description: 'Увімкнено: поверх фото грає відео з дрона. Вимкни, щоб лишилося тільки фото' }),
    str('aboutTitle', 'Про ретрит: велика фраза', { group: 'top' }), txt('aboutText', 'Про ретрит: текст', { group: 'top', rows: 5 }), img('aboutPhoto', 'Про ретрит: фото', { group: 'top', description: 'Вертикальне. Видно, поки вантажиться відео, або якщо відео вимкнено' }),
    defineField({ name: 'aboutVideo', title: 'Відео у «Про ретрит»', type: 'boolean', group: 'top', initialValue: true, description: 'Увімкнено: замість фото грає вертикальне відео тижня. Вимкни, щоб лишилося тільки фото' }),
    list('facts', 'Факти', 'fact', [str('label', 'Назва', { validation: need }), str('value', 'Значення', { validation: need })], { select: { title: 'label', subtitle: 'value' } }, { group: 'top', description: 'Локація, дати, тривалість і вартість додаються самі' }),
    txt('quote', 'Цитата', { group: 'top', rows: 2 }), txt('quoteText', 'Текст під цитатою', { group: 'top' }),

    list('days', 'Дні', 'day', [
      str('title', 'Назва дня', { validation: need }), str('subtitle', 'Підзаголовок'),
      defineField({ name: 'items', title: 'Що відбувається', type: 'array', of: [{ type: 'string' }] }), img('photo', 'Фото дня'),
    ], { select: { title: 'title', subtitle: 'subtitle', media: 'photo.image' } }, { group: 'week', description: 'Відкрий день, щоб змінити програму або фото. Порядок міняється перетягуванням' }),
    str('scheduleNote', 'Примітка', { group: 'week' }),

    list('coaches', 'Коучі', 'coach', [str('name', 'Імʼя', { validation: need }), txt('role', 'Про коуча', { rows: 2 }), img('photo', 'Фото')], { select: { title: 'name', subtitle: 'role', media: 'photo.image' } }, { group: 'mood', description: 'На сторінці гарно стають двоє' }),
    list('vibe', 'Більше вайбу', 'vibeItem', [str('title', 'Назва', { validation: need }), str('text', 'Підпис'), img('photo', 'Фото')], { select: { title: 'title', subtitle: 'text', media: 'photo.image' } }, { group: 'mood' }),
    defineField({ name: 'house', title: 'Французька дача: фото', type: 'array', of: [defineArrayMember({ type: 'photo', preview: { select: { title: 'alt', media: 'image' } } })], group: 'mood', description: 'Перше фото найбільше. На сторінці гарно стають 8 фото' }),
    str('houseNote', 'Підпис під фото дачі', { group: 'mood' }), { ...link('houseVideo', 'Відео-тур дачею: посилання'), group: 'mood' },

    list('reviews', 'Відгуки', 'review', [str('author', 'Хто', { validation: need }), str('initials', 'Дві літери в кружечку', { validation: (r: any) => r.max(2) }), txt('text', 'Відгук', { rows: 5, validation: need, description: 'Без лапок, вони додаються самі' })], { select: { title: 'author', subtitle: 'text' } }, { group: 'trust', description: 'На сторінці гарно стають 3 відгуки' }),
    { ...link('reviewVideo', 'Відео-відгук: посилання'), group: 'trust' }, str('reviewVideoLabel', 'Відео-відгук: підпис', { group: 'trust' }), img('reviewPhoto', 'Відео-відгук: кадр', { group: 'trust' }),
    list('faq', 'Поширені запитання', 'faqItem', [str('question', 'Питання', { validation: need }), txt('answer', 'Відповідь', { rows: 6, description: 'Без відповіді питання на сайті не показується' })], { select: { title: 'question', a: 'answer' }, prepare: ({ title, a }: any) => ({ title, subtitle: a || 'немає відповіді, на сайті приховано' }) }, { group: 'trust' }),

    str('wayNote', 'Як дістатися: примітка', { group: 'end' }),
    list('routes', 'Маршрути', 'route', [str('title', 'Назва', { validation: need }), str('note', 'Коротко'), defineField({ name: 'steps', title: 'Кроки', type: 'array', of: [{ type: 'string' }] })], { select: { title: 'title', subtitle: 'note' } }, { group: 'end' }),
    list('links', 'Корисні посилання', 'usefulLink', [str('title', 'Назва', { validation: need }), link('url', 'Адреса')], { select: { title: 'title', subtitle: 'url' } }, { group: 'end' }),
    txt('finalTitle', 'Фінал: велика фраза', { group: 'end', rows: 2, description: 'Два короткі рядки' }), str('finalText', 'Фінал: речення', { group: 'end' }), img('finalPhoto', 'Фінал: фото', { group: 'end', hidden: true }),
    list('others', 'Інші напрямки', 'other', [str('title', 'Назва', { validation: need }), str('text', 'Речення'), str('info', 'Дати й ціна'), { ...link('url', 'Адреса сторінки'), description: 'Поки порожньо, кнопка каже, що сторінка ще готується' }, img('photo', 'Фото')], { select: { title: 'title', subtitle: 'info', media: 'photo.image' } }, { group: 'end' }),
  ],
  initialValue: () => ({
    ...france, heroPhoto: ph(france.heroPhoto), aboutPhoto: ph(france.aboutPhoto), reviewPhoto: ph(france.reviewPhoto), finalPhoto: ph(france.finalPhoto),
    dates: keyed(france.dates, 'tripDate'), prices: keyed(france.prices, 'price'), facts: keyed(france.facts, 'fact'), days: keyed(france.days, 'day'), coaches: keyed(france.coaches, 'coach'),
    vibe: keyed(france.vibe, 'vibeItem'), house: keyed(france.house, 'photo'), reviews: keyed(france.reviews, 'review'), faq: keyed(france.faq, 'faqItem'), routes: keyed(france.routes, 'route'),
    links: keyed(france.links, 'usefulLink'), others: keyed(france.others, 'other'),
  }),
  preview: { select: { title: 'country', subtitle: 'place' } },
});

const site = defineType({
  name: 'settings', title: 'Контакти й реквізити', type: 'document',
  fields: [
    { ...link('instagram', 'Instagram'), description: 'Повна адреса з https://. Поки порожньо, сайт каже, що контакт скоро зʼявиться' }, str('email', 'Email', { validation: (r: any) => r.email() }), link('telegram', 'Telegram: посилання'), link('whatsapp', 'WhatsApp: посилання'),
    txt('requisites', 'Реквізити', { rows: 8, description: 'Увага: цей текст бачать усі на сайті. Порожньо — сайт скаже, що реквізити скоро зʼявляться' }),
    defineField({ name: 'wordsTop', title: 'Біжучий рядок, великі слова', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'wordsBottom', title: 'Біжучий рядок, малі слова', type: 'array', of: [{ type: 'string' }] }),
  ],
  initialValue: () => ({ ...settings }), preview: { prepare: () => ({ title: 'Контакти й реквізити' }) },
});

export const types = [photo, retreat, site];
