import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

import astrowind from './vendor/integration';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  output: 'static',

  // A fonte da marca é a Trebuchet MS, que vem no Windows e no macOS mas não pode
  // ser redistribuída. A Fira Sans só é baixada onde a Trebuchet não existe (Android, Linux).
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Fira Sans',
      cssVariable: '--font-fira',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],

  integrations: [sitemap(), icon({ include: { tabler: ['*'] } }), astrowind({ config: './src/config.yaml' })],

  image: { responsiveStyles: true },

  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '~': path.resolve(__dirname, './src') } },
  },
});
