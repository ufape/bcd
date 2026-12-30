// Confere se todo link, imagem e âncora interna do site gerado em dist/ existe.
// Uso: npm run build && npm run check:links
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const arquivos = fs.readdirSync(dist, { recursive: true }).map((f) => path.join(dist, f));
const paginas = arquivos.filter((f) => f.endsWith('.html'));
const ler = (f) => fs.readFileSync(f, 'utf8');

// O endereço base vem do link canônico da página inicial.
const canonico = ler(path.join(dist, 'index.html')).match(/rel="canonical" href="([^"]+)"/)[1];
const { origin, pathname: base } = new URL(canonico);
const erros = [];
let total = 0;

for (const pagina of paginas) {
  let html = ler(pagina);
  const rel = path.relative(dist, pagina).replaceAll('\\', '/');
  const url = new URL(rel.replace(/index\.html$/, ''), origin + base);
  if (rel === '404.html') html = html.replace(/<link rel="canonical"[^>]*>/, ''); // a página 404 não tem endereço próprio
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]*)"/g))
    refs.push(...m[1].split(',').map((s) => s.trim().split(/\s+/)[0]));

  for (const ref of refs) {
    const alvo = new URL(ref.replaceAll('&amp;', '&'), url);
    if (alvo.origin !== origin) continue;
    total++;
    if (!alvo.pathname.startsWith(base)) {
      erros.push(`${rel}: ${ref} não usa o endereço base ${base}`);
      continue;
    }
    let arquivo = path.join(dist, decodeURIComponent(alvo.pathname.slice(base.length)));
    if (alvo.pathname.endsWith('/')) arquivo = path.join(arquivo, 'index.html');
    if (!fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) erros.push(`${rel}: ${ref} não existe`);
    else if (alvo.hash && !ler(arquivo).includes(`id="${decodeURIComponent(alvo.hash.slice(1))}"`))
      erros.push(`${rel}: âncora ${ref} não existe`);
  }
}

if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
console.log(`${total} links internos conferidos em ${paginas.length} páginas.`);
