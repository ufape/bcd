import type { HTMLAttributes } from 'astro/types';

export interface MetaData {
  title?: string;
  description?: string;
  ignoreTitleTemplate?: boolean;
  robots?: { index?: boolean; follow?: boolean };
  type?: 'website' | 'article';
}

export interface CallToAction extends Omit<HTMLAttributes<'a'>, 'slot'> {
  text?: string;
}
