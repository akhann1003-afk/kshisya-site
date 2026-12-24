// Початковий вміст сторінки. Доки поле в адмінці порожнє, сайт бере текст і фото звідси.
export type Photo = { image?: any; localPhoto?: string; alt?: string };
export type DateStatus = 'available' | 'few' | 'soldout';
export type Retreat = {
  country: string; place: string; heroText: string; heroPhoto: Photo; heroVideo: boolean;
  dates: { label: string; status: DateStatus }[];
  aboutText: string; aboutTitle: string; aboutPhoto: Photo;
  facts: { label: string; value: string }[];
  quote: string; quoteText: string;
  scheduleMode: 'photo' | 'ocean'; scheduleNote: string; oceanPhoto: Photo;
  days: { title: string; subtitle: string; items: string[]; photo: Photo }[];
  coaches: { name: string; role: string; photo: Photo }[];
  vibe: { title: string; text: string; photo: Photo }[];
  house: Photo[]; houseNote: string; houseVideo?: string;
  reviewVideo?: string; reviewVideoLabel: string; reviewPhoto: Photo;
  reviews: { author: string; initials: string; text: string }[];
  priceNote: string; duration: string;
  prices: { name: string; price: number; text: string; badge?: string }[];
  finalTitle: string; finalText: string; finalPhoto: Photo;
  faq: { question: string; answer?: string }[];
  wayNote: string;
  routes: { title: string; note: string; steps: string[] }[];
  links: { title: string; url?: string }[];
  others: { title: string; text: string; info: string; photo: Photo; url?: string }[];
};
export type Settings = {
  instagram?: string; email?: string; telegram?: string; whatsapp?: string;
  requisites?: string; wordsTop: string[]; wordsBottom: string[];
};

const ph = (n: string, alt = ''): Photo => ({ localPhoto: `/img/${n}.jpg`, alt });
const R = 'Ранкова практика OceanTherapy', O = 'Обід та сієста', S = 'Серф-брифінг та урок серфінгу', B = 'Сніданок', P = 'Пілатес';

export const france: Retreat = {
  country: 'Франція', place: 'Сеньосс',
  heroText: 'Серф-ретрит на французькій дачі.\nНавчання серфінгу, практики відновлення та відпочинок для душі й тіла.',
  heroPhoto: ph('hero', 'Атлантичний океан біля Сеньосса згори'), heroVideo: true,
  dates: [
    { label: '30 травня – 6 червня', status: 'few' },
    { label: '6–13 червня', status: 'available' },
    { label: '3–10 вересня', status: 'available' },
  ],
  aboutText: 'The OceanTherapy Method — сім днів серфінгу, відновлення та якісного часу для себе.\nАвторський метод поєднує навчання серфінгу з практиками роботи з тілом, диханням та увагою, спрямованими на відновлення ментального й фізичного благополуччя.',
  aboutTitle: 'Тиждень серфінгу в Атлантиці та відпочинку на французькій дачі',
  aboutPhoto: ph('intro', 'Група практикує біля басейну французької дачі'),
  facts: [
    { label: 'Формат', value: 'Adults only' },
    { label: 'Рівень серфінгу', value: 'початківці й досвідчені' },
    { label: 'Група', value: 'до 16 гостей' },
  ],
  quote: 'Ти — найголовніше, що в тебе є.\nТвій стан — найцінніше, що в тебе є.',
  quoteText: 'Дозволь собі час для себе. Для справжнього відпочинку, нових емоцій та оздоровлення.',
  scheduleMode: 'photo',
  scheduleNote: 'Послідовність занять може змінюватися залежно від океанічних та погодних умов.',
  oceanPhoto: ph('ocean'),
  days: [
    { title: 'Welcome', subtitle: 'Знайомство', items: ['Зустріч і трансфер до дачі', 'Розміщення та відпочинок', 'Вітальна вечеря, знайомство з командою та учасниками'], photo: ph('d1') },
    { title: 'Connection', subtitle: 'Перший контакт', items: [R, B, S, O, P, 'Практика ментального відновлення та письмо', 'Прогулянка на захід сонця, вечеря'], photo: ph('d2') },
    { title: 'Balance', subtitle: 'Відчуття балансу', items: [R, B, S, O, P, 'Велопрогулянка до озера Étang Noir', 'Практика цигун та ментального відновлення серед природи', 'Вечеря'], photo: ph('d3') },
    { title: 'Awareness', subtitle: 'Усвідомленість', items: [R, B, 'Теоретична лекція з серфінгу та урок в океані', O, P, 'Ментальне відновлення та письмо', 'Захід сонця', 'Вечеря та чайна медитація'], photo: ph('d4') },
    { title: 'Silence', subtitle: 'Мистецтво тиші', items: [R, B, S, O, P, 'Подорож у мовчанні сосновим лісом Ланд', 'Какао-церемонія та ментальне відновлення', 'Вечеря'], photo: ph('d5') },
    { title: 'Recovery', subtitle: 'Глибоке відновлення', items: [R, B, 'Фінальний урок серфінгу', O, P, 'Індивідуальні масажі', 'Саундхілінг із тибетськими чашами', 'Ментальне відновлення та письмо'], photo: ph('d6') },
    { title: 'Integration', subtitle: 'Інтеграція досвіду', items: ['Пілатес і сніданок', 'Масажі', 'Професійна фотосесія', 'Пікнік серед природи', 'Підсумки та інтеграція досвіду', 'Святкова завершальна вечеря'], photo: ph('d7') },
    { title: 'See you in the ocean', subtitle: 'До нових зустрічей', items: [B, 'Прощання та трансфер'], photo: ph('d8') },
  ],
  coaches: [
    { name: 'KSHISYA', role: 'Засновниця OceanTherapy · серф-коуч · коуч дихання і цигуну', photo: ph('kshisya', 'KSHISYA з дошкою') },
    { name: 'Henry Mesa', role: 'Серф-коуч ретриту · ставить на дошку новачків і розбирає техніку досвідчених', photo: ph('henry', 'Henry Mesa') },
  ],
  vibe: [
    { title: 'Атлантика і ліси Ланд', text: 'Океан, безкраї соснові ліси й озера — одні з найбільших у Європі', photo: ph('v1') },
    { title: 'Французьке мистецтво жити', text: 'Повільні ранки, сієста, вино на заході сонця', photo: ph('v2') },
    { title: 'Гастрономія Країни Басків', text: 'Ринки, устриці й довгі вечері за спільним столом', photo: ph('v3') },
    { title: 'Тиша соснового лісу', text: 'Стежками соснового лісу Ланд — до тиші й себе', photo: ph('v4') },
    { title: 'Дорога до Étang Noir', text: 'Велопрогулянка лісом до озера', photo: ph('v5') },
  ],
  house: ['Басейн і сад', 'Котедж серед сосен', 'Вітальня', 'Стіл на терасі', 'Спальня з виходом у сад', 'Літня тераса', 'Патіо біля кімнати', 'Світла спальня'].map((a, i) => ph(`h${i + 1}`, a)),
  houseNote: 'Сеньосс · 400 м до океану · ліси Ланд поруч · басейн',
  reviewVideoLabel: 'Відео-відгук · 1:20', reviewPhoto: ph('review', 'Кадр відеовідгуку'),
  reviews: [
    { author: 'Лариса Матюшенко', initials: 'ЛМ', text: 'Це був ретрит про фізичне і ментальне відновлення, про пізнання себе і дуже теплих, щирих людей.' },
    { author: '@iro4ka_rudenko', initials: 'IR', text: 'Слово тижня — щастя. Кшися і Тата огорнули кожного з нас окремо і всіх разом турботою і любовʼю.' },
    { author: '@oksana.nutrition.way', initials: 'ON', text: 'Я вчуся йти. Не поспішати, не виправдовуватися, не доводити. Іноді найглибші зцілення приходять, коли ми просто дозволяємо собі бути.' },
  ],
  priceNote: 'Досвід однаковий для всіх — ви обираєте лише формат проживання.', duration: '8 днів / 7 ночей',
  prices: [
    { name: 'окрема кімната', price: 2850, text: 'Індивідуальне розміщення у приватній кімнаті. Для тих, хто цінує особистий простір, приватність та можливість побути наодинці із собою.' },
    { name: 'кімната для двох', price: 2350, text: 'Двомісне розміщення для пар або друзів, які подорожують разом та бажають розділити цей досвід із близькою людиною.' },
    { name: 'підселення', price: 2150, badge: 'лише 2 місця', text: 'Розміщення у двомісній кімнаті з іншим учасником програми, зі спільною ванною кімнатою та санвузлом.' },
  ],
  finalTitle: 'Дозволь собі\nпірнути', finalText: 'Сім днів, після яких ти повернешся до себе', finalPhoto: ph('final', 'Серферка на довгій хвилі'),
  faq: [
    { question: 'Чи можна приїхати самій?', answer: 'Так. Програма побудована так, щоб ви відчули себе частиною групи з першого вечора — знайомство починається на вітальній вечері. Якщо цінуєте особистий простір, оберіть окрему кімнату.' },
    { question: 'Чи потрібен досвід серфінгу та спеціальна фізична підготовка?', answer: 'Ні. До нас приїжджають як новачки, так і досвідчені серфери. Групи формуються відповідно до рівня підготовки, а навчання відбувається з урахуванням індивідуальних можливостей та темпу кожного учасника. Усе, що вам потрібно, — бажання спробувати. Решти ми вас навчимо!' },
    { question: 'Чи повертається передоплата?', answer: 'Передоплата гарантує бронювання місця та не підлягає поверненню у разі скасування участі з вашої ініціативи. У разі проблем зі здоров’ям або форс-мажору, за умови повідомлення не пізніше ніж за 60 календарних днів, можливе одноразове перенесення протягом 12 місяців за наявності місць; у разі зміни вартості учасник сплачує різницю. Менш ніж за 60 днів передоплата не повертається та не переноситься.' },
    { question: 'Що взяти з собою?' },
  ],
  wayNote: 'Трансфер з Біарріца або Saint-Vincent-de-Tyrosse включено.',
  routes: [
    { title: 'через Біарріц', note: 'найзручніше · 40–45 хв', steps: ['Biarritz Pays Basque Airport (BIQ)', 'близько 45 км · 40–45 хвилин', 'Зустрінемо та відвеземо до дачі'] },
    { title: 'через Бордо', note: 'літак + поїзд · 2,5–3,5 год', steps: ['Bordeaux-Mérignac (BOD)', 'Поїзд до Saint-Vincent-de-Tyrosse, 1,5–2 год', 'Зустрінемо на станції'] },
    { title: 'через Париж', note: 'літак + TGV · 4–5 год', steps: ['CDG або Orly, далі Gare Montparnasse', 'TGV + TER через Dax або Bordeaux', '4–5 год поїздом до Saint-Vincent-de-Tyrosse'] },
  ],
  links: [{ title: 'Аеропорт Біарріца' }, { title: 'Аеропорт Бордо' }, { title: '30’Direct' }, { title: 'SNCF Connect' }],
  others: [
    { title: 'Португалія · Балеал', text: 'Наш дім. Життя в ритмі океану.', info: '8–15 травня · 15–22 травня · 25 вересня – 2 жовтня · від 1 950 €', photo: ph('port', 'Узбережжя Балеалу') },
    { title: 'Азори · Сан-Мігель', text: 'Подорож до стихій. Відчути силу природи.', info: '3–10 жовтня · від 2 250 €', photo: ph('azor', 'Затока на Азорах') },
  ],
};

export const settings: Settings = {
  wordsTop: ['Океан', 'Серфінг', 'Природа', 'Гастрономія', 'Відновлення', 'Естетика', 'Насолода'],
  wordsBottom: ['Свобода', 'Рух', 'Баланс'],
};
