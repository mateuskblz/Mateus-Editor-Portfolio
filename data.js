// data.js — Dados padrão do portfólio
// Este arquivo define os valores iniciais.
// Após qualquer edição no admin, os dados ficam salvos no localStorage.

const DEFAULT_DATA = {
  meta: {
    pageTitle:  "Portfólio | Editor de Vídeo",
    nomeNav:    "SEU NOME",
    footerText: "© 2025 · Portfólio Editor de Vídeo · Todos os direitos reservados"
  },
  hero: {
    tag:          "✦ Editor de Vídeo Profissional",
    line1:        "Histórias que",
    line2:        "Prendem o Olhar.",
    bio:          "Sou editor de vídeo com foco em conteúdo que converte, engaja e impressiona. Trabalho com marcas, criadores e agências para transformar imagens brutas em narrativas visuais que ficam na memória. Cada projeto é tratado com atenção cirúrgica aos detalhes — do corte ao color grade, da trilha sonora ao ritmo das cenas. Minha versatilidade me permite transitar entre Reels, curtas, comerciais e documentários, entregando sempre dentro do prazo e superando o briefing. Contratar meu trabalho é garantir edições que falam por si — sem precisar explicar.",
    statProjetos: "+50",
    statAnos:     "3+",
    statPrazo:    "100%"
  },
  sobre: {
    title: "Criatividade com propósito",
    text:  "Cada frame conta uma história. Meu trabalho une técnica e sensibilidade artística para criar vídeos que comunicam com clareza e emoção. Seja para marcas que querem crescer ou criadores que querem se destacar, entrego qualidade que faz diferença."
  },
  skills: [
    { icon: "🎬", name: "Edição de Vídeo",   desc: "Corte preciso, ritmo cinematográfico e montagem narrativa que prende do início ao fim." },
    { icon: "🎨", name: "Color Grading",      desc: "Tratamento de cor profissional para criar a identidade visual perfeita para cada projeto." },
    { icon: "✨", name: "Motion Graphics",    desc: "Animações e gráficos em movimento que elevam o nível visual e fortalecem a marca." },
    { icon: "🔊", name: "Design de Áudio",    desc: "Trilha, efeitos e mixagem para que o som complementa cada momento da narrativa." },
    { icon: "📱", name: "Conteúdo Social",    desc: "Reels, Shorts e conteúdo vertical otimizados para cada plataforma e algoritmo." },
    { icon: "⚡", name: "Entrega Rápida",     desc: "Fluxo de trabalho eficiente para cumprir deadlines sem abrir mão da qualidade." }
  ],
  projects: [
    {
      id: 1,
      title:    "Campanha de Lançamento",
      category: "Comercial",
      desc:     "Edição completa de campanha publicitária com motion graphics e color grade cinematográfico.",
      link:     "https://youtube.com",
      thumb:    ""
    },
    {
      id: 2,
      title:    "Reel para Redes Sociais",
      category: "Social Media",
      desc:     "Série de Reels com cortes dinâmicos e sincronização musical para aumentar o engajamento.",
      link:     "https://instagram.com",
      thumb:    ""
    },
    {
      id: 3,
      title:    "Mini Documentário",
      category: "Documentário",
      desc:     "Curta de 8 minutos sobre empreendedorismo local com narrativa emocional e trilha original.",
      link:     "",
      thumb:    ""
    }
  ],
  contato: {
    title:  "Pronto para transformar<br>seu conteúdo?",
    desc:   "Me manda uma mensagem e vamos conversar sobre o seu projeto. Respondo rápido.",
    email:  "seuemail@email.com",
    socials: [
      { label: "Instagram", url: "" },
      { label: "YouTube",   url: "" },
      { label: "Behance",   url: "" },
      { label: "WhatsApp",  url: "" },
      { label: "LinkedIn",  url: "" }
    ]
  }
};
