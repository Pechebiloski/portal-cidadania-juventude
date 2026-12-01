import { constitutionUrl } from '../citizenship/content.js';

export const journeyStops = [
  {
    id: 'assistir',
    rewardId: 'maria-hero',
    title: 'Introdução',
    icon: 'book',
    sticker: 'maria',
    read:
      'Conheça o propósito da trilha e diferencie as propostas elaboradas por estudantes das leis em vigor.',
    question: 'As propostas nº 18/2026 e nº 19/2026 são leis em vigor?',
    options: ['Sim', 'Não'],
    correct: 1,
    explanation:
      'São propostas elaboradas por estudantes. Não são leis em vigor.',
    source: 'Aviso das propostas estudantis',
    sourceHref: '#propor',
  },
  {
    id: 'conhecer',
    rewardId: 'milena-hero',
    title: 'Conhecer',
    icon: 'book',
    sticker: 'milena',
    read:
      'A Constituição apresenta direitos e também caminhos de participação na vida pública.',
    question: 'Qual afirmação descreve corretamente as regras constitucionais do voto?',
    options: [
      'O voto é obrigatório para todas as pessoas a partir dos 16 anos.',
      'Aos 16 e 17 anos é facultativo; para alfabetizados de 18 a 70 anos é obrigatório, com exceções constitucionais.',
      'O voto é facultativo para todas as pessoas.',
    ],
    correct: 1,
    explanation:
      'A Constituição torna o voto facultativo aos 16 e 17 anos, para pessoas analfabetas e para quem tem mais de 70 anos. Para pessoas alfabetizadas entre 18 e 70 anos, o voto é obrigatório.',
    source: 'Constituição Federal, art. 14',
    sourceHref: constitutionUrl,
  },
  {
    id: 'compreender',
    rewardId: 'geovana-hero',
    title: 'Compreender',
    icon: 'calendar',
    sticker: 'geovana',
    read:
      'A linha do tempo reúne marcos da história dos direitos no Brasil.',
    question: 'Em que data foi promulgada a Lei Áurea?',
    options: ['13 de maio de 1888', '15 de novembro de 1889', '7 de setembro de 1822'],
    correct: 0,
    explanation:
      'A Lei Áurea é a Lei nº 3.353, de 13 de maio de 1888.',
    source: 'Lei nº 3.353/1888',
    sourceHref: 'https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm',
  },
  {
    id: 'questionar',
    rewardId: 'maria-talk',
    title: 'Questionar',
    icon: 'help',
    sticker: 'geovana',
    read:
      'Ter direitos previstos em lei não garante que todas as pessoas consigam acessá-los da mesma forma.',
    question: 'Qual desafio é apresentado nesta etapa?',
    options: ['Acesso desigual a serviços', 'Falta de direitos para todas as pessoas', 'Fim da participação política'],
    correct: 0,
    explanation:
      'A etapa apresenta o acesso desigual a serviços como um dos desafios atuais.',
    source: 'Etapa “Os desafios ainda existem”',
    sourceHref: '#questionar',
  },
  {
    id: 'propor',
    rewardId: 'milena-talk',
    title: 'Propor',
    icon: 'scale',
    sticker: 'maria',
    read:
      'O projeto apresenta duas propostas estudantis: Juventude Viva e Herdeiros do Planeta.',
    question: 'O que as propostas apresentam?',
    options: ['Leis já aprovadas', 'Sugestões elaboradas por estudantes', 'Decisões do governo federal'],
    correct: 1,
    explanation:
      'São propostas estudantis, sem vigência legal.',
    source: 'Texto das propostas',
    sourceHref: '#propor',
  },
  {
    id: 'apoio',
    rewardId: 'geovana-talk',
    title: 'Apoio',
    icon: 'heart',
    sticker: 'maria',
    read:
      'A seção reúne serviços públicos e canais oficiais de apoio, estudo e proteção.',
    question: 'Qual é o telefone do CVV mostrado nesta trilha?',
    options: ['188', '100', '192'],
    correct: 0,
    explanation:
      'O CVV atende pelo número 188. O serviço é gratuito e sigiloso, 24 horas por dia.',
    source: 'Site oficial do CVV',
    sourceHref: 'https://www.cvv.org.br/',
  },
  {
    id: 'participar',
    rewardId: 'maria-wow',
    title: 'Participar',
    icon: 'users',
    sticker: 'maria',
    read:
      'A participação também pode acontecer em espaços da comunidade e do poder público.',
    question: 'Como a Câmara Municipal de Araucária é apresentada nesta trilha?',
    options: ['Como espaço de participação', 'Como serviço de emergência', 'Como órgão de saúde'],
    correct: 0,
    explanation:
      'A Câmara é mencionada apenas como espaço de participação.',
    source: 'Câmara Municipal de Araucária',
    sourceHref: 'https://www.araucaria.pr.leg.br/',
  },
  {
    id: 'fontes',
    rewardId: 'milena-wow',
    title: 'Fontes',
    icon: 'book',
    sticker: 'milena',
    read:
      'As referências reúnem legislação oficial, canais públicos e a obra citada na proposta ambiental.',
    question: 'Qual artigo da Constituição trata do meio ambiente?',
    options: ['Art. 14', 'Art. 225', 'Art. 6º'],
    correct: 1,
    explanation:
      'O Art. 225 trata do direito ao meio ambiente ecologicamente equilibrado.',
    source: 'Constituição Federal, art. 225',
    sourceHref: constitutionUrl,
  },
];

export const collectionStickers = [
  { id: 'maria-hero', person: 'maria', pose: 'hero', number: 1 },
  { id: 'milena-hero', person: 'milena', pose: 'hero', number: 1 },
  { id: 'geovana-hero', person: 'geovana', pose: 'hero', number: 1 },
  { id: 'maria-talk', person: 'maria', pose: 'talk', number: 2 },
  { id: 'milena-talk', person: 'milena', pose: 'talk', number: 2 },
  { id: 'geovana-talk', person: 'geovana', pose: 'talk', number: 2 },
  { id: 'maria-wow', person: 'maria', pose: 'wow', number: 3 },
  { id: 'milena-wow', person: 'milena', pose: 'wow', number: 3 },
  { id: 'geovana-wow', person: 'geovana', pose: 'wow', number: 3 },
];

export const collectionBonusQuestion = {
  id: 'album-meio-ambiente-futuro',
  title: 'Pergunta bônus do álbum',
  read:
    'O portal relaciona o direito ao meio ambiente equilibrado à qualidade de vida das gerações presentes e futuras.',
  question: 'Segundo o Art. 225 da Constituição, a que a proteção do meio ambiente equilibrado está ligada?',
  options: [
    'À qualidade de vida das gerações presentes e futuras.',
    'Somente à conservação de áreas distantes das cidades.',
    'A uma responsabilidade exclusiva das escolas.',
  ],
  correct: 0,
  explanation:
    'O Art. 225 reconhece o direito ao meio ambiente ecologicamente equilibrado como essencial à sadia qualidade de vida e atribui a todos o dever de defendê-lo e preservá-lo para as gerações presentes e futuras.',
  source: 'Constituição Federal, art. 225',
  sourceHref: constitutionUrl,
  rewardId: 'geovana-wow',
};
