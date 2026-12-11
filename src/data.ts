export const PAGES = ['home', 'france', 'baleal', 'azores', 'camps'] as const
export type PageKey = (typeof PAGES)[number]

export interface DateOpt {
  label: string // as written in summary
  short: string // for sticky bar
  soldOut?: boolean
}
export interface RoomOpt {
  code: string
  price: number // per person (retreats) or accommodation from-price (camps)
}

export interface Booking {
  kind: 'retreat' | 'camp'
  dates: DateOpt[]
  rooms: RoomOpt[]
  defaultRoom: number
  deposit: number // per person for retreats
  fromPrice: number
}

export const BOOKING: Partial<Record<PageKey, Booking>> = {
  france: {
    kind: 'retreat',
    dates: [
      { label: '30 травня – 6 червня', short: '30.05–6.06' },
      { label: '6 – 13 червня', short: '6–13.06' },
      { label: '3 – 10 вересня', short: '3–10.09' },
    ],
    rooms: [
      { code: 'Private room', price: 2850 },
      { code: 'Shared room', price: 2350 },
      { code: 'Twin room', price: 2150 },
    ],
    defaultRoom: 1,
    deposit: 1000,
    fromPrice: 2150,
  },
  baleal: {
    kind: 'retreat',
    dates: [
      { label: '8 – 15 травня', short: '8–15.05' },
      { label: '15 – 22 травня', short: '15–22.05', soldOut: true },
      { label: '25 вересня – 2 жовтня', short: '25.09–2.10' },
    ],
    rooms: [
      { code: 'Private room', price: 2350 },
      { code: 'Shared room', price: 1950 },
    ],
    defaultRoom: 1,
    deposit: 1000,
    fromPrice: 1950,
  },
  azores: {
    kind: 'retreat',
    dates: [{ label: '3 – 10 жовтня', short: '3–10.10' }],
    rooms: [
      { code: 'Private room', price: 2850 },
      { code: 'Shared room', price: 2250 },
    ],
    defaultRoom: 1,
    deposit: 1000,
    fromPrice: 2250,
  },
  camps: {
    kind: 'camp',
    dates: [
      { label: '14 – 21 червня', short: '14–21.06' },
      { label: '5 – 12 липня', short: '5–12.07', soldOut: true },
      { label: '23 – 30 серпня', short: '23–30.08' },
      { label: '6 – 13 вересня', short: '6–13.09' },
    ],
    rooms: [
      { code: 'Private room', price: 800 },
      { code: 'Private apartment', price: 1500 },
    ],
    defaultRoom: 0,
    deposit: 0.3,
    fromPrice: 2460,
  },
}

export const CAMP_PACKAGE = 2460

const PREPAY =
  'Передплата гарантує бронювання місця і не повертається у разі скасування з вашої ініціативи. Через проблеми зі здоров’ям або форс-мажор, якщо повідомити організатора не пізніше ніж за 60 календарних днів до старту, передплату можна перенести: один раз протягом 12 місяців за наявності місць; у разі зміни вартості — доплата різниці. Менш ніж за 60 днів передплата не повертається і не переноситься.'

const COMMON: Record<string, string> = {
  'Що входить у вартість програми?':
    'Повна семиденна програма за методом OceanTherapy, навчання серфінгу та всі практики, спорядження, страхування на час занять, проживання, щоденні сніданки та вітальна вечеря, зустріч в аеропорту і трансфер назад. Вам лишається обрати дати та придбати авіаквитки.',
  'Чи потрібен досвід серфінгу та фізична підготовка?':
    'Ні. До нас приїжджають і новачки, і досвідчені серфери: групи формуються за рівнем, навчання — у вашому темпі. Не потрібно бути в ідеальній формі — лише бажання спробувати. Решти ми навчимо!',
  'Чи повертається передплата?': PREPAY,
  'Що взяти з собою?': 'Детальний список речей ми надішлемо після бронювання разом з усією організаційною інформацією.',
  'Чи може дитина брати участь, якщо не вміє плавати?':
    'Так! Уміння плавати не обов’язкове — головне любов до води та бажання спробувати нове. Ми поступово адаптуємо дитину до океану, вчимо основ серфінгу та безпечної поведінки у воді; інструктори підбирають умови за віком і рівнем.',
  'Чи можна приїхати всією родиною — з татом, бабусею чи дідусем?':
    'Звичайно! GOOD DAYS — сімейні канікули для всіх поколінь. Допоможемо підібрати формат проживання та участі з урахуванням інтересів кожного.',
  'Які умови бронювання та повернення передплати?':
    '30% — під час бронювання; ще 30% — за 60 днів до старту, якщо ви обрали приватне розміщення; решта — після прибуття. У разі скасування з вашої ініціативи передплата не повертається. Якщо з поважних причин повідомите нас за 60+ календарних днів — запропонуємо інші дати й перенесемо передплату за наявності місць.',
}

const HOW: Partial<Record<PageKey, string>> = {
  france:
    'Найзручніше — через аеропорт Біарріца (BIQ), 40–45 хв до вілли. Також можна через Бордо або Париж поїздом до Saint-Vincent-de-Tyrosse. Груповий трансфер у день прибуття і від’їзду включено.',
  baleal:
    'Летіть в аеропорт Лісабона (LIS) — ми зустрінемо вас і за ~1 год 15 хв довеземо до готелю на березі океану. Груповий трансфер в обидва боки включено.',
  azores:
    'Летіть в аеропорт Понта-Делгада (PDL) — прямі рейси з Лісабона та Порту, ~2 год 30 хв. Ми зустрінемо вас і відвеземо на віллу. Груповий трансфер в обидва боки включено.',
}

export function faqAnswer(page: PageKey, q: string) {
  if (q === 'Як дістатися?') return HOW[page] || HOW.france!
  return COMMON[q] || ''
}

export const ANCHORS: Record<string, string> = {
  'Дати й вартість': 'booking',
  'Залишити заявку': 'form',
  FAQ: 'faq',
  'Що тобі ближче': 'formats',
  'Найближчі дати': 'dates',
  'Про Кшисю': 'about',
  'Відгуки': 'reviews',
  'Локація': 'location',
}

export const fmt = (v: number) => Math.round(v).toLocaleString('uk-UA').replace(/[\u00a0\u202f\s]/g, ' ') + ' €'
