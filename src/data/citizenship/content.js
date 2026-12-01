export const LEGAL_NOTICE = 'Proposta elaborada por estudantes. Não é lei em vigor.';

export const constitutionUrl =
  'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';

export const rights = [
  {
    id: 'educacao',
    label: 'Educação',
    article: 'Art. 6º e 205',
    title: 'Educação e desenvolvimento humano',
    text: 'A educação é direito de todos e dever do Estado e da família, voltada ao pleno desenvolvimento da pessoa e ao exercício da cidadania.',
    everyday:
      'garante acesso à escola pública gratuita e condições para aprender e construir o futuro.',
  },
  {
    id: 'saude',
    label: 'Saúde',
    article: 'Art. 6º e 196',
    title: 'Saúde para todos',
    text: 'A saúde é direito de todos e dever do Estado, garantida por políticas sociais e econômicas.',
    everyday:
      'inclui atendimento público, prevenção e cuidado com a saúde física e emocional.',
  },
  {
    id: 'juventude',
    label: 'Juventude',
    article: 'Art. 227',
    title: 'Prioridade à juventude',
    text: 'Crianças, adolescentes e jovens têm direito à proteção integral, à saúde, à educação, ao lazer e à dignidade.',
    everyday:
      'exige proteção contra negligência, violência e discriminação.',
  },
  {
    id: 'ambiente',
    label: 'Meio ambiente',
    article: 'Art. 225',
    title: 'Meio ambiente equilibrado',
    text: 'Todos têm direito a um meio ambiente equilibrado, essencial à qualidade de vida das gerações presentes e futuras.',
    everyday:
      'liga o cuidado com água, ar, áreas verdes e clima às gerações futuras.',
  },
  {
    id: 'voto',
    label: 'Voto e igualdade',
    article: 'Art. 5º e 14',
    title: 'Igualdade e participação',
    text: 'Todos são iguais perante a lei. O voto é facultativo aos 16 e 17 anos; obrigatório para pessoas alfabetizadas a partir dos 18, observadas as exceções constitucionais. Para pessoas analfabetas e maiores de 70 anos, o voto é facultativo.',
    everyday:
      'participar também inclui acompanhar representantes e cobrar o poder público.',
  },
];

export const history = [
  {
    id: 'antes-1888',
    date: 'Antes de 1888',
    title: 'Cidadania restrita',
    detail:
      'Homens ricos e proprietários concentravam direitos políticos. Mulheres e pessoas escravizadas tinham participação limitada ou eram excluídas.',
  },
  {
    id: '1888',
    date: '13 de maio de 1888',
    title: 'Fim da escravidão',
    detail:
      'A Lei Áurea, promulgada em 13 de maio de 1888, encerrou o regime escravocrata formal no Brasil. A liberdade não veio acompanhada de políticas suficientes de inclusão, educação e trabalho digno.',
    source: 'Lei nº 3.353, de 13 de maio de 1888 — Planalto',
    sourceHref: 'https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm',
  },
  {
    id: '1932',
    date: '1932',
    title: 'Voto feminino',
    detail:
      'O Código Eleitoral de 1932 reconheceu o direito das mulheres de votar, após anos de organização e mobilização. A primeira eleição nacional com participação feminina ocorreu em 1933.',
    source: 'Tribunal Superior Eleitoral — Justiça Eleitoral e voto feminino',
    sourceHref: 'https://www.tse.jus.br/comunicacao/noticias/2024/Fevereiro/justica-eleitoral-completa-92-anos-primeiro-codigo-eleitoral-garantiu-o-direito-ao-voto-as-mulheres',
    image: 'primeirovotofeminino.jpg',
    imageAlt: 'Mulheres reunidas ao redor de uma urna eleitoral em uma fotografia histórica em preto e branco.',
    imageCaption: 'Mulheres durante uma votação. A data e a autoria desta fotografia não constam no arquivo fornecido.',
  },
  {
    id: '1943',
    date: '1943',
    title: 'Direitos trabalhistas · CLT',
    detail:
      'A Consolidação das Leis do Trabalho reuniu regras de proteção a quem trabalha, como carteira assinada, jornada, férias e descanso.',
    source: 'Arquivo Nacional — Estado Novo (1937–1945)',
    sourceHref: 'https://exposicoesvirtuais.an.gov.br/index.php/galerias/10-exposicoes/138-estado-novo-1937-1945.html',
    image: 'getulio-vargas-clt.jpg',
    imageAlt: 'Getúlio Vargas inclinado sobre uma mesa e assinando um documento, em registro em preto e branco.',
    imageCaption: 'Registro associado à CLT no acervo fornecido. A autoria e a legenda original não constam no arquivo.',
  },
  {
    id: '1988',
    date: '1988',
    title: 'Constituição Cidadã',
    detail:
      'A Constituição consolidou direitos sociais, assegurou formas de participação popular e estabeleceu regras para o exercício do voto, incluindo casos em que ele é facultativo.',
    source: 'Câmara dos Deputados — História e Arquivo',
    sourceHref: 'https://www.camara.leg.br/historia-e-arquivo/',
    image: 'assinatura-constituiição1988.jpg',
    imageAlt: 'Sessão formal no plenário, com pessoas reunidas em torno de uma mesa e a bandeira brasileira ao fundo.',
    imageCaption: 'Registro de 1988 fornecido ao projeto. O crédito fotográfico original não consta no arquivo.',
  },
];

export const challenges = [
  ['Desigualdade social e econômica', 'Diferenças profundas de renda e condições de vida.'],
  ['Racismo e discriminação', 'Preconceitos limitam espaços e oportunidades.'],
  ['Violência e falta de segurança', 'Afetam a tranquilidade das comunidades.'],
  ['Baixa participação política', 'Pode reduzir a presença da população nas decisões.'],
  ['Acesso desigual a serviços', 'Direitos garantidos no papel nem sempre chegam a todos.'],
];

export const supportTabs = [
  {
    id: 'saude',
    label: 'Saúde mental',
    cards: [
      {
        title: 'CVV',
        number: '188',
        text: 'Apoio emocional e prevenção do suicídio, gratuito e sigiloso, disponível 24 horas por dia. Não substitui acompanhamento psicológico ou atendimento clínico.',
        link: 'https://www.cvv.org.br/',
        linkText: 'Site oficial do CVV',
        featured: true,
      },
      {
        title: 'CAPS e UBS',
        text: 'Os CAPS fazem parte da rede pública de saúde mental. A UBS pode orientar sobre atendimento e encaminhamento na sua região.',
        link: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental/saude-mental/',
        linkText: 'Site oficial do Ministério da Saúde',
      },
      {
        title: 'SAMU 192',
        number: '192',
        text: 'Atendimento móvel de urgência em situações com risco à vida. Para emergências médicas, ligue para o 192.',
        link: 'https://www.gov.br/saude/pt-br/composicao/saes/samu-192',
        linkText: 'Site oficial do SAMU',
      },
    ],
  },
  {
    id: 'estudar',
    label: 'Estudar',
    cards: [
      {
        title: 'Pé-de-Meia',
        text: 'Programa de incentivo financeiro-educacional para apoiar permanência e conclusão no ensino médio público.',
        link: 'https://www.gov.br/mec/pt-br/pe-de-meia',
        linkText: 'Site oficial do MEC',
      },
      {
        title: 'ENEM',
        text: 'O Enem contribui para o acesso ao ensino superior e, desde 2026, também integra a avaliação da educação básica e pode certificar a conclusão do ensino médio, conforme os critérios vigentes.',
        link: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/enem-integra-avaliacao-da-educacao-basica-entenda-as-novidades/',
        linkText: 'Informações oficiais do Inep',
      },
      {
        title: 'SISU',
        text: 'Sistema para ingresso em instituições públicas de educação superior participantes, com base em regras e processos vigentes.',
        link: 'https://www.gov.br/mec/pt-br/sisu',
        linkText: 'Site oficial do Sisu',
      },
      {
        title: 'PROUNI',
        text: 'Programa de bolsas em instituições privadas de educação superior, conforme renda e requisitos vigentes.',
        link: 'https://www.gov.br/mec/pt-br/prouni',
        linkText: 'Site oficial do Prouni',
      },
      {
        title: 'FIES',
        text: 'Financiamento estudantil para cursos superiores não gratuitos em instituições participantes e bem avaliadas.',
        link: 'https://www.gov.br/mec/pt-br/fies',
        linkText: 'Site oficial do Fies',
      },
      {
        title: 'SENAI / Sistema FIEP',
        text: 'O Programa de Gratuidade oferece cursos técnicos do SENAI para estudantes que atendam aos requisitos vigentes.',
        link: 'https://www.sistemafiep.org.br/gratuidade/cursostecnicos/',
        linkText: 'Cursos técnicos gratuitos',
      },
    ],
  },
  {
    id: 'protecao',
    label: 'Proteção e direitos',
    cards: [
      {
        title: 'Disque 100',
        number: '100',
        text: 'Ouvidoria Nacional de Direitos Humanos para denúncias de violações de direitos humanos.',
        link: 'https://www.disque100.gov.br',
        linkText: 'Site oficial da ONDH',
      },
      {
        title: 'Conselho Tutelar',
        text: 'O ECA descreve os direitos de crianças e adolescentes. Para contatar o Conselho Tutelar em Araucária, consulte os telefones úteis da Prefeitura.',
        link: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm',
        linkText: 'Ler o ECA no Planalto',
        secondaryLink: 'https://araucaria.atende.net/cidadao/pagina/prefeitura-fones-uteis',
        secondaryLinkText: 'Contatos da Prefeitura de Araucária',
      },
      {
        title: 'CRAS',
        text: 'Para orientação, consulte os canais gerais da Prefeitura de Araucária. Este contato é institucional e não informa o endereço de uma unidade CRAS.',
        link: 'https://araucaria.atende.net/cidadao/pagina/prefeitura-fones-uteis',
        linkText: 'Prefeitura de Araucária — contato institucional',
      },
    ],
  },
];

export const references = [
  {
    category: 'Direitos e legislação brasileira',
    title: 'Constituição da República Federativa do Brasil de 1988',
    href: constitutionUrl,
  },
  {
    category: 'Marcos históricos',
    title: 'Lei Áurea - Lei nº 3.353/1888',
    href: 'https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm',
  },
  {
    category: 'Marcos históricos',
    title: 'Código Eleitoral de 1932 - Decreto nº 21.076',
    href: 'https://www.planalto.gov.br/ccivil_03/decreto/1930-1949/d21076.htm',
  },
  {
    category: 'Marcos históricos',
    title: 'Consolidação das Leis do Trabalho — Decreto-Lei nº 5.452/1943 (texto compilado)',
    href: 'https://planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm',
  },
  {
    category: 'Direitos e legislação brasileira',
    title: 'Estatuto da Criança e do Adolescente',
    href: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm',
  },
  {
    category: 'Direitos e legislação brasileira',
    title: 'Estatuto da Juventude',
    href: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12852.htm',
  },
  {
    category: 'Saúde e educação pública',
    title: 'Lei nº 14.819/2024 — Política Nacional de Atenção Psicossocial nas Comunidades Escolares',
    href: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14819.htm',
  },
  {
    category: 'Saúde e educação pública',
    title: 'Lei nº 13.935/2019 — serviços de psicologia e serviço social nas redes públicas de educação básica',
    href: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13935.htm',
  },
  {
    category: 'Educação ambiental',
    title: 'Lei nº 9.795/1999 — Política Nacional de Educação Ambiental',
    href: 'https://www.planalto.gov.br/ccivil_03/leis/l9795.htm',
  },
  {
    category: 'Educação ambiental',
    title: 'Lei Estadual do Paraná nº 17.505/2013 — Política Estadual de Educação Ambiental',
    href: 'https://www.legislacao.pr.gov.br/legislacao/listarAtosAno.do?action=exibir&anoSelecionado=2013&anoSpan=2022&codAto=85172&indice=9&isPaginado=true&mesSelecionado=0&totalRegistros=453',
  },
  {
    category: 'Educação ambiental',
    title: 'Lei Municipal de Araucária nº 3.662/2021 — Política Municipal de Educação Ambiental',
    href: 'https://sapl.araucaria.pr.leg.br/norma/1067',
  },
  {
    category: 'Serviços e iniciativas',
    title: 'CVV - atendimento 188, apoio gratuito e atendimento 24 horas.',
    href: 'https://www.cvv.org.br/',
  },
  {
    category: 'Serviços e iniciativas',
    title: 'MEC - página oficial do Pé-de-Meia.',
    href: 'https://www.gov.br/mec/pt-br/pe-de-meia',
  },
  {
    category: 'Serviços e iniciativas',
    title: 'Sistema FIEP - Programa de Gratuidade do SENAI.',
    href: 'https://www.sistemafiep.org.br/gratuidade/cursostecnicos/',
  },
  {
    category: 'Serviços e iniciativas',
    title: 'Câmara Municipal de Araucária - site oficial.',
    href: 'https://www.araucaria.pr.leg.br/',
  },
];
