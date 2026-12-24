import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { focus, euro, getPage, src } from '@/lib/data';
import type { Photo } from '@/lib/content';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { r } = await getPage();
  const open = process.env.SITE_PUBLIC === 'yes';
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return {
    metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
    title: `Серф-ретрит ${r.country} · OceanTherapy`, description: r.heroText.replace(/\n/g, ' '),
    openGraph: { title: `${r.country}, ${r.place} · OceanTherapy`, description: r.aboutTitle, images: [src(r.heroPhoto, 1200)], locale: 'uk_UA', type: 'website' },
    robots: open ? undefined : { index: false, follow: false },
  };
}

const I = ({ d, box = 20 }: { d: string; box?: number }) => <svg viewBox={`0 0 ${box} ${box}`} aria-hidden="true"><path d={d} /></svg>;
const UP = 'M5 15 15 5M7 5h8v8', DOWN = 'm5 8 5 5 5-5', NEXT = 'M3 10h14M12 5l5 5-5 5', PREV = 'M17 10H3M8 5l-5 5 5 5', X = 'm4 4 12 12M16 4 4 16', PLUS = 'M10 4v12M4 10h12', PLANE = 'M5.58 14.42 2.4 12.83l1.59-1.59h2.39L9.16 8.46 2 6.07l2.39-2.38 7.55 1.98 3.18-3.18c.66-.66 1.73-.66 2.39 0s.66 1.73 0 2.39l-3.18 3.18 1.98 7.55L13.93 18l-2.39-7.16-2.78 2.78v2.39L7.17 17.6Z';
const lines = (t: string) => t.split('\n').flatMap((x, i) => (i ? [<br key={i} />, x] : [x]));
const Img = ({ p, w, eager, style }: { p: Photo; w: number; eager?: boolean; style?: CSSProperties }) =>
  <img src={src(p, w)} alt={p?.alt || ''} loading={eager ? undefined : 'lazy'} style={{ ...focus(p), ...style }} />;
// Немає адреси — кнопка чесно каже, що ще не готово
const Go = ({ url, soon = '', className, children }: { url?: string; soon?: string; className?: string; children: ReactNode }) =>
  url ? <a className={className} href={url} {...(/^https?:/.test(url) ? { target: '_blank', rel: 'noopener' } : {})}>{children}</a>
    : <button type="button" className={className} data-soon={soon}>{children}</button>;
const ORD = ['перший', 'другий', 'третій', 'четвертий', 'пʼятий', 'шостий', 'сьомий', 'восьмий', 'девʼятий', 'десятий'];
const LEFT = { available: 'є місця', few: 'мало місць', soldout: 'місць немає' };

export default async function Page() {
  const { r, s } = await getPage();
  const first = r.dates.findIndex((d) => d.status === 'available');
  const chosen = first >= 0 ? first : r.dates.findIndex((d) => d.status !== 'soldout');
  const start = Math.min(2, r.days.length - 1);
  const from = Math.min(...r.prices.map((p) => p.price));
  const [d0, ...rest] = r.dates.map((d) => d.label);
  const faq = r.faq.filter((f) => f.answer?.trim());
  const Logo = () => <><img src="/img/logo.png" alt="OceanTherapy" /><span>surf &amp; wellness · by KSHISYA</span></>;
  const reqs = s.requisites ? <button type="button" data-open="rq">Реквізити</button> : <button type="button" data-soon="Реквізити скоро зʼявляться">Реквізити</button>;
  const nav = (cur?: string) => <ul>
    <li><a className={cur} href="#other">Ретрити</a></li><li><button type="button" data-soon="">Серф-кемпи</button></li><li><button type="button" data-soon="">Дихання та цигун</button></li>
    <li><button type="button" data-soon="">Про KSHISYA</button></li><li><a href="#form">Контакти</a></li><li>{reqs}</li></ul>;
  const row = (w: string[], n: number) => Array.from({ length: n }, () => w.join('\u00a0 · \u00a0') + '\u00a0 · \u00a0').join('');
  const contacts: [string, string | undefined][] = [['Instagram', s.instagram], ['Email', s.email && `mailto:${s.email}`], ['Telegram', s.telegram], ['WhatsApp', s.whatsapp]];

  return <>
    <div className="open roll" id="top">
      <header className="hero pin" id="hero" data-video={r.heroVideo ? '' : undefined}><Img p={r.heroPhoto} w={2400} eager />
        <nav aria-label="Головне меню"><a className="logo" href="#top"><Logo /></a>{nav('cur')}
          <button type="button" className="burg" id="burg" aria-label="Відкрити меню" aria-expanded="false"><I d="M2 7h16M2 13h16" /></button></nav>
        <div className="hr"><div><h1>{r.country},<br />{r.place}</h1><div className="dates">{r.dates.map((d) => <span key={d.label}>{d.label}</span>)}</div></div>
          <div className="hb"><p>{lines(r.heroText)}</p><a className="btn s" href="#form">Поїхали<i><I d={UP} /></i></a></div></div>
      </header>
      <section className="intro" id="about"><div className="in">
        <div className="il"><div><h2 className="lab">про ретрит</h2><p>{r.aboutText}</p></div><h2 className="rv">{r.aboutTitle}</h2></div>
        <figure id="av" data-video={r.aboutVideo ? '' : undefined}><Img p={r.aboutPhoto} w={1000} /></figure>
        <div className="card"><dl>
          <div><dt>Локація</dt><dd>{r.country}, {r.place}</dd></div>
          <div><dt>Дати</dt><dd>{d0}{rest.length > 0 && <><br />{rest.join(' · ')}</>}</dd></div>
          {r.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          <div><dt>Тривалість</dt><dd>{r.duration}</dd></div><div><dt>Вартість</dt><dd>від {euro(from)}</dd></div></dl>
          <p className="q"><b>{lines(r.quote)}</b><br /><br />{r.quoteText}</p><a className="btn" href="#form">Хочу<i><I d={UP} /></i></a></div>
      </div></section>
    </div>
    <div className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Меню"><header><div className="logo"><Logo /></div><button type="button" className="burg" style={{ display: 'grid' }} id="shut" aria-label="Закрити меню"><I d={X} /></button></header>
      {nav()}<p>Instagram · Telegram · WhatsApp · Email</p></div>

    <section className="wk" id="week"><div className="ph" id="ph">{r.days.map((d, i) => <img key={i} className={i === start ? 'on' : undefined} src={src(d.photo, 2000)} alt="" loading="lazy" style={focus(d.photo)} />)}</div>
      <div className="wi"><div className="wl"><h2 className="lab">розклад тижня</h2><div className="tabs" id="tabs" role="tablist" aria-label="Дні тижня">
        {r.days.map((d, i) => <button type="button" key={i} role="tab" id={`tab${i}`} aria-controls={`day${i}`} aria-selected={i === start} tabIndex={i === start ? 0 : -1}>{d.title}</button>)}</div></div>
        <div className="wd" id="wd">{r.days.map((d, i) => <div key={i} role="tabpanel" id={`day${i}`} aria-labelledby={`tab${i}`} hidden={i !== start}><p className="lab">{ORD[i] || i + 1} день</p><h3>{d.title}</h3><p className="sub">{d.subtitle}</p><ol>{(d.items || []).map((x, j) => <li key={j}>{x}</li>)}</ol><small>{r.scheduleNote}</small></div>)}</div></div></section>

    <section className="team"><div className="in"><div className="top"><h2 className="lab">твої серф-коучі</h2><button type="button" className="tx" data-soon="">уся команда<I d={NEXT} /></button></div>
      <div className="tg">{r.coaches.map((c) => <div key={c.name}><Img p={c.photo} w={240} /><span><h3>{c.name}</h3><p>{c.role}</p></span></div>)}</div></div></section>

    <section className="vibe" id="vibe"><div className="vh"><h2 className="lab">більше вайбу</h2></div><div className="vs" id="vs" tabIndex={0}>
      {r.vibe.map((v, i) => { const [w, h, t] = [[520, 660, 0], [400, 500, 120], [460, 600, 40], [400, 500, 160]][i % 4]; return <figure key={i} style={{ '--w': `${w}px`, '--h': `${h}px`, '--t': `${t}px` } as CSSProperties}><Img p={v.photo} w={1040} /><figcaption><b>{v.title}</b>{v.text}</figcaption></figure>; })}</div>
      <div className="vc"><div className="bar"><i id="vb" /></div><div className="ar"><button type="button" id="vl" aria-label="Назад"><I d={PREV} /></button><button type="button" id="vr" aria-label="Далі"><I d={NEXT} /></button></div></div></section>

    <section id="house"><div className="in"><div className="top"><h2 className="lab">французька дача</h2><Go className="lk" url={r.houseVideo} soon="Відео-тур скоро зʼявиться">Відео-тур дачею<i><I d={UP} /></i></Go></div>
      <div className="hg" id="hg">{r.house.map((p, i) => <button type="button" key={i} aria-label={`Збільшити: ${p.alt || 'фото дачі'}`}><img loading="lazy" src={src(p, i ? 800 : 1300)} data-full={src(p, 1800)} alt={p.alt || ''} style={focus(p)} /></button>)}</div><p className="hn">{r.houseNote}</p></div></section>
    <dialog id="lb" aria-label="Фото дачі"><button type="button" id="lx" aria-label="Закрити"><I d={X} /></button><button type="button" id="lp" aria-label="Попереднє фото"><I d={PREV} /></button><figure><img alt="" /><figcaption id="lc" aria-live="polite" /></figure><button type="button" id="ln" aria-label="Наступне фото"><I d={NEXT} /></button></dialog>

    <section id="way"><div className="in"><div className="top" style={{ alignItems: 'flex-start' }}><h2 className="lab">як дістатися</h2><p className="sub">{r.wayNote}</p></div>
      <div className="wg" id="wg">{r.routes.map((w, i) => <article key={w.title}><button type="button" aria-expanded="false" aria-controls={`w${i}`}><span className="ic"><I d={PLANE} /></span><span className="nm"><h3>{w.title}</h3><small>{w.note}</small></span><span className="mo"><I d={DOWN} /></span></button><div className="fold" id={`w${i}`}><div><p>{(w.steps || []).map((x) => '· ' + x).join('\n')}</p></div></div></article>)}</div>
      <div className="chips">{r.links.map((l) => <Go key={l.title} url={l.url} soon="Посилання скоро зʼявиться">{l.title}<I d={UP} /></Go>)}</div></div></section>
    <section className="rev" id="reviews"><div className="in"><div className="top"><h2 className="lab">відгуки</h2><Go className="lk" url={s.instagram}>Більше в Instagram<i><I d={UP} /></i></Go></div>
      <div className="rg" tabIndex={0} aria-label="Відгуки гостей"><Go className="vid" url={r.reviewVideo} soon="Відео скоро зʼявиться"><Img p={r.reviewPhoto} w={800} /><i><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4v12l9-6z" fill="currentColor" /></svg></i><span>{r.reviewVideoLabel}</span></Go>
        {r.reviews.map((v) => <blockquote key={v.author}><span className="av">{v.initials}</span><p>«{v.text}»</p><footer>{v.author}</footer></blockquote>)}</div></div></section>

    <section className="pr" id="price"><div className="in"><div className="top"><h2 className="lab">вартість</h2><p className="sub">{r.priceNote}</p></div>
      <ul className="pq" id="pq">{r.prices.map((p, i) => <li key={p.name}><header>{p.name.toUpperCase()}{p.badge && <em>{p.badge}</em>}</header><strong>{euro(p.price)}</strong><small>за особу · {r.duration}</small><p>{p.text}</p><a className={i === 1 ? 'btn s' : 'btn'} href="#form" data-room={`r${i}`}>Поїхали<i><I d={UP} /></i></a></li>)}</ul></div></section>

    <section className="fin" id="dive" style={{ padding: 0 }} aria-label="Занурення">
      <div className="surf"><div className="sf" role="img" aria-label={r.finalPhoto.alt || 'Серферка на довгій хвилі, під нею глибина океану'} />
        <div className="say"><h2>{lines(r.finalTitle)}</h2><p>{r.finalText}</p></div></div>
      <div className="deep"><div className="fs" id="form"><form noValidate id="fm">
      <div><h2 className="lab">залишити заявку</h2><p className="fl">Без оплати. Кшися відповість на вказаний контакт.</p></div>
      <div id="fn"><label className="t" htmlFor="name">Імʼя</label><input type="text" id="name" autoComplete="name" maxLength={100} placeholder="Як до вас звертатися" aria-describedby="en" /><p className="er" id="en">Напишіть, як до вас звертатися</p></div>
      <div id="fc"><label className="t" htmlFor="email">Електронна пошта</label><input type="text" inputMode="email" id="email" autoComplete="email" maxLength={120} placeholder="name@email.com" aria-describedby="ec" /><p className="er" id="ec">Перевірте адресу. Потрібна пошта або номер, щоб Кшися могла відповісти</p></div>
      <div id="fp"><label className="t" htmlFor="phone">Контактний номер</label><input type="text" inputMode="tel" id="phone" autoComplete="tel" maxLength={40} placeholder="+380" aria-describedby="ep" /><p className="er" id="ep">Перевірте номер, наприклад +380 67 123 45 67</p>
        <div className="pls" role="radiogroup" aria-label="Месенджер на цьому номері">{['Telegram', 'WhatsApp'].map((x, i) => <label className="pl" key={x}><input type="radio" name="m" value={x} defaultChecked={!i} /><span>{x}</span></label>)}</div></div>
      <input type="text" name="website" id="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <fieldset className="sel"><legend>Дати</legend><button type="button" id="sb" aria-expanded="false" aria-controls="so"><span id="sv">{chosen >= 0 ? r.dates[chosen].label : 'Усі місця зайняті'}</span><I d={DOWN} /></button><div className="fold" id="so"><div>
        {r.dates.map((d, i) => <label className="op" key={d.label}><input type="radio" name="d" value={d.label} defaultChecked={i === chosen} disabled={d.status === 'soldout'} /><span>{d.label}</span><small>{LEFT[d.status] || ''}</small></label>)}</div></div></fieldset>
      <fieldset className="sel"><legend>Формат проживання</legend><button type="button" id="rb" aria-expanded="false" aria-controls="ro"><span id="rl">{r.prices[0]?.name}</span><I d={DOWN} /></button><div className="fold" id="ro"><div>
        {r.prices.map((p, i) => <label className="op" key={p.name}><input type="radio" name="r" id={`r${i}`} value={p.name} defaultChecked={!i} /><span>{p.name}</span><small>{euro(p.price)}</small></label>)}</div></div></fieldset>
      <p className="er" id="eg" role="alert">Не вдалося надіслати заявку. Спробуйте ще раз трохи пізніше.</p>
      <button className="btn s" id="go"><span>Так, я хочу</span></button><small>Надсилаючи заявку, ви погоджуєтесь на обробку контактних даних.</small></form>
      <div className="ok" role="status" tabIndex={-1} id="ok"><h2>Ти вже майже в океані.</h2><p>Заявку надіслано. Кшися відповість на вказаний контакт.</p></div></div></div></section>

    <section className="fa" id="faq"><div className="in"><div className="l"><h2 className="lab">поширені запитання</h2><p>Не знайшли відповідь? Напишіть нам — <a href="#form" style={{ textDecoration: 'underline' }}>форма вище</a>.</p></div>
      <div id="fq">{faq.map((f, i) => <div className="fq" key={f.question}><button type="button" aria-expanded={!i} aria-controls={`q${i}`}>{f.question}<i><I d={PLUS} /></i></button><div className={i ? 'fold' : 'fold on'} id={`q${i}`}><div><p style={{ whiteSpace: 'pre-line' }}>{f.answer}</p></div></div></div>)}</div></div></section>
    <section id="other"><div className="in"><div className="top"><h2 className="lab">інші напрямки</h2></div><div className="og">
      {r.others.map((o) => <Go key={o.title} url={o.url}><Img p={o.photo} w={1300} /><h3>{o.title}</h3><p>{o.text}</p><b style={{ fontWeight: 500 }}>{o.info}</b><span className="btn">Детальніше<i><I d={UP} /></i></span></Go>)}</div></div></section>
    <div className="mq" id="mq" aria-label={[...s.wordsTop, ...s.wordsBottom].join(', ')}><p aria-hidden="true">{row(s.wordsTop, 4)}</p><p aria-hidden="true">{row(s.wordsBottom, 20)}</p></div>
    <footer className="ft"><div className="in"><div className="logo"><Logo /></div><div className="cs">
      <div><h3>Ретрити</h3><ul><li><a href="#top">{r.country}</a></li>{r.others.map((o) => <li key={o.title}><Go url={o.url}>{o.title.split(' · ')[0]}</Go></li>)}</ul></div>
      <div><h3>Формати</h3><ul>{['Серф-кемпи', 'Серфінг-вікенд', 'Дихання і цигун'].map((x) => <li key={x}><button type="button" data-soon="">{x}</button></li>)}</ul></div>
      <div><h3>Контакти</h3><ul>{contacts.map(([n, u]) => <li key={n}><Go url={u} soon="Контакт скоро зʼявиться">{n}</Go></li>)}<li>{reqs}</li></ul></div></div><small>© {new Date().getFullYear()} KSHISYA · OceanTherapy</small></div></footer>
    {s.requisites && <dialog id="rq" className="rq" aria-label="Реквізити"><button type="button" data-close aria-label="Закрити"><I d={X} /></button><h2>Реквізити</h2><p>{s.requisites}</p></dialog>}
    <div className="toast" id="toast" role="status" />
  </>;
}
