# Сайт KSHISYA · OceanTherapy

Next.js на Vercel, вміст в адмінці Sanity. Адмінка живе за адресою `/admin`.

- `lib/content.ts` — початкові тексти й фото. Доки поле в адмінці порожнє, сайт бере їх звідси.
- `sanity/schema.ts` — поля адмінки. `app/(site)/page.tsx` — сторінка, `site.css` — стилі, `public/site.js` — рух і взаємодії.
- `app/api/lead` — заявка з форми, йде в Google-таблицю (`docs/zayavky.gs`).
- Зміни з адмінки зʼявляються на сайті приблизно за хвилину.
- Сайт закрито від Google, доки у Vercel немає `SITE_PUBLIC=yes`.

Локально: `npm install`, `npm run dev`.
