/** Docentes citados no PPC (seção 3.1). Área e Lattes: página pública do curso de Ciência da Computação. */
export interface Docente {
  nome: string;
  area?: string;
  lattes?: string;
  comissao?: boolean;
}

export const docentes: Docente[] = [
  { nome: 'Álvaro Alvares Sobrinho', area: 'Algoritmos e Otimização', lattes: '5640399839698012' },
  { nome: 'Dimas Cassimiro do Nascimento Filho', area: 'Banco de Dados', lattes: '3151296501932443' },
  { nome: 'Luciano Souza', comissao: true },
  { nome: 'Luis Filipe Alves Pereira', area: 'Inteligência Computacional', lattes: '7320714889983490', comissao: true },
  { nome: 'Maria Aparecida Amorim Sibaldo de Carvalho', area: 'Teoria da Computação', lattes: '6462709058060681' },
  { nome: 'Priscilla Kelly Machado Vieira', area: 'Banco de Dados', lattes: '6410600495701632' },
  { nome: 'Renê Pereira de Gusmão', area: 'Inteligência Computacional', lattes: '5859661975093751' },
  { nome: 'Romero Luiz Mendonça Sales Filho', area: 'Estatística', lattes: '4252707165390630' },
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
