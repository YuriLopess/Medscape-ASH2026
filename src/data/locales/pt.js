// Textos em português (idioma padrão). Os outros idiomas seguem exatamente a mesma estrutura.
// Títulos e descrições dos conteúdos são provisórios até a lista final.
import { EVENT_NAME } from '../edition.js';

const join = (names) =>
  names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`;

// "da Empresa X" (uma empresa) ou "das empresas X, Y e Z" (várias)
const supportedBy = (names) => (names.length === 1 ? `da ${names[0]}` : `das empresas ${join(names)}`);

// Nome da área no meio da frase: inicial minúscula ("de tumores mamários", não "de Tumores mamários")
const lowerFirst = (s) => s.charAt(0).toLocaleLowerCase() + s.slice(1);

export default {
  code: 'pt',
  htmlLang: 'pt-BR',
  short: 'PT',
  name: 'Português',

  // Datas e cidade de cada edição (edição no ar: ../edition.js). Edição sem entrada aqui: o banner sai sem data e cidade.
  editions: {
    2026: { dates: '12 a 15 de dezembro de 2026', city: 'New Orleans, Louisiana' },
  },

  // Textos do banner: provisórios, aguardando aprovação
  event: {
    tagline: 'Onco-hematologia • Análise de especialistas', // linha de rodapé do banner, ao lado da cidade (provisório)
    title: ['O que os novos dados em onco-hematologia', 'podem representar para a prática clínica?'],
    lead: `Especialistas brasileiros analisam estudos selecionados do ${EVENT_NAME} em leucemia linfocítica crônica, linfoma folicular e linfoma difuso de grandes células B.`,
    heroAlt: '',
  },

  // Empresa que solicita a cobertura (logo em content.js → partnerLogo)
  partner: 'AstraZeneca',

  nav: { home: 'Home', destaques: 'Destaques da cobertura', pos: 'Pós-ASH', posNote: 'Conteúdo disponível após o congresso' },

  topics: {
    'area-1': 'Área 1',
    'area-2': 'Área 2',
    'area-3': 'Área 3',
    'area-4': 'Área 4',
    'area-5': 'Área 5',
    outros: 'Outros temas',
  },

  // Especialidades reunidas em "Outros temas": botões que filtram os conteúdos da página
  subtopics: {
    'tema-1': 'Tema 1',
    'tema-2': 'Tema 2',
    'tema-3': 'Tema 3',
  },

  // Apresentação de cada área (página da área), pelo id da área:
  // { 'area-1': { intro: 'Texto de abertura.', points: ['Tema em foco'], headlines: ['Título de notícia (até 4)'] } }
  areas: {},

  // Especialistas dos vídeos, pelo id do cadastro em content.js → people:
  // { 'nome-sobrenome': { specialty: 'Hematologia', role: 'Cargo e instituição', bio: 'Minicurrículo.', coi: 'Conflitos declarados.' } }
  people: {
    'talita-silveira': {
      specialty: 'Hematologia e Hemoterapia, com foco em onco-hematologia',
      role: 'Médica assistente no Centro de Referência de Neoplasias Hematológicas do A.C.Camargo Cancer Center',
      bio: 'Médica formada pela Faculdade de Ciências Médicas da Santa Casa de São Paulo, com especialização em Hematologia e Hemoterapia. É mestre e doutora em Ciências da Saúde e realizou pós-doutorado no A.C.Camargo Cancer Center. É professora da Faculdade de Ciências Médicas do Hospital Israelita Albert Einstein e responsável pelo ambulatório de linfoma de Hodgkin e leucemia linfocítica crônica na Santa Casa de Misericórdia de São Paulo. É coautora de estudos sobre leucemia linfocítica crônica e linfomas.',
      coi: 'Não possui conflitos de interesse.',
    },
    'renata-stanzione': {
      specialty: 'Hematologia, Transplante de medula óssea e Terapia celular',
      role: 'Hematologista no Hospital Israelita Albert Einstein',
      bio: 'Hematologista pela Universidade Federal de São Paulo (UNIFESP). Transplante de Medula Óssea pelo Hospital Israelita Albert Einstein e pós-graduação em Terapia Celular pelo Instituto Israelita de Ensino e Pesquisa Albert Einstein.',
      coi: 'Não possui conflitos de interesse.',
    },
    'thais-fischer': {
      specialty: 'Hematologia e Hemoterapia, com foco em onco-hematologia',
      role: 'Médica titular do Departamento de Onco-Hematologia do A.C.Camargo Cancer Center',
      bio: 'Médica formada pela Universidade do Estado do Pará, com residência em Clínica Médica e em Hematologia e Hemoterapia pela Santa Casa de São Paulo. É mestre em Ciências da Saúde pela Faculdade de Ciências Médicas da Santa Casa de São Paulo e realizou fellowship em Onco-Hematologia no Memorial Sloan Kettering Cancer Center, em Nova York. No A.C.Camargo Cancer Center, atua na coordenação da residência em Hematologia e Hemoterapia e da enfermaria de onco-hematologia. Sua atuação inclui o cuidado de pacientes com linfomas e a participação em pesquisas clínicas multicêntricas.',
      coi: 'Recebimento de honorários de AstraZeneca, PintPharma, Gilead/Kite, Lilly, Knight e J&J.',
    },
    'guilherme-perini': {
      specialty: 'Hematologia e Hemoterapia, com foco em onco-hematologia',
      role: 'Diretor do Centro de Excelência em Linfomas e Doenças Histiocitárias do Hospital Israelita Albert Einstein',
      bio: 'Médico formado pela Universidade Federal de Goiás, com residências em Clínica Médica e em Hematologia e Hemoterapia no Hospital das Clínicas da Faculdade de Medicina de Ribeirão Preto da USP. Possui título de especialista pela Associação Brasileira de Hematologia, Hemoterapia e Terapia Celular (ABHH), formação em linfomas pela European School of Oncology e pela Universidade de Ulm e experiência no Departamento de Linfoma e Mieloma do MD Anderson Cancer Center. Diretor do Centro de Excelência em Linfomas e Doenças Histiocitárias do Einstein Hospital Israelita. Atua na assistência e na pesquisa clínica em linfomas e outras doenças linfoproliferativas e integra o Comitê de Linfomas da ABHH.',
      coi: 'Vínculos de consultoria e recebimento de honorários de AstraZeneca, AbbVie, BeOne Medicines, MSD e Roche, além de financiamento de pesquisa de Merck & Co.',
    },
  },

  // Título e texto de apoio de cada vídeo: { id: ['Título', 'Texto de apoio.'] }. Provisórios até a lista final.
  // "Sobre o vídeo" de cada vídeo, quando aprovado (sem entrada, vale o texto padrão de page.aboutIntro)
  about: {
    'video-1': [
      'Neste vídeo da cobertura do ASH 2026, a Dra. Talita Máira Bueno da Silveira comenta estudos selecionados sobre leucemia linfocítica crônica (LLC) recidivada ou refratária. A análise aborda dados sobre anticorpos biespecíficos e combinações com terapias-alvo, incluindo esquemas de duração limitada, e discute o que essas evidências podem acrescentar à escolha da próxima linha de tratamento.',
    ],
    'video-2': [
      'Neste vídeo da cobertura do ASH 2026, a Dra. Renata Leati Stanzione comenta estudos selecionados sobre linfoma folicular. A análise aborda novas estratégias em primeira linha, incluindo anticorpos biespecíficos e combinações com rituximabe, e apresenta dados exploratórios de terapia com células CAR-T direcionadas ao CD22 em um estudo que incluiu pacientes com linfoma folicular de alto risco.',
    ],
    'video-3': [
      'Neste vídeo da cobertura do ASH 2026, a Dra. Thaís Rodrigues da Cunha Fischer analisa dados de seguimento de longo prazo sobre o tratamento contínuo de primeira linha na leucemia linfocítica crônica (LLC). A discussão reúne resultados de ensaios clínicos e de estudos de vida real, com atenção à qualidade de vida relatada por pacientes idosos ou frágeis e ao que esses dados acrescentam à avaliação da terapia contínua nesse grupo.',
    ],
    'video-4': [
      'Neste vídeo da cobertura do ASH 2026, o Dr. Guilherme Fleury Perini comenta estudos selecionados sobre linfoma difuso de grandes células B (LDGCB). A análise aborda novas combinações em primeira linha, incluindo dados de segurança em pacientes idosos ou frágeis e uma estratégia guiada por DNA tumoral circulante e PET. O especialista também discute dados iniciais com um anticorpo biespecífico na doença recidivada ou refratária.',
    ],
    'pos-ash': [
      'Após o ASH 2026, especialistas brasileiros se reúnem para discutir estudos selecionados do congresso em onco-hematologia. A conversa reúne diferentes perspectivas sobre como interpretar os resultados, quais dados podem informar decisões na prática clínica e quais perguntas seguem em aberto.',
    ],
  },

  content: {
    'video-1': ['LLC: novas terapias e sequenciamento', 'O que as novas estratégias em estudo podem acrescentar às decisões de tratamento na LLC recidivada ou refratária?'],
    'video-2': ['Linfoma folicular: novas estratégias em primeira linha', 'O que os estudos com anticorpos biespecíficos mostram sobre seu uso em primeira linha?'],
    'video-3': ['LLC: terapia contínua e seguimento de longo prazo', 'O que os dados de longo prazo e os estudos em pacientes idosos ou frágeis acrescentam à discussão sobre a terapia contínua?'],
    'video-4': ['LDGCB: da primeira linha à recaída', 'Novas combinações em primeira linha e o que se sabe sobre os biespecíficos na doença recidivada ou refratária.'],
    'pos-ash': ['Título do vídeo', ''],
  },

  finalSynthesis: {
    eyebrow: 'Síntese final',
    title: ['Os principais destaques,', 'em duas conversas.'],
    description: 'Ao fim do congresso, uma visão integrada dos temas de maior impacto e do que muda na prática.',
  },

  // Seção da Home com os depoimentos em vídeo dos associados (nome da seção aguardando aprovação)
  associates: {
    title: 'ASH pelo olhar dos associados',
    sub: 'Associados contam o que viram no congresso e o que levam para a prática.',
    watch: (name) => `Assistir ao depoimento de ${name}`,
    close: 'Fechar',
    more: 'Ver mais publicações',
    filters: 'Tipo de conteúdo',
    all: 'Todos',
    photos: 'Fotos',
    videos: 'Vídeos',
    see: (name) => `Ver a publicação de ${name}`,
    empty: 'Nenhuma publicação deste tipo por enquanto.',
    place: EVENT_NAME,
    // [cargo e cidade (vazio = o do cadastro de especialistas), legenda]
    items: {},
  },

  /* Avisos obrigatórios (diretrizes Medscape, versão em português do PDF).
     Nunca usar "parceria" para a relação Medscape + empresa farmacêutica. */
  // Aviso do topo da página: começo da frase; o nome da instituição (partner) entra em seguida, em outra linha no celular
  // "pela Medscape" (feminino), como nas diretrizes Medscape em português e no aviso do rodapé
  topDisclosure: 'Desenvolvido pela Medscape a pedido da',
  sponsorLine: (names) => `Desenvolvido pela Medscape a pedido ${supportedBy(names)}`,
  // Texto do briefing (rodapé de todas as páginas)
  footerDisclaimer: (names) =>
    `A cobertura da conferência foi desenvolvida pela Medscape a pedido ${supportedBy(names)}. ` +
    (names.length === 1 ? `A ${names[0]} realizou` : `As empresas ${join(names)} realizaram`) +
    ' um processo completo de aprovação médica para garantir a conformidade com as regulamentações aplicáveis. ' +
    'Nenhuma parte desta cobertura pode ser reproduzida, total ou parcialmente, sem a permissão do editor. ' +
    'As opiniões e os pontos de vista expressos não representam necessariamente a visão da Medscape, de seus editores, consultores ou anunciantes.',

  // Rodapé mínimo: marcas, público, privacidade e o aviso obrigatório (acima)
  footer: {
    developedBy: 'Desenvolvido por',
    requestedBy: 'A pedido da',
    audience: 'Conteúdo destinado exclusivamente a profissionais de saúde.',
    privacy: { label: 'Política de privacidade', href: 'https://www.medscape.com/public/privacy' },
    newTab: '(abre em nova aba)',
  },

  ui: {
    skip: 'Ir para o conteúdo',
    homePartner: (name) => `${name}, voltar ao início`,
    homeMedscape: 'Medscape, voltar ao início',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    mainNav: 'Principal',
    language: 'Idioma',

    exploreCoverage: 'Confira os destaques',
    videosCount: (n) => `${n} vídeos de cobertura`,
    atYourPace: 'Explore no seu ritmo.',
    seeAll: 'Ver todos',

    textsTitle: 'Notícias da cobertura',
    textsSub: 'Os estudos e debates do congresso, com a leitura dos especialistas.',

    areasTitle: 'Explore por área terapêutica',
    areasSub: 'Escolha o tema da sua prática e veja o que a cobertura traz sobre ele.',
    areaVideos: (n) => `${n} ${n === 1 ? 'vídeo' : 'vídeos'}`,
    areaNews: (n) => `${n} ${n === 1 ? 'notícia' : 'notícias'}`,
    // Contagem completa para leitores de tela: "2 vídeos · 1 notícia"
    areaCount(videos, news) {
      return [videos && this.areaVideos(videos), news && this.areaNews(news)].filter(Boolean).join(' · ');
    },
    areaCta: (topic) => `Ver conteúdos de ${lowerFirst(topic)}`,
    coverageOf: (name) => `Cobertura ${name}`,
    readTime: (t) => `${t} de leitura`,
    exploreByTopic: 'Explorar por tema',

    featuredTitle: 'Destaques da cobertura',
    featuredSub: `Análises em vídeo, diretamente do ${EVENT_NAME}`,
    featuredLead: `Especialistas brasileiros analisam estudos selecionados do ${EVENT_NAME} em LLC e linfomas.`,
    watchNow: 'Assistir',
    featuredLabel: 'Destaques',
    goToVideo: 'Ir para o vídeo',
    previous: 'anterior',
    next: 'próximo',

    part: (n) => `Parte ${n}`,
    duration: 'Duração',

    exploreTitle: 'Explore por tema',
    exploreSub: 'Conteúdos selecionados, incluindo vídeos e análises, para você se aprofundar nos temas de maior interesse.',
    all: 'Todos',
    moreTopics: 'Mais temas',
    filterByTopic: 'Filtrar por tema',
    topicsLabel: 'Temas',
    emptyTopic: 'Ainda não há conteúdos publicados para este tema.',
    goToContent: 'Ir para o conteúdo',

    supportersTitle: 'Apoiadores',

    // Natureza do conteúdo (handoff): todo card mostra uma das duas antes do clique
    editorial: 'Editorial',
    sponsoredBadge: 'Conteúdo patrocinado',
    coverage: 'Cobertura',

    // Área terapêutica
    topicKicker: 'Área terapêutica',
    topicSub: 'Notícias, vídeos e análises selecionadas',
    topicCommittee: 'Comitê científico',
    topicHeadlines: 'Notícias da cobertura',
    topicHeadlinesCta: (topic) => `Ver notícias de ${lowerFirst(topic)}`,
    topicAreas: 'Outras áreas terapêuticas',
    topicSubtopics: 'Especialidades',
    topicAllSubtopics: 'Todos',
    topicFocus: 'Em foco nesta área',
    topicUpdated: (d) => `Atualizado em ${d}`,
    topicRelatedSub: 'Vídeos e notícias de outras áreas da cobertura.',
    topicHighlight: 'Destaque',
    newsHeading: 'Notícias',
    videosHeading: 'Vídeos',
    topicEmpty: 'Ainda não há conteúdos publicados nesta área.',
    backToTopic: (t) => `Voltar para ${t}`,
    seeAllNews: 'Ver todas as notícias',
    seeAllVideos: 'Ver todos os vídeos',

    // Listagens por formato
    newsListTitle: 'Notícias',
    newsListSub: 'Atualizações editoriais e patrocinadas da cobertura',
    videoListTitle: 'Vídeos',
    videoListSub: 'Highlights, entrevistas e comentários',
    filterByArea: 'Filtrar por área terapêutica',
    resultsCount: (n) => `${n} ${n === 1 ? 'conteúdo' : 'conteúdos'}`,
    listingEmpty: 'Nenhum conteúdo nesta área por enquanto.',

    // Síntese final
    synthesisTitle: (name) => `Síntese final ${name}`,
    synthesisSub: 'Principais mensagens por área terapêutica',
    synthesisAreasSub: 'O que esperar de cada área no congresso, em poucas linhas, com o caminho para os vídeos e as notícias.',
    explore: 'Explorar',

    // Busca
    searchTitle: 'Busca na cobertura',
    searchPlaceholder: 'Tema, estudo ou especialista',
    searchButton: 'Buscar',
    searchResults: (n) => `${n} ${n === 1 ? 'resultado' : 'resultados'}`,
    searchEmpty: (q) => `Nada encontrado para “${q}”. Tente outro termo ou explore por área terapêutica.`,
    searchPrompt: 'Busque por tema, estudo ou especialista nos vídeos e notícias da cobertura.',

    // Antes da publicação dos conteúdos
    soon: 'Em breve',
    soonText: 'Os vídeos e as notícias da cobertura serão publicados durante o congresso.',
    soonTopic: (topic) => `Os vídeos e as notícias de ${lowerFirst(topic)} serão publicados durante o congresso.`,
    soonVideos: 'Os vídeos da cobertura serão publicados durante o congresso.',
    soonNews: 'As notícias da cobertura serão publicadas durante o congresso.',
    soonSynthesis: 'As duas conversas de encerramento serão publicadas ao fim do congresso.',
    soonSearch: 'Os conteúdos da cobertura ainda não foram publicados. Volte durante o congresso para buscar.',
    soonStarts: (date) => `A cobertura começa em ${date}`,
    soonEnds: (date) => `No encerramento do congresso, em ${date}`,
    soonLive: 'Cobertura em andamento',
    soonDay: (day, total) => `Dia ${day} de ${total}`,
    soonCountdown: (n) => (n === 1 ? 'Falta 1 dia' : `Faltam ${n} dias`),
    soonWhat: 'O que vem por aí',
    soonItems: [
      { key: 'videos', title: 'Vídeos', text: 'Os destaques de cada área, comentados por especialistas.' },
      { key: 'noticias', title: 'Notícias', text: 'Os estudos e debates do congresso, com a leitura dos especialistas.' },
    ],
    soonExpected: (date) => `Previsto para ${date}`,
    soonCalendar: 'Dias do congresso',
    soonToday: 'Hoje',
    soonFirst: 'Início',
    soonLast: 'Encerramento',

    video: 'Vídeo',
    text: 'Notícia',
  },

  page: {
    back: 'Voltar para a cobertura',

    // Página de vídeo: compartilhamento, abas, transcrição e "Sobre o vídeo"
    share: 'Compartilhar',
    shareEmail: 'E-mail',
    shareWhatsapp: 'WhatsApp',
    shareEmailLabel: 'Compartilhar por e-mail',
    shareWhatsappLabel: 'Compartilhar pelo WhatsApp',
    shareText: (title, name) => `${title} | Cobertura ${name}, Medscape`,
    tabs: 'Conteúdo do vídeo',
    transcript: 'Transcrição do vídeo',
    transcriptSoon: 'A transcrição completa será publicada junto com o vídeo.',
    downloadPdf: 'Baixar em PDF',
    downloadBusy: 'Gerando PDF…',
    downloadError: 'Não foi possível gerar o PDF. Tente novamente.',
    downloadSoon: 'PDF disponível quando a transcrição for publicada.',
    about: 'Sobre o vídeo',
    aboutIntro: (name, sponsor) => [
      `Este vídeo integra a cobertura especial do ${name}, desenvolvida pela Medscape a pedido da ${sponsor}.`,
      'O conteúdo reúne análises e perspectivas de especialistas sobre os principais estudos, avanços científicos e atualizações apresentados durante o congresso, com foco em suas possíveis implicações para a prática clínica.',
    ],
    coiTitle: 'Declaração de conflitos de interesse e responsabilidade editorial',
    coiText: (sponsor) => [
      'Os especialistas participantes declaram seus potenciais conflitos de interesse, em conformidade com as políticas de transparência aplicáveis à atividade.',
      `As opiniões, análises e recomendações médicas apresentadas neste vídeo são de responsabilidade exclusiva dos respectivos especialistas e não refletem necessariamente o posicionamento da Medscape, de seus editores, consultores ou da ${sponsor}.`,
      'O conteúdo possui caráter exclusivamente científico e educacional e não substitui a avaliação clínica individualizada ou o julgamento profissional do médico assistente.',
    ],
    speakersTitle: (n) => (n === 1 ? 'Especialista participante' : 'Especialistas participantes'),
    bio: 'Minicurrículo',
    coi: 'Conflitos de interesse',
    postTitle: (name) => `Pós-${name}`,
    postSoon: `Em breve. A análise pós-congresso estará disponível aqui após o encerramento do ${EVENT_NAME}.`,
    postSoonNote: (name, end) => (end ? `Publicação prevista após ${end}.` : `Publicação prevista após o encerramento do ${name}.`),
    videoKicker: 'Vídeo da cobertura',
    textKicker: 'Notícia da cobertura',
    synthesisKicker: 'Síntese final',
    watch: (title) => `Assistir: ${title}`,
    newsSoonTitle: 'A notícia completa será publicada durante o congresso',
    newsSoon: 'Os especialistas publicam a análise ao longo do congresso, com o que muda na prática clínica.',
    newsSoonCta: (topic) => `Ver tudo sobre ${lowerFirst(topic)}`,
    hlCount: (n) => `${n} ${n === 1 ? 'estudo' : 'estudos'} em destaque`,
    hlMinutes: (n) => `${n} min de leitura`,
    hlPosition: (i, n) => `Estudo ${i} de ${n}`,
    hlPrev: 'Estudo anterior',
    hlNext: 'Próximo estudo',
    hlClose: 'Fechar',
    videoSoon: 'O vídeo será publicado aqui assim que a gravação final for aprovada.',
    supportedBy: 'Conteúdo patrocinado',
    // Página de conteúdo patrocinado: aviso no topo, acima do título (handoff, pág. 10)
    sponsoredBy: 'Conteúdo patrocinado por',
    sponsoredNote: 'Material desenvolvido para profissionais de saúde',
    byline: (name, date) => `Cobertura ${name} • ${date}`,

    expert: 'Especialista',
    experts: 'Especialistas',
    aboutVideo: 'Sobre este vídeo',
    aboutText: 'Sobre esta notícia',
    place: 'Local',
    dates: 'Datas',
    formatValue: 'Vídeo com transcrição',
    format: 'Formato',
    topic: 'Tema',
    event: 'Evento',
    related: 'Continue explorando',
    relatedSub: (name) => `Outros vídeos e análises da cobertura do ${name}.`,
    notFound: 'Conteúdo não encontrado',
    notFoundText: 'Este endereço não existe. Confira o link ou volte para a cobertura.',
    // Conteúdo previsto, ainda sem página (content.js → inDevelopment)
    devTitle: 'Conteúdo em desenvolvimento',
    devText: `Em breve, este conteúdo estará disponível na cobertura do ${EVENT_NAME}.`,
    notFoundBack: 'Voltar para a cobertura',
    notFoundSearch: 'Buscar na cobertura',
    notFoundAreas: 'Ou escolha uma área terapêutica',
    // Modelo mostrado enquanto o vídeo está "Em breve" e os especialistas não foram informados; some ao publicar o vídeo
    placeholderSpeaker: {
      placeholder: true,
      name: 'Dr(a). [Nome completo do especialista]',
      specialty: '[Especialidade médica]',
      role: '[Cargo e instituição]',
      bio: '[Breve apresentação da trajetória profissional, formação acadêmica, atuação institucional e experiência na área relacionada ao conteúdo do vídeo.]',
      coi: '[Conflitos declarados pelo especialista ou ausência de conflitos, conforme declaração individual.]',
    },
    body: (eventName) => [
      `Esta notícia acompanha as principais apresentações do ${eventName} sobre o tema e organiza os pontos que mais chamaram a atenção dos especialistas durante o congresso.`,
      'O texto destaca o desenho dos estudos, os resultados apresentados e as questões que ainda permanecem em aberto, com foco no que pode ser incorporado à prática clínica.',
      'Texto completo da notícia a ser inserido quando o conteúdo final for aprovado.',
    ],
  },
};
