/**
 * SiSU 2027. Atualize este arquivo a cada edição.
 * Datas: MEC, notícia de 18/12/2026. Pesos, notas mínimas e vagas: Termo de Adesão da UFAPE ao SiSU 2027.
 */
export const sisu = {
  edicao: 2027,
  datas: [
    { quando: '18 de janeiro', inicio: '2027-01-18', oque: 'Resultado do Enem 2026' },
    { quando: '19 a 23 de janeiro', inicio: '2027-01-19', oque: 'Inscrições no SiSU', destaque: true },
    { quando: '29 de janeiro', inicio: '2027-01-29', oque: 'Resultado da chamada regular' },
    {
      quando: '29 de janeiro a 2 de fevereiro',
      inicio: '2027-01-29',
      oque: 'Manifestação de interesse na lista de espera',
    },
  ],
  /** Depois desta data a página inicial deixa de anunciar o calendário. */
  encerraEm: '2027-02-02',
  notaMinimaMedia: 200,
  pesos: [
    { prova: 'Matemática e suas Tecnologias', peso: 4, minima: 200 },
    { prova: 'Linguagens, Códigos e suas Tecnologias', peso: 3, minima: 0 },
    { prova: 'Redação', peso: 2, minima: 100 },
    { prova: 'Ciências da Natureza e suas Tecnologias', peso: 1.5, minima: 0 },
    { prova: 'Ciências Humanas e suas Tecnologias', peso: 1.5, minima: 0 },
  ],
  ampla: 22,
  /** Vagas reservadas (Lei n.º 12.711/2012) para quem fez todo o ensino médio em escola pública. */
  reservadas: [
    { grupo: 'Pretos, pardos ou indígenas', ateUmSalario: 8, qualquerRenda: 8 },
    { grupo: 'Quilombolas', ateUmSalario: 1, qualquerRenda: 0 },
    { grupo: 'Pessoas com deficiência', ateUmSalario: 2, qualquerRenda: 1 },
    { grupo: 'Demais estudantes de escola pública', ateUmSalario: 1, qualquerRenda: 2 },
  ],
};
