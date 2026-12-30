import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Демо',
      links: [
        {
          text: 'Все демо',
          href: getPermalink('/demos'),
        },
        {
          text: 'SaaS-сервис',
          href: getPermalink('/demos/saas'),
        },
        {
          text: 'Стартап',
          href: getPermalink('/demos/startup'),
        },
        {
          text: 'Мобильное приложение',
          href: getPermalink('/demos/mobile-app'),
        },
        {
          text: 'Личный сайт эксперта',
          href: getPermalink('/demos/personal'),
        },
        {
          text: 'Лендинг',
          href: getPermalink('/demos/landing'),
        },
      ],
    },
    {
      text: 'Услуги',
      href: getPermalink('/services'),
    },
    {
      text: 'Цены',
      href: getPermalink('/pricing'),
    },
    {
      text: 'Готовые сайты',
      href: getPermalink('/shop'),
    },
    {
      text: 'Блог',
      href: getBlogPermalink(),
    },
    {
      text: 'О нас',
      href: getPermalink('/about'),
    },
    {
      text: 'Контакты',
      href: getPermalink('/contact'),
    },
  ],
  actions: [
    {
      text: 'Написать в Telegram',
      href: 'https://t.me/wporgru_bot',
      target: '_blank',
      icon: 'tabler:brand-telegram',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Услуги',
      links: [
        { text: 'Что мы делаем', href: getPermalink('/services') },
        { text: 'Цены и тарифы', href: getPermalink('/pricing') },
        { text: 'Готовые сайты', href: getPermalink('/shop') },
        { text: 'Все демо', href: getPermalink('/demos') },
      ],
    },
    {
      title: 'Форматы сайтов',
      links: [
        { text: 'SaaS-сервис', href: getPermalink('/demos/saas') },
        { text: 'Стартап', href: getPermalink('/demos/startup') },
        { text: 'Мобильное приложение', href: getPermalink('/demos/mobile-app') },
        { text: 'Личный сайт эксперта', href: getPermalink('/demos/personal') },
        { text: 'Лендинг', href: getPermalink('/demos/landing') },
      ],
    },
    {
      title: 'Популярные ниши',
      links: [
        { text: 'Юридические услуги для бизнеса', href: getPermalink('/demos/yurist-biznes') },
        { text: 'Ремонт квартир', href: getPermalink('/demos/remont-kvartir') },
        { text: 'Клининговая компания', href: getPermalink('/demos/klining') },
        { text: 'Автосервис', href: getPermalink('/demos/avtoservis') },
        { text: 'База отдыха', href: getPermalink('/demos/baza-otdyha') },
      ],
    },
    {
      title: 'Компания',
      links: [
        { text: 'О нас', href: getPermalink('/about') },
        { text: 'Контакты', href: getPermalink('/contact') },
        { text: 'Блог', href: getBlogPermalink() },
        { text: 'Карта сайта', href: getPermalink('/sitemap-index.xml') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Пользовательское соглашение', href: getPermalink('/terms') },
    { text: 'Политика конфиденциальности', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Telegram', icon: 'tabler:brand-telegram', href: 'https://t.me/wporgru_bot' },
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/wporgru/wporgru-site' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
  ],
  footNote: `© 2026 wporgru. Сайты, которые правятся в Telegram.`,
};
