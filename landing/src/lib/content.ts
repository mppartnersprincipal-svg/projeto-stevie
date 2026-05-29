/**
 * Copy centralizado da landing. Voz oficial = Stephen McCormack.
 * Calibragem: PT-BR com jargão técnico em inglês (phonics, blending, Red Words, sound buttons, decoding).
 * Princípio editorial: literacia ≠ inglês. Toda peça reforça leitura pelos sons, não memorização.
 */

export const hero = {
  eyebrow: "Literacia em inglês · Método britânico",
  headline: "Seu filho fala inglês mas trava na leitura?",
  headlineHighlight: "trava na leitura",
  subhead:
    "A Noah's Phonics Ark ensina crianças bilíngues brasileiras a ler de verdade pelos sons — usando Systematic Synthetic Phonics britânica. Não é mais um curso de inglês.",
  ctaPrimary: "Agendar aula experimental — R$35",
  ctaSecondary: "Como funciona o método",
  trust: [
    "Online via Zoom",
    "1 a 6 alunos por grupo",
    "PGCE Cardiff Met",
    "QTS UK",
  ],
  visualCaption: "Ler pelos sons — não pela imagem.",
  visualSounds: ["s", "a", "t", "p", "i", "n"],
} as const;

export const trustBand = {
  eyebrow: "Credenciais reais",
  headline: "Currículo nacional britânico. Aplicado online, em pequenos grupos.",
  stats: [
    { value: "15+", label: "anos de ensino" },
    { value: "6", label: "anos em primary britânica" },
    { value: "PGCE", label: "Cardiff Metropolitan University" },
    { value: "QTS", label: "UK Qualified Teacher Status" },
  ],
  marquee: [
    "Systematic Synthetic Phonics",
    "Science of Reading",
    "Currículo nacional britânico",
    "Sound buttons · Red Words",
    "Leitura decodificável",
    "Aprendizado em espiral",
  ],
} as const;

export const painPoints = {
  eyebrow: "O que trava seu filho",
  headline: "Anos em escola bilíngue. E ainda assim:",
  items: [
    {
      title: "Decora palavras, não decodifica",
      desc: "Reconhece pela imagem, mas não consegue ler uma palavra nova pelos sons.",
    },
    {
      title: "Trava ao abrir um livro em inglês",
      desc: "Fluência oral existe — leitura independente, não. A página vira um bloqueio.",
    },
    {
      title: "Fala palavras soltas, sem entender o texto",
      desc: "Pronúncia boa, vocabulário superficial, compreensão fraca. A leitura não sustenta.",
    },
    {
      title: "Evita ler — perdeu a confiança",
      desc: "Quando a base fonética falha, a criança aprende que ler é difícil. E para de tentar.",
    },
  ],
  closing:
    "Isso não é falta de inteligência. É falta de base fonética estruturada — algo que a escola bilíngue raramente entrega.",
} as const;

export const method = {
  eyebrow: "Systematic Synthetic Phonics britânica",
  headline: "Leitura de verdade pelos sons. Não memorização.",
  intro:
    "O mesmo método ensinado no currículo nacional britânico, em primary schools do Reino Unido. Estruturado, cumulativo, em espiral.",
  steps: [
    {
      n: "01",
      title: "Decodificação",
      desc: "A criança aprende cada som (phoneme) e como combiná-los — blending. Não chuta a palavra: lê pelos sons.",
    },
    {
      n: "02",
      title: "Fluência",
      desc: "Pratica com leitores decodificáveis, Red Words e sound buttons. Cada som novo se acumula sobre os anteriores — aprendizado em espiral.",
    },
    {
      n: "03",
      title: "Compreensão",
      desc: "Com decodificação automatizada, abre um livro e entende. Vocabulário, escrita e confiança vêm como consequência.",
    },
  ],
  callout:
    "É a mesma base usada por Ruth Miskin, Debbie Hepplewhite e pelas primary schools britânicas. Não é metodologia de marketing — é Science of Reading.",
} as const;

export const programa = {
  eyebrow: "Universo narrativo",
  headline: "Personagens recorrentes. Histórias que se acumulam. Aprendizado em espiral.",
  intro:
    "O programa deixou de ser exercício de phonics para virar um universo. A criança volta toda aula para personagens que já conhece, sons que já viu, histórias que continuam.",
  pillars: [
    {
      title: "Personagens recorrentes",
      desc: "Visuais ricos. A criança quer voltar para o universo, não só para a aula.",
    },
    {
      title: "Aprendizado em espiral",
      desc: "Sons, vocabulário e Red Words revisitados sistematicamente. Nada se perde no caminho.",
    },
    {
      title: "Materiais Canva próprios",
      desc: "Leitores decodificáveis, worksheets e quadros fonéticos com sistema visual fixo — propriedade intelectual do método.",
    },
  ],
} as const;

export const stephen = {
  eyebrow: "Quem ensina",
  headline: "Stephen McCormack — fundador e professor",
  bio: "Irlandês, baseado em Goiânia/GO. Veio para o Brasil para ficar perto do filho Noah — e encontrou um padrão: crianças em escolas bilíngues brasileiras falando, mas travando na leitura independente. A Noah's Phonics Ark nasceu daí.",
  credentials: [
    "PGCE Primary · Cardiff Metropolitan University",
    "UK Qualified Teacher Status (QTS) + NQT",
    "15 anos de ensino · 6 anos em primary britânica",
    "Falante nativo de inglês irlandês",
    "3 anos lecionando em Gales · currículo nacional britânico",
    "1 ano na The British School of Brasília",
  ],
  marquee: [
    "PGCE Cardiff Met",
    "QTS UK",
    "Synthetic Phonics",
    "Science of Reading",
    "British Primary",
    "TEFL 120h",
    "15 anos de ensino",
    "Native speaker",
  ],
  selfDescription: "Criativo. Inovador. Determinado.",
} as const;

export const experimental = {
  eyebrow: "Aula experimental · R$35",
  headline: "O que acontece na sua aula experimental",
  subhead:
    "50 minutos com o Stephen, ao vivo via Zoom. Sem promessa vazia — você vê o método aplicado ao seu filho.",
  timeline: [
    {
      time: "0–10 min",
      title: "Diagnóstico inicial",
      desc: "Stephen avalia o nível de decodificação, vocabulário e Red Words do seu filho. Você assiste.",
    },
    {
      time: "10–40 min",
      title: "Aula de phonics ao vivo",
      desc: "Material real do programa. Sons, blending, sound buttons. Sua criança aprende — não responde quiz.",
    },
    {
      time: "40–50 min",
      title: "Conversa com você",
      desc: "Stephen explica o que observou, onde estão as lacunas, e o que faria diferença concreta.",
    },
    {
      time: "Depois",
      title: "Plano com próximos passos",
      desc: "Você recebe um diagnóstico escrito. Decidir continuar é seu — sem pressão, sem agente de vendas.",
    },
  ],
  details: [
    { icon: "📅", label: "Online via Zoom" },
    { icon: "💻", label: "Computador ou tablet" },
    { icon: "👥", label: "Pequenos grupos (1 a 6 alunos)" },
    { icon: "🔤", label: "Material incluso" },
    { icon: "💰", label: "R$35 · pagamento único" },
  ],
} as const;

export const programa12 = {
  eyebrow: "Próximo passo · Programa completo",
  headline: "Já está pronto para o programa estruturado de 12 semanas?",
  subhead:
    "Se você já sabe que seu filho precisa de literacia estruturada — e quer pular a aula experimental — esse é o caminho direto.",
  pillars: [
    { title: "12 semanas", desc: "Aulas ao vivo online via Zoom" },
    { title: "Pequenos grupos", desc: "1 a 6 alunos por turma" },
    { title: "Universo narrativo", desc: "Personagens recorrentes, aprendizado em espiral" },
    { title: "Materiais inclusos", desc: "Leitores decodificáveis, worksheets, Red Words, quadros fonéticos" },
  ],
  pricing: {
    headline: "R$1.000 · por programa de 12 semanas",
    sub: "À vista com 10% de desconto, ou parcelado via Kiwify (cartão de crédito).",
  },
  cta: "Falar com o Stephen sobre o programa",
  whatsappMessage:
    "Olá Stephen, vi a página da Noah's Phonics Ark e quero saber mais sobre o programa de 12 semanas.",
} as const;

export const socialProof = {
  eyebrow: "Em operação agora",
  headline: "Método em funcionamento — não promessa.",
  metrics: [
    { value: "4", label: "alunos ativos no programa" },
    { value: "54", label: "leads em campanhas recentes" },
    { value: "5,01%", label: "CTR em Meta Ads" },
    { value: "15+", label: "anos de ensino do Stephen" },
  ],
  note:
    "Stephen ainda concilia o Noah's Phonics Ark com outros empregos — o programa cresce de forma sustentável, com qualidade pedagógica acima da velocidade de escala.",
} as const;

export const faq = {
  eyebrow: "Perguntas frequentes",
  headline: "Antes de marcar a aula experimental",
  items: [
    {
      q: "Meu filho tem 8 anos e nunca estudou phonics — começa do zero?",
      a: "Sim. O programa é estruturado em níveis (Set 1, Set 2, Set 3 de sons) e a aula experimental define exatamente onde sua criança está. A faixa ideal é 7–11 anos, com foco em 7–9. Crianças que dominam fonética cedo recuperam anos de leitura travada.",
    },
    {
      q: "Online funciona pra criança? Ela vai prestar atenção?",
      a: "Funciona — desde que o formato seja desenhado para isso. As aulas têm 30–45 min, no máximo 6 alunos por grupo, com materiais visuais ativos (sound buttons, Red Words, leitores decodificáveis). O Stephen vem de 6 anos em primary britânica online com crianças do Reino Unido.",
    },
    {
      q: "Qual a diferença disso para o curso de inglês que ele já faz?",
      a: "Curso de inglês trabalha exposição ao idioma — conversação, vocabulário, gramática. A Noah's Phonics Ark trabalha literacia: a criança aprende a decodificar a palavra escrita pelos sons. São camadas diferentes. Sem literacia estruturada, a leitura independente não se sustenta — por isso tantos alunos bilíngues travam no texto.",
    },
    {
      q: "Quanto tempo até ver resultado?",
      a: "Pais relatam mudança visível nas primeiras 4 a 6 semanas — a criança começa a tentar ler palavras novas em vez de chutar. Resultados estruturais (compreensão, fluência, escrita) acumulam ao longo dos programas de 12 semanas, em espiral.",
    },
    {
      q: "E depois da aula experimental — sou obrigado a contratar o programa?",
      a: "Não. A aula experimental é R$35, paga uma vez, sem vínculo. Você sai com um diagnóstico do seu filho. Se continuar, ótimo. Se não, também ótimo — o objetivo é você ter clareza sobre o que está acontecendo com a leitura dele.",
    },
    {
      q: "Vocês atendem fora de Goiânia?",
      a: "Sim — todas as aulas atuais são online, abertas para todo o Brasil. Aulas presenciais futuras (turmas maiores) acontecerão só em Goiânia, mas o programa online é o produto principal.",
    },
    {
      q: "Não consigo no horário que vocês oferecem — tem outras turmas?",
      a: "Sim. Como os grupos são pequenos (1 a 6 alunos), conseguimos abrir turmas em diferentes horários conforme a demanda. Mande mensagem no WhatsApp com sua disponibilidade.",
    },
  ],
} as const;

export const finalCta = {
  headline: "Pare de esperar a escola bilíngue resolver.",
  subhead: "Em 50 minutos você vê o método aplicado ao seu filho — por R$35.",
  cta: "Agendar aula experimental",
  trust: "Pagamento seguro via Kiwify · Cartão, Pix ou parcelado",
} as const;

export const footer = {
  about:
    "Noah's Phonics Ark Literacy Method — programa premium de literacia em inglês para crianças bilíngues brasileiras. Systematic Synthetic Phonics britânica. Online, ao vivo, em pequenos grupos.",
  contact: {
    city: "Goiânia, GO · Brasil",
    whatsapp: "+55 62 99154-9148",
    email: "mcste33@yahoo.ie",
  },
  legal: `© ${new Date().getFullYear()} Noah's Phonics Ark · Fundado por Stephen McCormack`,
} as const;
