import { getPermalink } from './utils/permalinks';

export const menu = [
  { text: 'O curso', href: getPermalink('/o-curso') },
  { text: 'Matriz curricular', href: getPermalink('/matriz-curricular') },
  { text: 'Docentes', href: getPermalink('/docentes') },
  { text: 'Estrutura e apoio', href: getPermalink('/estrutura') },
  { text: 'Notícias', href: getPermalink('/noticias') },
  { text: 'Contato', href: getPermalink('/contato') },
];

export const chamada = { text: 'Como ingressar', href: getPermalink('/ingresso') };
