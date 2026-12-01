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

export const proposalData = {
  juventude: {
    id: 'juventude',
    route: 'juventude-viva',
    number: '18/2026',
    title: 'Programa Juventude Viva',
    subtitle: 'Saúde Mental e Bem-Estar',
    summary:
      'O programa pretende prevenir problemas de saúde mental entre jovens, identificar sofrimento emocional, combater preconceitos e facilitar o acesso ao atendimento psicológico e psicossocial gratuito.',
    ementa:
      'Propõe a criação do Programa "Juventude Viva", destinado à promoção da saúde mental e do bem-estar dos jovens, por meio de ações de prevenção, acolhimento, atendimento psicológico e acompanhamento psicossocial.',
    articles: [
      {
        heading:
          'Art. 1º Fica proposta a criação do Programa "Juventude Viva", com a finalidade de promover a saúde mental e o bem-estar dos jovens, prevenindo situações de sofrimento psicológico e garantindo acolhimento e orientação.',
      },
      {
        heading: 'Art. 2º São objetivos do programa:',
        items: [
          'I - prevenir problemas relacionados à saúde mental entre os jovens;',
          'II - identificar precocemente situações de sofrimento emocional;',
          'III - combater o preconceito e a discriminação relacionados aos transtornos mentais;',
          'IV - facilitar o acesso dos jovens aos serviços de atendimento psicológico;',
          'V - incentivar hábitos saudáveis e atividades que contribuam para o bem-estar.',
        ],
      },
      {
        heading: 'Art. 3º O Programa "Juventude Viva" deverá desenvolver as seguintes ações:',
        items: [
          'I - promover avaliações e ações periódicas de identificação de necessidades de saúde mental nas escolas públicas e unidades de saúde, respeitando a privacidade dos jovens;',
          'II - capacitar professores, profissionais da saúde e assistentes sociais para reconhecer sinais de sofrimento emocional e orientar os encaminhamentos necessários;',
          'III - ampliar o acesso ao atendimento psicológico e psicossocial gratuito na rede pública de saúde;',
          'IV - estabelecer parcerias entre escolas, unidades de saúde e assistência social para facilitar o acompanhamento dos jovens;',
          'V - realizar campanhas educativas sobre saúde mental, autocuidado, prevenção ao suicídio e combate ao preconceito;',
          'VI - incentivar atividades culturais, esportivas e de lazer;',
          'VII - oferecer orientação e apoio às famílias dos jovens atendidos.',
        ],
      },
      {
        heading:
          'Art. 4º As escolas e unidades de saúde poderão realizar ações de acolhimento e orientação, garantindo que os jovens sejam encaminhados aos profissionais especializados sempre que necessário.',
      },
      {
        heading:
          'Art. 5º O atendimento deverá respeitar a dignidade, a privacidade e o sigilo das informações pessoais dos jovens, conforme a legislação vigente.',
      },
      {
        heading:
          'Art. 6º Poderão ser estabelecidas parcerias com instituições de ensino, organizações sociais e serviços de saúde para a execução das atividades previstas nesta proposta.',
      },
      {
        heading:
          'Art. 7º A execução do programa poderá ser acompanhada por relatórios anuais, contendo informações como:',
        items: [
          'I - quantidade de jovens atendidos;',
          'II - tempo de espera para atendimento especializado;',
          'III - número de encaminhamentos realizados;',
          'IV - quantidade de profissionais capacitados;',
          'V - avaliação da satisfação dos jovens e de suas famílias.',
        ],
      },
      {
        heading:
          'Art. 8º Os recursos necessários para a execução do programa deverão ser previstos pelo Poder Público Municipal, respeitando a disponibilidade orçamentária.',
      },
      {
        heading:
          'Art. 9º Esta proposta sugere que o programa entre em funcionamento após sua eventual aprovação e regulamentação pelo Poder Público Municipal.',
      },
    ],
    justification: [
      'A saúde mental dos jovens é um assunto que merece atenção, pois muitos enfrentam problemas como ansiedade, depressão, dificuldades emocionais, pressão escolar, conflitos familiares e outras situações que podem prejudicar sua qualidade de vida.',
      'Muitas vezes, esses jovens não recebem o apoio necessário por falta de informação, atendimento especializado ou acolhimento.',
      'Por isso, esta proposta apresenta a criação do Programa "Juventude Viva", que busca aproximar as escolas, os serviços de saúde e a assistência social, garantindo orientação, prevenção e acompanhamento psicológico.',
      'A proposta também pretende combater o preconceito relacionado à saúde mental e incentivar atividades culturais, esportivas e de lazer, contribuindo para uma juventude mais saudável e acolhida.',
      'Dessa forma, o projeto busca garantir que os jovens tenham acesso ao cuidado, à informação e ao apoio necessário para viver com mais saúde, segurança e bem-estar.',
    ],
  },
  herdeiros: {
    id: 'herdeiros',
    route: 'herdeiros-do-planeta',
    number: '19/2026',
    title: 'Programa Herdeiros do Planeta',
    subtitle: 'Direito Ambiental e Intergeracional',
    summary:
      'O programa pretende garantir o direito de crianças e adolescentes a um meio ambiente equilibrado por meio de educação ambiental, preservação de espaços verdes e responsabilidade intergeracional.',
    ementa:
      'Propõe a criação do Programa "Herdeiros do Planeta", destinado à garantia do direito de crianças e adolescentes a um meio ambiente ecologicamente equilibrado, por meio de ações de educação ambiental, preservação de espaços verdes e responsabilidade intergeracional.',
    articles: [
      {
        heading:
          'Art. 1º Fica proposta a criação do Programa "Herdeiros do Planeta", com a finalidade de promover a conscientização ambiental e garantir o direito das crianças e adolescentes a um meio ambiente saudável, aplicando o princípio da responsabilidade em relação às gerações presentes e futuras.',
      },
      {
        heading: 'Art. 2º São objetivos do programa:',
        items: [
          'I - garantir a proteção integral da criança e do adolescente no que se refere ao direito a um meio ambiente ecologicamente equilibrado;',
          'II - estimular a consciência sobre a responsabilidade das ações do presente em relação ao futuro do planeta;',
          'III - combater os impactos da degradação ambiental na saúde física e mental de crianças e adolescentes;',
          'IV - facilitar o acesso de crianças e adolescentes a espaços verdes, áreas de lazer e natureza;',
          'V - incentivar hábitos sustentáveis e o consumo consciente no ambiente escolar e familiar.',
        ],
      },
      {
        heading: 'Art. 3º O Programa "Herdeiros do Planeta" deverá desenvolver as seguintes ações:',
        items: [
          'I - promover avaliações periódicas sobre a qualidade ambiental nas escolas públicas (como qualidade do ar, água e arborização), respeitando a realidade local;',
          'II - capacitar professores e profissionais da educação para atuarem como multiplicadores da educação ambiental e da justiça intergeracional;',
          'III - ampliar a criação e manutenção de hortas comunitárias, pomares e espaços verdes dentro das escolas públicas;',
          'IV - estabelecer parcerias entre escolas, secretarias de meio ambiente e organizações sociais para projetos de recuperação de áreas degradadas;',
          'V - realizar campanhas educativas sobre mudanças climáticas, descarte correto de resíduos, proteção da fauna e flora e combate ao desmatamento;',
          'VI - incentivar atividades ao ar livre, trilhas ecológicas e projetos de ciência cidadã;',
          'VII - oferecer orientação e apoio às famílias sobre práticas sustentáveis no dia a dia.',
        ],
      },
      {
        heading:
          'Art. 4º As escolas e unidades públicas poderão realizar ações de conscientização e conexão com a natureza, garantindo que os alunos se sintam parte ativa da proteção do meio ambiente.',
      },
      {
        heading:
          'Art. 5º O atendimento e as ações do programa deverão respeitar a dignidade, a proteção integral da criança e do adolescente e o princípio da responsabilidade intergeracional (garantindo que as necessidades do presente não comprometam a sobrevivência das gerações futuras).',
      },
      {
        heading:
          'Art. 6º Poderão ser estabelecidas parcerias com instituições de ensino, organizações não governamentais (ONGs) ambientais, empresas locais e conselhos de meio ambiente para a execução das atividades previstas nesta proposta.',
      },
      {
        heading:
          'Art. 7º A execução do programa poderá ser acompanhada por relatórios anuais, contendo informações como:',
        items: [
          'I - quantidade de crianças e adolescentes atendidos pelas ações;',
          'II - quantidade de áreas verdes criadas ou recuperadas nas escolas;',
          'III - número de professores capacitados em educação ambiental;',
          'IV - número de projetos de sustentabilidade implementados;',
          'V - avaliação da satisfação dos alunos e do engajamento das famílias.',
        ],
      },
      {
        heading:
          'Art. 8º Os recursos necessários para a execução do programa deverão ser previstos pelo Poder Público Municipal, respeitando a disponibilidade orçamentária.',
      },
      {
        heading:
          'Art. 9º Esta proposta sugere que o programa entre em funcionamento após sua eventual aprovação e regulamentação pelo Poder Público Municipal.',
      },
    ],
    justification: [
      'O direito ao meio ambiente ecologicamente equilibrado é garantido pela Constituição Federal (art. 225), especialmente para as presentes e futuras gerações. No entanto, crianças e adolescentes são o grupo mais vulnerável aos impactos das mudanças climáticas, da poluição e da perda de biodiversidade.',
      'Muitas vezes, as decisões ambientais tomadas hoje não levam em conta o futuro desses jovens, que herdarão um planeta com recursos comprometidos. O filósofo Hans Jonas, ao criar o "Princípio da Responsabilidade", afirmou que nossas escolhas presentes devem garantir a integridade da vida humana no futuro.',
      'Por isso, esta proposta apresenta a criação do Programa "Herdeiros do Planeta", que busca aproximar as escolas, os serviços ambientais e a comunidade, garantindo educação ecológica, acesso à natureza e proteção contra a degradação ambiental.',
      'A proposta também pretende combater a "ansiedade climática" e incentivar o protagonismo infantojuvenil, contribuindo para uma juventude mais consciente e engajada.',
      'Dessa forma, o projeto busca garantir que os jovens tenham acesso ao cuidado com o meio ambiente, à informação e ao apoio necessário para viver com mais saúde, segurança e, acima de tudo, garantindo que o amanhã não seja sacrificado pelas escolhas de hoje.',
    ],
  },
};

export const mapData = {
  rede: [
    {
      id: 'escola',
      title: 'Escola',
      icon: 'school',
      article: 'Art. 3º, I',
      text: 'Promover avaliações e ações periódicas de identificação de necessidades de saúde mental nas escolas públicas e unidades de saúde, respeitando a privacidade dos jovens.',
    },
    {
      id: 'saude',
      title: 'Saúde',
      icon: 'heart',
      article: 'Art. 3º, III',
      text: 'Ampliar o acesso ao atendimento psicológico e psicossocial gratuito na rede pública de saúde.',
    },
    {
      id: 'assistencia',
      title: 'Assistência',
      icon: 'hands',
      article: 'Art. 3º, IV',
      text: 'Estabelecer parcerias entre escolas, unidades de saúde e assistência social para facilitar o acompanhamento dos jovens.',
    },
    {
      id: 'familia',
      title: 'Família',
      icon: 'users',
      article: 'Art. 3º, VII',
      text: 'Oferecer orientação e apoio às famílias dos jovens atendidos.',
    },
  ],
  escola: [
    {
      id: 'horta',
      title: 'Horta',
      icon: 'sprout',
      article: 'Art. 3º, III',
      text: 'Ampliar a criação e manutenção de hortas comunitárias, pomares e espaços verdes dentro das escolas públicas.',
    },
    {
      id: 'pomar',
      title: 'Pomar',
      icon: 'tree',
      article: 'Art. 3º, III',
      text: 'Ampliar a criação e manutenção de hortas comunitárias, pomares e espaços verdes dentro das escolas públicas.',
    },
    {
      id: 'arvores',
      title: 'Árvores',
      icon: 'leaf',
      article: 'Art. 3º, I',
      text: 'Promover avaliações periódicas sobre a qualidade ambiental nas escolas públicas, incluindo qualidade do ar, água e arborização, respeitando a realidade local.',
    },
    {
      id: 'sala',
      title: 'Sala',
      icon: 'book',
      article: 'Art. 3º, II',
      text: 'Capacitar professores e profissionais da educação para atuarem como multiplicadores da educação ambiental e da justiça intergeracional.',
    },
    {
      id: 'comunidade',
      title: 'Trilha e comunidade',
      icon: 'users',
      article: 'Art. 3º, IV e VII',
      text: 'Estabelecer parcerias para recuperação de áreas degradadas e oferecer orientação às famílias sobre práticas sustentáveis.',
    },
  ],
};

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
