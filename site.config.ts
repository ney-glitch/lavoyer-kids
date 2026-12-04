// Configuração única do site (padrão UC Site Kit).
// Tudo que muda de um cliente para outro mora aqui. Componentes não têm texto fixo de cliente.
// Valores públicos apenas: segredos (token CAPI etc.) ficam só nas variáveis da Vercel.

export type Unidade = {
  slug: string; // vira o parâmetro "unidade" do evento: o GTM usa para disparar o pixel de cada unidade
  nome: string;
  cidade: string;
  uf: string;
  endereco: string;
  bairro: string;
  whatsapp: string;
  whatsappExibicao: string;
  mapa: string;
  instagram: string;
};

export type Painel = "inicio" | "metodologia" | "aula" | "unidades" | "pais";

export const site = {
  slug: "lavoyer-kids", // igual ao slug na tabela public.sites do Supabase
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kids.lavoyer.com.br",
  nome: "Lavoyer Kids",
  nomeCompleto: "Lavoyer Kids",
  rede: "Lavoyer Calistenia",
  instagram: "https://www.instagram.com/lavoyerkids/",
  instagramHandle: "@lavoyerkids",

  seo: {
    titulo: "Lavoyer Kids | Calistenia para crianças de 6 a 12 anos",
    descricao:
      "Calistenia infantil com professores preparados, seis níveis adaptados para a idade e graduação própria. Os pais podem treinar no mesmo horário. Unidades em Porto Velho, Belo Horizonte, Vale do Sereno e Brasília.",
    imagem: "/og-kids.jpg",
  },

  textos: {
    navRotulo: "Seções do site",
    unidadesTitulo: "Escolha a unidade",
    unidadesNota: "Os horários das turmas Kids variam em cada unidade. Confirme o melhor para a criança no WhatsApp.",
    agendar: "Agendar experimental",
    comoChegar: "Como chegar",
    duvidasTitulo: "Dúvidas dos pais",
    rodapeNota: "Calistenia infantil com a metodologia Lavoyer, em todas as unidades da rede.",
    rodapeRede: "Lavoyer para adultos",
    privacidade: "Política de privacidade",
    instagramUnidade: (handle: string) => `@${handle}`,
  },

  hero: {
    titulo: "A rotina do seu filho não precisa ser um tédio.",
    texto:
      "Calistenia para crianças de 6 a 12 anos: menos tela, mais movimento e professores que ensinam cada exercício no tempo da criança. Ela descobre a própria força, faz amigos e sobe de nível na graduação.",
    cta: "Agendar semana experimental",
  },

  // Abertura em painéis: o menu troca o conteúdo da abertura em vez de rolar a página.
  // Sem foto real ainda, o lado da imagem mostra a marca. Quando as fotos chegarem, preencha "fotos".
  paineis: {
    voltar: "Voltar ao início",
    menu: [
      { id: "metodologia", rotulo: "Metodologia" },
      { id: "aula", rotulo: "Como é a aula" },
      { id: "unidades", rotulo: "Unidades" },
      { id: "pais", rotulo: "Para os pais" },
    ] satisfies { id: Painel; rotulo: string }[],
    fotos: {
      inicio: { src: "/fotos/heroina-kids.jpg", alt: "Menina comemorando com o braço erguido em frente ao letreiro Lavoyer Kids" },
      metodologia: { src: "/fotos/professor-argolas.jpg", alt: "Professor ajudando uma aluna nas argolas" },
      aula: { src: "/fotos/aula-argolas.jpg", alt: "Professor acompanhando uma aluna pendurada nas argolas" },
      unidades: { src: "/fotos/turma-kids.jpg", alt: "Turma do Kids reunida com os professores em frente ao letreiro" },
      pais: { src: "/fotos/familia-graduacao.jpg", alt: "Família com as filhas em frente ao painel da Graduação Lavoyer Kids" },
    } as Partial<Record<Painel, { src: string; alt: string }>>,
    verGraduacao: "Ver como funciona a graduação",
  },

  metodologia: {
    titulo: "Seis níveis no tempo de cada criança",
    texto:
      "É a metodologia da Lavoyer, com seis níveis adaptados para a fase de desenvolvimento infantil. A criança começa pelo que o corpo dela já faz, aprende cada movimento com progressão e só avança quando está pronta.",
    pontos: ["Consciência corporal e coordenação", "Força, equilíbrio e autonomia", "Coragem para tentar de novo", "Amizade e trabalho em equipe"],
  },

  aula: {
    titulo: "Como é a aula do Kids",
    itens: [
      { titulo: "Professor do começo ao fim", texto: "Professores preparados para calistenia infantil acompanham a turma com foco em ensino, progressão e segurança." },
      { titulo: "Cada um no seu nível", texto: "Na mesma turma, cada criança treina os movimentos do próprio nível, sem comparação." },
      { titulo: "Errar faz parte do treino", texto: "Cada tentativa conta. A criança aprende a persistir e comemora quando o movimento finalmente sai." },
      { titulo: "Uma turma que torce junto", texto: "A turma vibra com cada conquista, do primeiro apoio à graduação." },
    ],
  },

  experimental: {
    titulo: "Semana experimental em três passos",
    passos: [
      "Escolha a unidade mais perto de você.",
      "Chame a unidade no WhatsApp e marque o melhor horário para a criança.",
      "Venha com roupa confortável e uma garrafinha de água: um professor acompanha cada aula.",
    ],
  },

  pais: {
    titulo: "Treino para a família toda, no mesmo horário",
    texto:
      "Enquanto a criança faz calistenia, você pode treinar na mesma unidade, no mesmo horário. Uma ida ao treino resolve a rotina da casa inteira.",
    itens: [
      { titulo: "Segurança em primeiro lugar", texto: "Progressão por níveis e professores preparados para ensinar crianças." },
      { titulo: "Você acompanha a evolução", texto: "Na graduação, a família assiste de perto a criança mostrar o que aprendeu." },
    ],
    linkRede: { rotulo: "Conheça a Lavoyer para adultos", url: "https://www.lavoyer.com.br" },
  },

  graduacao: {
    titulo: "Todo herói começa pequeno.",
    texto:
      "A Graduação Lavoyer Kids acontece uma vez por ano em cada unidade. Na frente da família, dos professores e da turma, cada criança executa os movimentos do próximo nível. É a evolução de um ano inteiro, comemorada por todo mundo.",
    // Níveis Kids: preencha nome, texto e cor da pulseira quando a Lavoyer confirmar.
    // Enquanto algum nível estiver sem texto, a escada mostra só os textos que existem, numa legenda abaixo dela.
    // Com todos os textos preenchidos, cada degrau passa a mostrar o próprio texto.
    // Seis níveis, conforme as placas do Lavoyer Kids (PDFs enviados pelo Ney em 04/12). Cores das pulseiras ainda não informadas.
    niveis: [
      { texto: "Barra, agachamento, remada australiana, paralelas e abdominal." },
      { texto: "L-sit grupado, três apoios, argolas, flexão com joelho e vela." },
      { texto: "Primeiras barras, paralelas, L-sit esticado, tuck back lever e frog." },
      { texto: "Barras, paralelas, elbow lever, back lever com uma perna e parada de mão." },
      { texto: "Muscle-up na barra e na argola, press to handstand e back lever." },
      { texto: "Barra e paralela com carga, tuck front lever, HSPU e tuck planche." },
    ] as { nome?: string; texto?: string; pulseira?: string }[], // pulseira: cor em hexadecimal, ex.: "#f2c230"
    rotuloNivel: (n: number) => `Nível ${n}`,
    notaPulseira: "Cada nível tem a sua pulseira. Quem se gradua ganha a pulseira nova e o certificado.",
    destaques: [
      { titulo: "Com a família na plateia", texto: "Pais e mães assistem de perto e vibram com cada movimento." },
      { titulo: "Critério igual em toda a rede", texto: "Os mesmos movimentos validam o mesmo nível em qualquer unidade." },
      { titulo: "Coragem que vai além do treino", texto: "A criança descobre que consegue e leva isso para a escola e para casa." },
    ],
    frase: "Do primeiro “não consigo” ao “deixa eu tentar de novo”.",
    fotos: [
      { src: "/fotos/graduacao-maos.jpg", alt: "Crianças e professores com as mãos juntas em frente ao painel da Graduação Lavoyer Kids" },
      { src: "/fotos/graduacao-comemoracao.jpg", alt: "Turma comemorando com os braços para cima na graduação" },
      { src: "/fotos/graduacao-abraco.jpg", alt: "Duas alunas abraçadas em frente ao painel Todo herói começa pequeno" },
      { src: "/fotos/graduacao-turma.jpg", alt: "Turma do Kids em pose de herói em frente ao painel da graduação" },
      { src: "/fotos/graduacao-mae.jpg", alt: "Mãe abraçando a filha depois da apresentação" },
      { src: "/fotos/capa-heroi.jpg", alt: "Menina de capa azul fazendo pose de herói" },
    ] as { src: string; alt: string }[],
  },

  unidades: [
    {
      slug: "porto-velho",
      nome: "Porto Velho",
      cidade: "Porto Velho",
      uf: "RO",
      endereco: "Av. Guaporé, 3662",
      bairro: "Cuniã",
      whatsapp: "5569992915951",
      whatsappExibicao: "(69) 99291-5951",
      mapa: "https://share.google/x7eMmsZgs292bFOyX",
      instagram: "lavoyercalistenia",
    },
    {
      slug: "belo-horizonte",
      nome: "Belo Horizonte",
      cidade: "Belo Horizonte",
      uf: "MG",
      endereco: "Av. Prof. Clóvis Salgado, 209",
      bairro: "Bandeirantes (Pampulha)",
      whatsapp: "5531987696490",
      whatsappExibicao: "(31) 98769-6490",
      mapa: "https://share.google/XisI5qe5jouB7tmaJ",
      instagram: "lavoyerbh",
    },
    {
      slug: "vale-do-sereno",
      nome: "Vale do Sereno",
      cidade: "Nova Lima",
      uf: "MG",
      endereco: "Rua das Acácias, 297, lojas 100 e 101",
      bairro: "Vale do Sereno",
      whatsapp: "5531995174423",
      whatsappExibicao: "(31) 99517-4423",
      mapa: "https://share.google/0F4jQ8IqXjxMYSBK6",
      instagram: "lavoyervaledosereno",
    },
    {
      slug: "brasilia",
      nome: "Brasília",
      cidade: "Brasília",
      uf: "DF",
      endereco: "SQNW 511, bloco A, loja 9 (Cond. Union)",
      bairro: "Noroeste",
      whatsapp: "5561991677147",
      whatsappExibicao: "(61) 99167-7147",
      mapa: "https://share.google/dsoEAEdhIHY2xXDQG",
      instagram: "lavoyerbrasilia",
    },
  ] satisfies Unidade[],

  mensagemUnidade: (nome: string) => `Olá! Vim pelo site da Lavoyer Kids e quero agendar a semana experimental do Kids na unidade ${nome}.`,

  perguntas: [
    {
      p: "Meu filho nunca fez esporte. Ele consegue?",
      r: "Consegue. Na semana experimental o professor vê o que a criança já faz, e ela começa pelo nível que corresponde ao corpo dela hoje.",
    },
    {
      p: "Calistenia é segura para criança?",
      r: "A aula é pensada para a idade: os movimentos usam o peso do próprio corpo, a progressão respeita o tempo de cada um e um professor preparado acompanha a turma inteira.",
    },
    { p: "Qual a idade para começar?", r: "O Kids atende crianças de 6 a 12 anos." },
    {
      p: "Posso treinar enquanto meu filho faz aula?",
      r: "Pode. Os pais podem treinar no mesmo horário, na mesma unidade. Confirme no WhatsApp como funciona para você.",
    },
    {
      p: "Como funciona a graduação do Kids?",
      r: "Uma vez por ano, cada unidade faz a sua graduação. A criança executa os movimentos do próximo nível na frente da turma e da família, e quem se gradua ganha a pulseira nova e o certificado.",
    },
    { p: "Quais são os horários das turmas?", r: "Variam em cada unidade, conforme as turmas montadas. Chame a unidade no WhatsApp para ver o melhor horário para a criança." },
    { p: "O que levar na semana experimental?", r: "Roupa confortável e uma garrafinha de água." },
  ],

  rastreamento: {
    // Mesmo contêiner da rede (decisão do Ney em 03/12): o site se distingue pelo slug lavoyer-kids e pelo domínio
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5X4VP3LQ",
    supabaseUrl: "https://anxsufrmcomoxhiuyhml.supabase.co",
    supabaseChavePublica: "sb_publishable_pdqPU9VB0dRCgU-_kMPAhA_zp1uR5Az",
  },
} as const;
