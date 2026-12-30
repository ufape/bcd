import fs from 'node:fs';
import yaml from 'js-yaml';

const loadConfig = async (configPathOrData: string | object) => {
  if (typeof configPathOrData === 'string') {
    const content = fs.readFileSync(configPathOrData, 'utf8');
    if (configPathOrData.endsWith('.yaml') || configPathOrData.endsWith('.yml')) {
      const config = yaml.load(content) as { site?: Record<string, unknown> };
      // O GitHub Actions informa o endereço publicado; assim o site funciona em
      // usuario.github.io/repositorio e em domínio próprio sem editar arquivos.
      if (process.env.SITE_URL) {
        config.site = { ...config.site, site: process.env.SITE_URL, base: process.env.BASE_PATH || '/' };
      }
      return config;
    }
    return content;
  }

  return configPathOrData;
};

export default loadConfig;
