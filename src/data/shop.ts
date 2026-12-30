import { demos } from './demos';

export interface ShopItem {
  slug: string;
  name: string;
  summary: string;
  price: number;
  oldPrice: number;
  group: string;
  icon: string;
  accent: string;
  demoSlug: string;
  includes: string[];
}

export const formatPrice = (value: number) => `${value.toLocaleString('ru-RU').replace(/\u00A0/g, ' ')} ₽`;

const SHOP_INCLUDES = [
  'Исходники сайта и доступ к репозиторию',
  'Установка на ваш домен с HTTPS',
  'Замена текстов, цен и фотографий под ваш бизнес',
  'Подключение ИИ-агента в Telegram',
  'Первый месяц обслуживания и правок — бесплатно',
];

const oldPriceFor = (price: number) => Math.round((price * 1.5) / 1000) * 1000 - 100;

export const SHOP_ITEMS: ShopItem[] = demos
  .filter((demo) => typeof demo.price === 'number')
  .map((demo) => ({
    slug: demo.slug,
    name: demo.cardTitle ?? demo.name,
    summary: demo.shopDescription ?? demo.summary,
    price: demo.price as number,
    oldPrice: oldPriceFor(demo.price as number),
    group: demo.group,
    icon: demo.icon,
    accent: demo.accent,
    demoSlug: demo.slug,
    includes: SHOP_INCLUDES,
  }));

export const getShopItem = (slug: string) => SHOP_ITEMS.find((item) => item.slug === slug);

/** Группы товаров в порядке появления в каталоге */
export const SHOP_GROUPS: Array<{ title: string; items: ShopItem[] }> = SHOP_ITEMS.reduce(
  (groups, item) => {
    const last = groups[groups.length - 1];
    if (last && last.group === item.group) last.items.push(item);
    else groups.push({ title: item.group, items: [item] });
    return groups;
  },
  [] as Array<{ title: string; items: ShopItem[] }>
);
