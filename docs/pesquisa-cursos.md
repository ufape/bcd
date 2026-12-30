# Pesquisa: o que os cursos divulgam

Levantamento feito em 30/12/2026, com a leitura direta das páginas públicas. "Sim" indica que a informação aparece na página do curso ou no menu dela.

| Informação                   | [USP/ICMC](https://www.icmc.usp.br/graduacao/ciencia-de-dados-bacharelado) | [UFMG](https://dcc.ufmg.br/bacharelado-em-ciencia-de-dados/) | [UFV](https://cdd.ufv.br/) | [UFRRJ](https://cursos.ufrrj.br/grad/cienciadedados-tr/) | [UFPB](https://cdia.ci.ufpb.br/) | [UFPE (IA)](https://portal.cin.ufpe.br/graduacao/inteligencia-artificial/) |
| ---------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------- | -------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------------- |
| Vagas, turno ou duração      | Sim                                                                        | Sim                                                          | Sim                        | Sim                                                      | Sim                              | Sim                                                                        |
| O que é o curso              | Sim                                                                        | Sim                                                          | Sim                        | Sim                                                      | Sim                              | não visto                                                                  |
| Forma de ingresso            | Sim                                                                        | Sim                                                          | não visto                  | Sim                                                      | não visto                        | Sim                                                                        |
| Perfil do egresso ou atuação | Sim                                                                        | Sim                                                          | Sim                        | Sim                                                      | Sim                              | não visto                                                                  |
| Matriz curricular            | Sim (link)                                                                 | Sim (link)                                                   | Sim (PDF)                  | Sim                                                      | não visto                        | cargas horárias                                                            |
| Projeto pedagógico           | Sim                                                                        | não visto                                                    | Sim                        | Sim                                                      | não visto                        | Sim                                                                        |
| Corpo docente                | não visto                                                                  | não visto                                                    | Sim, com Lattes            | não visto                                                | texto geral                      | não visto                                                                  |
| Coordenação ou contato       | Sim                                                                        | Sim, com telefone e horário                                  | Sim                        | Sim                                                      | Sim                              | não visto                                                                  |
| Infraestrutura               | não visto                                                                  | não visto                                                    | Sim                        | não visto                                                | não visto                        | não visto                                                                  |
| Notícias                     | não visto                                                                  | não visto                                                    | Sim                        | Sim                                                      | não visto                        | não visto                                                                  |

"Não visto" vale só para as páginas lidas: a informação pode existir em outro endereço. Também foram consultados os portais do IMD/UFRN, Computação/UFCG, IC/Unicamp, INF/UFRGS, UFABC e BCC/UFAPE, que são de institutos ou de outros cursos. As páginas tentadas da UFC, da UFG e da UFPE em Caruaru retornaram erro. Não foi localizada página de curso da Unesp nem de Ciência de Dados na Unicamp.

## O que se aprendeu

1. **Os dados básicos vêm primeiro.** Vagas, turno e duração aparecem em todas as seis páginas, às vezes no meio do texto. Aqui ficam logo abaixo da abertura.
2. **A matriz costuma ser um link ou um PDF**, ruim de ler no celular. Aqui ela é uma página, com ementa e pré-requisitos de cada disciplina.
3. **O perfil do egresso costuma ser copiado do PPC**, em listas longas. A lista da UFMG tem 14 competências. Aqui foi reescrito para quem está no ensino médio.
4. **Dúvidas de quem escolhe curso são pouco atendidas.** O ICMC tem perguntas frequentes, mas em página separada e sobre outros cursos. Aqui elas estão em Como ingressar.
5. **Pesos do Enem e vagas por modalidade não foram vistos em nenhuma das seis páginas.** São decisivos para o candidato, então entraram com a fonte oficial.
6. **Notícias só ajudam se forem mantidas.** O site do BCC/UFAPE mostra como mais recente uma notícia de 2022.

## Identidade visual

Fonte: [Memorial Descritivo da UFAPE](https://ufape.edu.br/logomarca), seção 5.

- Cinza azulado `#393C47`, vermelho borgonha `#972E3F`, amarelo ouro e branco. Fonte Trebuchet MS.
- O memorial traz dois valores para o ouro: `#B3672D` na tabela e `#DBA155` na anatomia do logotipo. O site usa `#DBA155`, que é a cor dos arquivos oficiais, só em preenchimentos e sobre fundo escuro.
- A Trebuchet MS não pode ser redistribuída. Aparelhos sem ela mostram a Fira Sans.
- Os sete semiarcos do brasão viraram o gráfico da página inicial, desenhado com os dados da matriz.
- Não foi criado logotipo para o curso. O Plano de Ação 3 atribui essa peça à comunicação da UFAPE.

## Template

Foram comparados dois templates Astro com licença MIT. O **AstroWind** foi escolhido por ser uma base simples de site institucional com SEO e Tailwind. O **ScrewFast** traz documentação, vários idiomas e telas de login, que não seriam usados. Do AstroWind foram mantidas a configuração central, a estrutura de layouts e SEO, a trilha de navegação e os ícones. As seções comerciais e o JavaScript foram retirados, e as páginas foram escritas para o curso.
