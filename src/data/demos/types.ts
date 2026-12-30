export interface DemoAction {
  text: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'link';
  icon?: string;
}

export interface DemoFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface DemoService {
  title: string;
  price: string;
  description?: string;
  includes?: string[];
}

export interface DemoStep {
  title: string;
  description: string;
  icon?: string;
}

export interface DemoStat {
  amount: string;
  title: string;
  icon?: string;
}

export interface DemoPlan {
  title: string;
  subtitle?: string;
  price: string;
  period?: string;
  note?: string;
  items: string[];
  highlight?: boolean;
  ribbonTitle?: string;
  actionText?: string;
}

export interface DemoTestimonial {
  name: string;
  job?: string;
  text: string;
  rating?: number;
}

export interface DemoCase {
  title: string;
  description: string;
  tag?: string;
}

export interface DemoFaqItem {
  question: string;
  answer: string;
}

export type DemoSection =
  | {
      type: 'features';
      tagline?: string;
      title?: string;
      subtitle?: string;
      items: DemoFeature[];
      columns?: 2 | 3 | 4;
    }
  | {
      type: 'services';
      tagline?: string;
      title?: string;
      subtitle?: string;
      items: DemoService[];
    }
  | {
      type: 'steps';
      tagline?: string;
      title?: string;
      subtitle?: string;
      items: DemoStep[];
    }
  | {
      type: 'stats';
      items: DemoStat[];
    }
  | {
      type: 'pricing';
      tagline?: string;
      title?: string;
      subtitle?: string;
      plans: DemoPlan[];
    }
  | {
      type: 'testimonials';
      tagline?: string;
      title?: string;
      subtitle?: string;
      items: DemoTestimonial[];
    }
  | {
      type: 'faq';
      tagline?: string;
      title?: string;
      subtitle?: string;
      items: DemoFaqItem[];
    }
  | {
      type: 'cases';
      tagline?: string;
      title?: string;
      subtitle?: string;
      items: DemoCase[];
    }
  | {
      type: 'text';
      tagline?: string;
      title?: string;
      subtitle?: string;
      paragraphs: string[];
      points?: string[];
    };

export interface DemoHero {
  badge?: string;
  title: string;
  subtitle: string;
  primaryAction?: DemoAction;
  secondaryAction?: DemoAction;
  highlights?: string[];
  variant?: 'split' | 'center';
  mockTitle?: string;
  mockItems?: string[];
}

export interface Demo {
  slug: string;
  name: string;
  /** Короткое имя для карточек каталога */
  cardTitle?: string;
  category: 'industry' | 'format';
  /** Группа на главной: например «Юридические услуги» или «Форматы сайтов» */
  group: string;
  icon: string;
  /** RGB-триплет акцента, например '37 99 235' */
  accent: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  hero: DemoHero;
  sections: DemoSection[];
  /** Цена готового сайта в рублях (для магазина) */
  price?: number;
  shopDescription?: string;
}
