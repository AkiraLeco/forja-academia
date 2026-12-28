// Conteúdo editável do site. Todos os dados abaixo são DEMONSTRATIVOS.
export const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;

// true: o formulário confere os campos, mas não envia nada. Para um cliente, troque por false e ligue o servidor.
export const DEMONSTRACAO = true;

export const academia = {
  nome: 'FORJA',
  telefone: '(11) 0000-0000',
  telefoneLink: 'tel:+551100000000',
  whatsapp: '', // somente dígitos, com DDI+DDD. Vazio: o WhatsApp abre com o texto e a pessoa escolhe o contato
  email: 'contato@forjaacademia.example',
  instagram: 'https://www.instagram.com/',
  instagramUser: '@forjaacademia',
  youtube: 'https://www.youtube.com/',
  endereco: 'Av. Paulista, 1000 – Bela Vista, São Paulo – SP, 01310-100',
  mapaUrl:
    'https://www.google.com/maps?q=Av.+Paulista,+1000,+S%C3%A3o+Paulo&output=embed',
  horarios: [
    { dia: 'Segunda a sexta', hora: '05h30 às 23h00' },
    { dia: 'Sábado', hora: '08h00 às 18h00' },
    { dia: 'Domingo e feriados', hora: '08h00 às 14h00' },
  ],
};

export const whatsappLink = (texto) =>
  `https://wa.me/${academia.whatsapp}?text=${encodeURIComponent(texto)}`;

export const navLinks = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre nós' },
  { id: 'estrutura', label: 'Estrutura' },
  { id: 'modalidades', label: 'Modalidades' },
  { id: 'planos', label: 'Planos' },
  { id: 'contato', label: 'Contato' },
];

export const heroImage = unsplash('1605296867304-46d5465a13f1', 1920);
export const sobreImage = unsplash('1558611848-73f7eb4001a1', 1000);

export const estatisticas = [
  { valor: 1000, prefixo: '+', rotulo: 'Alunos ativos' },
  { valor: 12, prefixo: '', rotulo: 'Anos de história' },
  { valor: 40, prefixo: '+', rotulo: 'Aulas por semana' },
  { valor: 15, prefixo: '', rotulo: 'Profissionais' },
];

export const estrutura = [
  {
    titulo: 'Musculação',
    img: '1581009146145-b5ef050c2e1e',
    texto: 'Mais de 80 máquinas de carga selecionada, com biomecânica de ponta e manutenção semanal.',
  },
  {
    titulo: 'Área de cardio',
    img: '1571902943202-507ec2618e8f',
    texto: 'Esteiras, bikes e elípticos com TV individual, em um ambiente climatizado e amplo.',
  },
  {
    titulo: 'Peso livre',
    img: '1576678927484-cc907957088c',
    texto: 'Halteres de 1 a 60 kg, barras olímpicas, racks e plataformas de levantamento.',
  },
  {
    titulo: 'Área funcional',
    img: '1599058917212-d750089bc07e',
    texto: 'Cordas navais, kettlebells, TRX e pista de aceleração para treinos dinâmicos.',
  },
  {
    titulo: 'Vestiários',
    img: '1593079831268-3381b0db4a77',
    texto: 'Vestiários amplos, armários com chave, chuveiros a gás e espaço de apoio completo.',
  },
  {
    titulo: 'Espaço de alongamento',
    img: '1518611012118-696072aa579a',
    texto: 'Colchonetes, rolos de liberação e área reservada para mobilidade e recuperação.',
  },
];

export const modalidades = [
  {
    titulo: 'Musculação',
    img: '1517963879433-6ad2b056d712',
    texto: 'Treinos periodizados para ganho de força, massa magra e definição, com orientação constante.',
  },
  {
    titulo: 'Funcional',
    img: '1594381898411-846e7d193883',
    texto: 'Movimentos naturais do corpo para mais mobilidade, equilíbrio e condicionamento no dia a dia.',
  },
  {
    titulo: 'HIIT',
    img: '1599058917212-d750089bc07e',
    texto: 'Intervalos de alta intensidade para queimar calorias em 30 minutos e acelerar o metabolismo.',
  },
  {
    titulo: 'Spinning',
    img: '1540497077202-7c8a3999166f',
    texto: 'Aulas embaladas por playlists e simulação de percursos para resistência cardiovascular.',
  },
  {
    titulo: 'Treinamento personalizado',
    img: '1567013127542-490d757e51fc',
    texto: 'Planejamento individual, correção de execução e acompanhamento próximo do seu personal.',
  },
  {
    titulo: 'Aulas coletivas',
    img: '1571019613454-1cb2f99b2d8b',
    texto: 'Grade variada com aulas de alongamento, ritmos, core e mobilidade para todos os níveis.',
  },
];

export const planos = [
  {
    nome: 'START',
    preco: 99,
    destaque: false,
    descricao: 'Para quem está começando a jornada.',
    beneficios: ['Acesso à musculação', 'Equipamentos completos', 'Acompanhamento inicial'],
  },
  {
    nome: 'PREMIUM',
    preco: 149,
    destaque: true,
    descricao: 'O equilíbrio ideal entre estrutura e resultado.',
    beneficios: [
      'Todos os benefícios do START',
      'Aulas coletivas',
      'Avaliação física',
    ],
  },
  {
    nome: 'BLACK',
    preco: 229,
    destaque: false,
    descricao: 'A experiência completa, sem limites.',
    beneficios: [
      'Todos os benefícios do PREMIUM',
      'Treinamento personalizado',
      'Benefícios exclusivos',
    ],
  },
];

export const equipe = [
  {
    nome: 'Rafael Monteiro',
    cargo: 'Head Coach • Musculação',
    img: '1567013127542-490d757e51fc',
    texto: 'Especialista em hipertrofia e força. Ajuda alunos a evoluir com técnica e consistência.',
  },
  {
    nome: 'Camila Duarte',
    cargo: 'Treinadora • Funcional e HIIT',
    img: '1550345332-09e3ac987658',
    texto: 'Foco em condicionamento e emagrecimento com treinos dinâmicos e motivadores.',
  },
  {
    nome: 'Bruno Carvalho',
    cargo: 'Personal Trainer',
    img: '1581009146145-b5ef050c2e1e',
    texto: 'Planejamento individualizado para quem busca performance, estética ou reabilitação.',
  },
  {
    nome: 'Juliana Prado',
    cargo: 'Instrutora • Aulas coletivas',
    img: '1594381898411-846e7d193883',
    texto: 'Conduz aulas de mobilidade, core e alongamento com atenção a cada aluno.',
  },
];

export const depoimentos = [
  {
    nome: 'Aluno demonstrativo A',
    plano: 'Plano PREMIUM',
    nota: 5,
    texto: 'Cheguei sem saber nem por onde começar. A equipe montou um treino pra minha rotina e hoje não imagino meus dias sem treinar.',
  },
  {
    nome: 'Aluna demonstrativa B',
    plano: 'Plano BLACK',
    nota: 5,
    texto: 'O acompanhamento do personal faz toda a diferença. Ambiente limpo, equipamentos novos e uma energia que motiva.',
  },
  {
    nome: 'Aluno demonstrativo C',
    plano: 'Plano START',
    nota: 4,
    texto: 'Ótima estrutura e horário amplo. Consigo treinar antes do trabalho sem fila nos aparelhos.',
  },
  {
    nome: 'Aluna demonstrativa D',
    plano: 'Plano PREMIUM',
    nota: 5,
    texto: 'As aulas de HIIT são desafiadoras e o professor corrige cada detalhe. Em três meses senti outra disposição.',
  },
  {
    nome: 'Aluno demonstrativo E',
    plano: 'Plano PREMIUM',
    nota: 5,
    texto: 'A avaliação física me mostrou onde eu estava e onde queria chegar. Ver a evolução em números é motivador.',
  },
];

export const galeria = [
  { id: '1534438327276-14e5300c3a48', alt: 'Rack de halteres da área de peso livre', span: 'wide' },
  { id: '1517836357463-d25dfeac3438', alt: 'Aluno em agachamento com barra' },
  { id: '1550345332-09e3ac987658', alt: 'Aluna treinando em ambiente escuro', span: 'tall' },
  { id: '1540497077202-7c8a3999166f', alt: 'Sala de spinning com bikes alinhadas' },
  { id: '1549060279-7e168fcee0c2', alt: 'Close de mãos segurando uma barra' },
  { id: '1571902943202-507ec2618e8f', alt: 'Ambiente interno com esteiras e janelas amplas', span: 'wide' },
  { id: '1574680096145-d05b474e2155', alt: 'Aluna em treino de costas com barra' },
  { id: '1583454110551-21f2fa2afe61', alt: 'Treino de bíceps com halter' },
];

export const objetivos = [
  'Emagrecimento',
  'Hipertrofia',
  'Condicionamento físico',
  'Saúde e qualidade de vida',
  'Reabilitação',
  'Outro',
];
