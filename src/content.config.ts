import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const noticias = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/noticias' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.date(),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { noticias };
