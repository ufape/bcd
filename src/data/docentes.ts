/** Docentes que iniciam o curso, por decisão da coordenação. Área e Lattes: página pública do curso de Ciência da Computação. */
export interface Docente {
  nome: string;
  area?: string;
  lattes?: string;
  comissao?: boolean;
}

export const docentes: Docente[] = [
  { nome: 'Luis Filipe Alves Pereira', area: 'Inteligência Computacional', lattes: '7320714889983490', comissao: true },
  { nome: 'Maria Aparecida Amorim Sibaldo de Carvalho', area: 'Teoria da Computação', lattes: '6462709058060681' },
  {
    nome: 'Sérgio Francisco Tavares de Oliveira Mendonça',
    area: 'Computação',
    lattes: '6313698968060384',
    comissao: true,
  },
  {
    nome: 'Tiago Buarque Assunção de Carvalho',
    area: 'Inteligência Computacional',
    lattes: '7150833804013500',
    comissao: true,
  },
];
