import { legalDemos } from './legal';
import { homeDemos } from './home';
import { autoDemos } from './auto';
import { leisureDemos } from './leisure';
import { b2bDemos } from './b2b';
import { formatDemos } from './formats';
import type { Demo } from './types';

export const demos: Demo[] = [
  ...legalDemos,
  ...homeDemos,
  ...autoDemos,
  ...leisureDemos,
  ...b2bDemos,
  ...formatDemos,
];

export const industryDemos = demos.filter((demo) => demo.category === 'industry');
export const formatDemoPages = demos.filter((demo) => demo.category === 'format');

export const getDemo = (slug: string): Demo | undefined => demos.find((demo) => demo.slug === slug);
