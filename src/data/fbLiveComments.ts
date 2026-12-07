export interface ThreadReplyItem {
  id: string;
  author: string;
  text: string;
  isMod?: boolean;
  delayMs: number;
  typingMs?: number;
  proofImage?: string;
  proofAmount?: string;
}

export interface LiveCommentThread {
  id: string;
  time: number;
  author: string;
  text: string;
  likes: number;
  threadReplies?: ThreadReplyItem[];
}

export interface RenderedReply {
  id: string;
  author: string;
  text: string;
  isMod?: boolean;
  isLead?: boolean;
  timeLabel: string;
  liked?: boolean;
  likes: number;
  proofImage?: string;
  proofAmount?: string;
  whatsappCta?: boolean;
}

export interface RenderedThread {
  id: string;
  author: string;
  text: string;
  isLead?: boolean;
  timeLabel: string;
  liked?: boolean;
  likes: number;
  replies: RenderedReply[];
  typingAuthor?: string;
}

export const PAGE_NAME = "Subway Surfers Pay";
export const PRODUCT_NAME = "Subway Surfers Pay";
export const WHATSAPP_SUPPORT_URL = "https://wa.me/244923000000";

export const COMPROVATIVOS: Array<{ image: string; amount: string }> = [
  { image: "/images/comprovativos/comprovativo-1.jpg", amount: "119.300,00 Kz" },
  { image: "/images/comprovativos/comprovativo-2.jpg", amount: "107.820,00 Kz" },
  { image: "/images/comprovativos/comprovativo-3.jpg", amount: "281.250,00 Kz" },
  { image: "/images/comprovativos/comprovativo-4.jpg", amount: "148.000,00 Kz" },
  { image: "/images/comprovativos/comprovativo-5.jpg", amount: "140.000,00 Kz" },
  { image: "/images/comprovativos/comprovativo-6.jpg", amount: "183.200,00 Kz" },
  { image: "/images/comprovativos/comprovativo-7.jpg", amount: "200.000,00 Kz" },
  { image: "/images/comprovativos/comprovativo-8.jpg", amount: "103.078,64 Kz" },
];

export const normalizeText = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export const isVerificationDoneComment = (text: string): boolean => {
  const normalized = normalizeText(text);
  return /(ja fiz|fiz a minha|conclui|acabei de fazer).*verificacao/.test(normalized);
};

export const slugifyName = (name: string): string =>
  normalizeText(name)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const AVATAR_PALETTE = [
  "#1877F2",
  "#42B72A",
  "#F02849",
  "#F7B125",
  "#8B5CF6",
  "#0EA5E9",
  "#EC4899",
  "#10B981",
  "#EA580C",
  "#6366F1",
];

export const getAvatarColor = (name: string): string => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
};

export const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "VS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const getFirstName = (fullName: string): string => {
  const clean = fullName.trim();
  if (!clean) return "Visitante";
  return clean.split(/\s+/)[0];
};

export const FALLBACK_COMMENTS: LiveCommentThread[] = [
  {
    id: "init-1",
    time: 0,
    author: "Mateus Ngola",
    text: "Boa noite família, alguém de Luanda já conseguiu liberar o levantamento hoje?",
    likes: 14,
    threadReplies: [
      {
        id: "init-1-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 2200,
        typingMs: 1800,
        text: "Boa noite @Mateus! Sim, vários levantamentos já foram libertados hoje via Express e IBAN. Assiste o vídeo até ao fim que o passo aparece logo a seguir.",
      },
    ],
  },
  {
    id: "init-2",
    time: 0,
    author: "Domingas Manuel",
    text: "Estou a assistir aqui de Benguela! O meu saldo apareceu bloqueado por segurança do BNA, vou ver a explicação toda.",
    likes: 9,
  },
  {
    id: "init-3",
    time: 0,
    author: "Kiala Sebastião",
    text: "Muito bem explicado até agora, parabéns pela transparência 👌",
    likes: 11,
  },
  {
    id: "t-1",
    time: 38,
    author: "Nádia Tchissola",
    text: "Pessoal, já fiz a minha verificação agora mesmo! Podem confirmar se o meu levantamento de 119.300 Kz já foi enviado?",
    likes: 18,
    threadReplies: [
      {
        id: "t-1-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 5200,
        typingMs: 3600,
        text: "Confirmado @Nádia! A tua verificação foi validada e o teu levantamento de 119.300,00 Kz acabou de ser processado com sucesso. Segue o comprovativo:",
        proofImage: "/images/comprovativos/comprovativo-1.jpg",
        proofAmount: "119.300,00 Kz",
      },
      {
        id: "t-1-r2",
        author: "Nádia Tchissola",
        delayMs: 6800,
        text: "Acabou de chegar a notificação aqui! O comprovativo bate certo e os 119.300 Kz já caíram na minha conta. Muito obrigada mesmo 🙏",
      },
      {
        id: "t-1-r3",
        author: "Edson Cassule",
        delayMs: 7500,
        text: "@Nádia demorou muito tempo entre fazer a verificação e o dinheiro cair?",
      },
      {
        id: "t-1-r4",
        author: "Nádia Tchissola",
        delayMs: 6800,
        text: "@Edson foi super rápido, não levou nem 3 minutos depois que concluí tudo direitinho.",
      },
    ],
  },
  {
    id: "t-2",
    time: 78,
    author: "Jéssica Baptista",
    text: "Acabei de fazer a verificação pelo telemóvel para o meu IBAN. Podem verificar se já entrou na fila?",
    likes: 15,
    threadReplies: [
      {
        id: "t-2-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 5200,
        typingMs: 3600,
        text: "Tudo certo @Jéssica! Transferência de 107.820,00 Kz concluída com sucesso para o teu IBAN:",
        proofImage: "/images/comprovativos/comprovativo-2.jpg",
        proofAmount: "107.820,00 Kz",
      },
      {
        id: "t-2-r2",
        author: "Jéssica Baptista",
        delayMs: 6800,
        text: "Confirmado! Já recebi o comprovativo e o valor já aparece no meu saldo. Estou muito feliz!",
      },
      {
        id: "t-2-r3",
        author: "Hélio Quissanga",
        delayMs: 7500,
        text: "Sinceramente eu tinha medo de burla, por isso ainda não concluí o meu... é mesmo seguro?",
      },
      {
        id: "t-2-r4",
        author: "Jéssica Baptista",
        delayMs: 6800,
        text: "@Hélio eu também fiquei de pé atrás no começo, mas segui passo a passo e o meu caiu certinho sem nenhum problema.",
      },
    ],
  },
  {
    id: "t-3",
    time: 120,
    author: "Benedito Pedro",
    text: "Boa noite equipa, concluí a verificação agora há pouco. Conseguem confirmar o meu levantamento por favor?",
    likes: 27,
    threadReplies: [
      {
        id: "t-3-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 5200,
        typingMs: 3600,
        text: "Boa noite @Benedito! A tua transferência IBAN de 281.250,00 Kz foi realizada com sucesso. Aqui está o teu comprovativo oficial:",
        proofImage: "/images/comprovativos/comprovativo-3.jpg",
        proofAmount: "281.250,00 Kz",
      },
      {
        id: "t-3-r2",
        author: "Benedito Pedro",
        delayMs: 6800,
        text: "Eeeh! Chegou mesmo os 281.250,00 Kz na conta! Obrigado pela seriedade e rapidez!",
      },
      {
        id: "t-3-r3",
        author: "Lukénia Domingos",
        delayMs: 7500,
        text: "@Benedito aceita qualquer banco de Angola? Eu uso BAI e a minha irmã usa BFA.",
      },
      {
        id: "t-3-r4",
        author: "Benedito Pedro",
        delayMs: 6800,
        text: "@Lukénia aceita sim, qualquer banco angolano com IBAN ou Multicaixa Express funciona na hora.",
      },
    ],
  },
  {
    id: "t-4",
    time: 162,
    author: "Valter Mendes",
    text: "Já fiz a minha verificação aqui também! Aguardo confirmação do envio dos 148.000 Kz.",
    likes: 16,
    threadReplies: [
      {
        id: "t-4-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 5200,
        typingMs: 3600,
        text: "Verificação aprovada @Valter! O envio de 148.000,00 Kz já foi libertado. Confere o comprovativo:",
        proofImage: "/images/comprovativos/comprovativo-4.jpg",
        proofAmount: "148.000,00 Kz",
      },
      {
        id: "t-4-r2",
        author: "Valter Mendes",
        delayMs: 6800,
        text: "Recebido com sucesso! O comprovativo chegou e os 148.000 Kz já estão disponíveis no banco.",
      },
      {
        id: "t-4-r3",
        author: "Rosa Chitunda",
        delayMs: 7500,
        text: "Dá para fazer tudo pelo telemóvel mesmo ou precisa ir ao computador?",
      },
      {
        id: "t-4-r4",
        author: "Valter Mendes",
        delayMs: 6800,
        text: "@Rosa fiz tudo pelo meu próprio telefone em menos de 5 minutos, bem simples.",
      },
    ],
  },
  {
    id: "t-5",
    time: 205,
    author: "Fábio Lukeba",
    text: "Acabei de fazer a verificação! Alguém da moderação pode confirmar se o meu já saiu?",
    likes: 19,
    threadReplies: [
      {
        id: "t-5-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 5200,
        typingMs: 3600,
        text: "Olá @Fábio! Sim, o teu pagamento de 140.000,00 Kz acabou de ser concluído com custo isento:",
        proofImage: "/images/comprovativos/comprovativo-5.jpg",
        proofAmount: "140.000,00 Kz",
      },
      {
        id: "t-5-r2",
        author: "Fábio Lukeba",
        delayMs: 6800,
        text: "Confirmadíssimo! Os 140.000,00 Kz acabaram de entrar na minha conta, obrigado!",
      },
      {
        id: "t-5-r3",
        author: "Cláudia Zamba",
        delayMs: 7500,
        text: "Depois dessa verificação pedem mais alguma taxa escondida ou já cai logo?",
      },
      {
        id: "t-5-r4",
        author: "Fábio Lukeba",
        delayMs: 6800,
        text: "@Cláudia nada de taxa extra depois, como viste no comprovativo o custo é isento e o valor cai completo.",
      },
    ],
  },
  {
    id: "t-6",
    time: 248,
    author: "Diogo Kavungo",
    text: "Boa noite, já fiz a verificação dos meus dados agora mesmo. Podem validar aqui por favor?",
    likes: 21,
    threadReplies: [
      {
        id: "t-6-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 5200,
        typingMs: 3600,
        text: "Confirmado @Diogo! Transferência de 183.200,00 Kz executada e comprovativo emitido:",
        proofImage: "/images/comprovativos/comprovativo-6.jpg",
        proofAmount: "183.200,00 Kz",
      },
      {
        id: "t-6-r2",
        author: "Diogo Kavungo",
        delayMs: 6800,
        text: "Maravilha! Comprovativo batido e o saldo de 183.200,00 Kz já está na conta aqui no Huambo 🙌",
      },
      {
        id: "t-6-r3",
        author: "Eunice Bumba",
        delayMs: 7500,
        text: "Funciona mesmo em outras províncias fora de Luanda? Eu estou em Benguela.",
      },
      {
        id: "t-6-r4",
        author: "Diogo Kavungo",
        delayMs: 6800,
        text: "@Eunice funciona sim em qualquer província! Eu estou no Huambo e recebi normalmente.",
      },
    ],
  },
  {
    id: "t-7",
    time: 292,
    author: "Gelson Tavares",
    text: "Concluí a verificação há instantes! Conseguem verificar o meu saque de 200.000 Kz?",
    likes: 24,
    threadReplies: [
      {
        id: "t-7-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 5200,
        typingMs: 3600,
        text: "Excelente @Gelson! O teu levantamento de 200.000,00 Kz foi aprovado e transferido agora mesmo:",
        proofImage: "/images/comprovativos/comprovativo-7.jpg",
        proofAmount: "200.000,00 Kz",
      },
      {
        id: "t-7-r2",
        author: "Gelson Tavares",
        delayMs: 6800,
        text: "Já está na mão! Os 200.000,00 Kz entraram direitinho, obrigado pela atenção!",
      },
      {
        id: "t-7-r3",
        author: "Ilda Massango",
        delayMs: 7500,
        text: "E dá para usar o saldo logo na hora ou fica retido alguns dias?",
      },
      {
        id: "t-7-r4",
        author: "Gelson Tavares",
        delayMs: 6800,
        text: "@Ilda fica disponível imediatamente, já até fiz um pagamento no Multicaixa Express agora mesmo.",
      },
    ],
  },
  {
    id: "t-8",
    time: 335,
    author: "Nuno Catumbela",
    text: "Já fiz a minha verificação agora mesmo, podem confirmar se o valor foi enviado?",
    likes: 17,
    threadReplies: [
      {
        id: "t-8-r1",
        author: PAGE_NAME,
        isMod: true,
        delayMs: 5200,
        typingMs: 3600,
        text: "Tudo validado @Nuno! Levantamento de 103.078,64 Kz concluído com sucesso. Segue o comprovativo:",
        proofImage: "/images/comprovativos/comprovativo-8.jpg",
        proofAmount: "103.078,64 Kz",
      },
      {
        id: "t-8-r2",
        author: "Nuno Catumbela",
        delayMs: 6800,
        text: "Confirmado aqui! O comprovativo chegou e os 103.078,64 Kz já caíram na conta. Recomendo demais!",
      },
      {
        id: "t-8-r3",
        author: "Sónia Kaputo",
        delayMs: 7500,
        text: "Será que posso deixar para fazer amanhã ou é melhor garantir logo hoje?",
      },
      {
        id: "t-8-r4",
        author: "Nuno Catumbela",
        delayMs: 6800,
        text: "@Sónia faz logo agora enquanto a tua sessão e a chave do BNA estão abertas, é muito rápido.",
      },
    ],
  },
];
