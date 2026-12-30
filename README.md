# Site do Bacharelado em Ciência de Dados da UFAPE

Site estático em [Astro](https://astro.build), feito a partir do template [AstroWind](https://github.com/arthelokyo/astrowind) (licença MIT). As páginas geradas não têm JavaScript.

## Editar o conteúdo

| O que mudar                         | Onde                                                                                     |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| Publicar uma notícia                | novo arquivo `.md` em `src/data/noticias/` (copie o existente; `rascunho: true` esconde) |
| E-mail e nome da coordenação, links | `src/data/curso.ts`                                                                      |
| Datas, pesos e vagas do SiSU        | `src/data/sisu.ts`                                                                       |
| Docentes                            | `src/data/docentes.ts`                                                                   |
| Matriz, ementas e optativas         | `python scripts/gerar-matriz.py "caminho/PPC BCD.docx"` (requer Pandoc)                  |
| Textos das páginas                  | `src/pages/`                                                                             |
| Cores e tipografia                  | `src/assets/styles/tailwind.css`                                                         |

Não edite `src/data/matriz.json` à mão: ele é gerado a partir do PPC, e o script para se as cargas horárias não somarem 3.200 h.

## Rodar no computador

Requer Node.js 22.22.3 ou mais recente.

```bash
npm ci
npm run dev          # http://localhost:4321/bcd-ufape/
npm run check        # tipos, lint e formatação
npm run build
npm run check:links  # links internos do site gerado
```

O OneDrive tenta sincronizar os milhares de arquivos de `node_modules`, o que deixa tudo lento. Prefira clonar o repositório em uma pasta fora dele, como `C:\dev\bcd-ufape`.

## Publicação (CI/CD)

O arquivo `.github/workflows/site.yml` faz tudo:

- em cada _pull request_, verifica o código, gera o site e confere os links;
- em cada _push_ na `main`, faz o mesmo e publica no GitHub Pages;
- toda segunda-feira, publica de novo, para que os prazos vencidos do SiSU saiam da página inicial.

### Primeira publicação

1. Crie no GitHub um repositório **privado** e vazio.
2. Em _Settings > Pages > Build and deployment > Source_, escolha **GitHub Actions**.
3. Envie o código:

   ```bash
   git remote add origin https://github.com/USUARIO/REPOSITORIO.git
   git push -u origin main
   ```

O GitHub só oferece Pages em repositório privado nos planos Pro, Team ou Enterprise. No plano gratuito, o repositório precisa ser público. Nos dois casos, o **site** fica visível para qualquer pessoa.

O endereço (`usuario.github.io/repositorio` ou domínio próprio) é detectado pelo workflow. Não é preciso editar arquivos ao mudar o nome do repositório.

## Marca e fontes

As cores, o logotipo e o brasão seguem o [Memorial Descritivo da UFAPE](https://ufape.edu.br/logomarca). A pesquisa que orientou o conteúdo e as pendências estão em [`docs/`](docs/). A licença MIT cobre o código do template, não a marca da UFAPE nem os textos do site.
