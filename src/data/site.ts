export const SITE = {
  brand: 'wporgru',
  tagline: 'Сайты, которые правятся в Telegram',
  telegram: 'https://t.me/wporgru_bot',
  telegramHandle: '@wporgru_bot',
  phone: '+7 (900) 000-00-00',
  phoneHref: 'tel:+79000000000',
  email: 'hello@wporgru.ru',
  workMode: 'Работаем удалённо, по всей России',
};

export interface Tariff {
  name: string;
  price: string;
  monthly: string;
  subtitle: string;
  features: string[];
  highlight?: boolean;
  ribbon?: string;
}

export const TARIFFS: Tariff[] = [
  {
    name: 'Старт',
    price: '29 900 ₽',
    monthly: '2 900 ₽/мес',
    subtitle: 'Лендинг или сайт-визитка для одного направления',
    features: [
      'Лендинг до 6 блоков или сайт-визитка',
      'Форма заявки, которая приходит в Telegram',
      'Базовое SEO: заголовки, метатеги, robots, sitemap',
      'Подключение домена и HTTPS',
      'Правки текстов, цен и фото через бота',
      'Запуск за 3–5 рабочих дней',
    ],
  },
  {
    name: 'Бизнес',
    price: '59 900 ₽',
    monthly: '5 900 ₽/мес',
    subtitle: 'Многостраничный сайт с услугами, кейсами и блогом',
    features: [
      'До 10 страниц: услуги, цены, кейсы, о компании, контакты',
      'Индивидуальная адаптация дизайна под ваш бренд',
      'Блог и статьи, которые можно править через бота',
      'Расширенное SEO: разметка, скорость, структура',
      'Приоритетные правки и помощь с контентом',
      'Запуск за 7–10 рабочих дней',
    ],
    highlight: true,
    ribbon: 'Выбирают чаще',
  },
  {
    name: 'Магазин и интеграции',
    price: 'от 99 900 ₽',
    monthly: 'от 7 900 ₽/мес',
    subtitle: 'Интернет-магазин, каталог, оплата и CRM',
    features: [
      'Каталог товаров или услуг с корзиной и заказами',
      'Онлайн-оплата и уведомления в Telegram',
      'Интеграции с CRM, складом и доставкой',
      'Личный кабинет и роли сотрудников',
      'Перенос данных со старого сайта',
      'Оценка после бесплатного разбора задачи',
    ],
  },
];

export interface Niche {
  title: string;
  icon: string;
  /** Слаги демо-сайтов этой ниши */
  demos: string[];
  note?: string;
}

/** 12 ниш, выведенных на главной. Цифры и комментарии спроса на сайт не выводятся. */
export const NICHES: Niche[] = [
  {
    title: 'Юридические услуги',
    icon: 'tabler:scale',
    demos: ['yurist-biznes', 'avtoyurist', 'avarkom', 'bankrotstvo-fizlic'],
    note: 'Четыре готовых сценария: B2B-сопровождение, автоюрист, аварком и банкротство физлиц.',
  },
  {
    title: 'Ремонт квартир',
    icon: 'tabler:home',
    demos: ['remont-kvartir'],
    note: 'Фото объектов, сметы, цены за м² и регулярные акции.',
  },
  {
    title: 'Клининговая компания',
    icon: 'tabler:sparkles',
    demos: ['klining'],
    note: 'Простые пакеты услуг и быстрая заявка с телефона.',
  },
  {
    title: 'Автосервис',
    icon: 'tabler:car',
    demos: ['avtoservis'],
    note: 'Прайс, сезонные акции и запись в один клик.',
  },
  {
    title: 'Натяжные потолки',
    icon: 'tabler:layout-grid',
    demos: ['natyazhnye-potolki'],
    note: 'Цена за м², примеры работ и замер за один день.',
  },
  {
    title: 'База отдыха',
    icon: 'tabler:trees',
    demos: ['baza-otdyha'],
    note: 'Домики, бани и бронирование без посредников.',
  },
  {
    title: 'Строительство домов',
    icon: 'tabler:building-cottage',
    demos: ['stroitelstvo-domov'],
    note: 'Проекты, этапы стройки и расчёт стоимости.',
  },
  {
    title: 'Бухгалтерские услуги',
    icon: 'tabler:calculator',
    demos: ['buhgalterskie-uslugi'],
    note: 'Понятные тарифы и ежемесячная подписка для B2B.',
  },
  {
    title: 'Глэмпинг',
    icon: 'tabler:tent',
    demos: ['glemping'],
    note: 'Сезонные тарифы и атмосферные фото для бронирований.',
  },
  {
    title: 'Детейлинг',
    icon: 'tabler:droplet',
    demos: ['deteiling'],
    note: 'Кейсы «до и после» и высокий чек в крупных городах.',
  },
  {
    title: 'Кузовной ремонт',
    icon: 'tabler:tool',
    demos: ['kuzovnoy-remont'],
    note: 'Прайс, фото работ и понятные сроки.',
  },
  {
    title: 'Установка кондиционеров',
    icon: 'tabler:snowflake',
    demos: ['ustanovka-konditsionerov'],
    note: 'Быстрая установка, гарантия и сезонные акции.',
  },
];

export interface FormatDemo {
  slug: string;
  title: string;
  icon: string;
  description: string;
}

/** 5 форматов сайтов, адаптированных под РФ */
export const FORMAT_DEMOS: FormatDemo[] = [
  {
    slug: 'saas',
    title: 'SaaS-сервис',
    icon: 'tabler:cloud',
    description: 'Лендинг облачного сервиса с тарифами, метриками и отзывами клиентов.',
  },
  {
    slug: 'startup',
    title: 'Стартап',
    icon: 'tabler:rocket',
    description: 'Страница продукта для инвестора и первых клиентов: проблема, решение, рынок.',
  },
  {
    slug: 'mobile-app',
    title: 'Мобильное приложение',
    icon: 'tabler:device-mobile',
    description: 'Промо-сайт приложения с экранами, функциями и тарифами.',
  },
  {
    slug: 'personal',
    title: 'Личный сайт эксперта',
    icon: 'tabler:user',
    description: 'Персональная страница специалиста: услуги, опыт, отзывы, запись.',
  },
  {
    slug: 'landing',
    title: 'Лендинг',
    icon: 'tabler:layout',
    description: 'Одностраничник под один продукт или курс с оффером и формой заявки.',
  },
];
