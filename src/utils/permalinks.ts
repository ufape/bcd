import { SITE } from 'astrowind:config';

import { trim } from '~/utils/utils';

export const trimSlash = (s: string) => trim(trim(s, '/'));

const juntar = (...partes: string[]) => '/' + partes.map(trimSlash).filter(Boolean).join('/');

/** Endereço de uma página interna, com o `base` do site e barra final. */
export const getPermalink = (slug = ''): string => {
  if (/^(https?:|mailto:|tel:|#)/.test(slug)) return slug;
  const [caminho, ancora] = slug.split('#');
  const url = juntar(SITE.base || '/', caminho);
  return (url === '/' ? url : url + '/') + (ancora ? `#${ancora}` : '');
};

/** Endereço de um arquivo (sem barra final), com o `base` do site. */
export const getAsset = (caminho: string): string => juntar(SITE.base || '/', caminho);

export const getHomePermalink = (): string => getPermalink('/');

/** Endereço absoluto, para SEO. */
export const getCanonical = (caminho = ''): string => String(new URL(caminho, SITE.site));
