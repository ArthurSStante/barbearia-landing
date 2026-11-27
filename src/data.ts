/*
 * CONTEÚDO EDITÁVEL DO SITE
 * Dados da barbearia (nome, WhatsApp, endereço), serviços e preços, fotos,
 * barbeiros, depoimentos, horários e redes sociais ficam aqui.
 * Os títulos e textos fixos de cada seção ficam no próprio componente, em src/components.
 */

import { unsplash } from "@/lib/unsplash";

// ---------- Tipos ----------

export type Imagem = {
  src: string;
  /** Descrição da foto para leitores de tela (obrigatória). */
  alt: string;
};

export type Endereco = {
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
};

export type Barbearia = {
  nome: string;
  slogan: string;
  descricao: string;
  /** Só dígitos: 55 (Brasil) + DDD + número. Usado nos links do WhatsApp. */
  whatsapp: string;
  /** Mesmo número, formatado para exibir na tela. */
  telefoneExibicao: string;
  endereco: Endereco;
  anoFundacao: number;
  /** Números de credibilidade exibidos no Hero. */
  clientesAtendidos: string;
  /** Nota média de 0 a 5, com vírgula (ex.: "4,9"). */
  avaliacao: string;
};

export type LinkMenu = {
  label: string;
  /** Deve ser igual ao id da seção (ex.: "#servicos" -> <section id="servicos">). */
  href: `#${string}`;
};

export type Servico = {
  id: string;
  nome: string;
  descricao: string;
  /** Preço em reais (número). A formatação "R$ 60,00" é feita na tela. */
  preco: number;
  /** Duração aproximada em minutos. */
  duracaoMin: number;
  destaque?: boolean;
};

export type Barbeiro = {
  nome: string;
  especialidade: string;
  bio: string;
  foto: Imagem;
};

export type Depoimento = {
  nome: string;
  texto: string;
  /** Nota de 1 a 5. */
  nota: 1 | 2 | 3 | 4 | 5;
  servico: string;
};

export type Horario = {
  dias: string;
  /** Ex.: "09h às 20h". Use null para dia fechado (a tela mostra "Fechado"). */
  horario: string | null;
};

export type RedeSocial = {
  nome: "Instagram" | "Facebook" | "TikTok";
  usuario: string;
  url: string;
};

// ---------- Dados da barbearia ----------

export const barbearia: Barbearia = {
  nome: "Barbearia Navalha",
  slogan: "Corte afiado, atendimento de primeira.",
  descricao:
    "Barbearia clássica com pegada moderna no coração de São Paulo. Corte, barba e aquele café enquanto você espera.",
  whatsapp: "5511999999999",
  telefoneExibicao: "(11) 99999-9999",
  endereco: {
    rua: "Rua Augusta, 2150",
    bairro: "Jardins",
    cidade: "São Paulo",
    uf: "SP",
    cep: "01412-100",
  },
  anoFundacao: 2016,
  clientesAtendidos: "+5 mil",
  avaliacao: "4,9",
};

// Endereço já formatado, montado a partir dos campos acima (não precisa editar aqui).
const { rua, bairro, cidade, uf, cep } = barbearia.endereco;
export const enderecoLinha1 = `${rua} – ${bairro}`;
export const enderecoLinha2 = `${cidade} – ${uf}, CEP ${cep}`;
export const enderecoCompleto = `${enderecoLinha1}, ${enderecoLinha2}`;

// Mapa incorporado (iframe) e link "Como chegar", gerados a partir do endereço.
export const mapaEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(enderecoCompleto)}&output=embed`;
export const mapaLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoCompleto)}`;

// ---------- Mensagens prontas do WhatsApp ----------

export const mensagens = {
  agendar: `Olá! Vim pelo site e gostaria de agendar um horário na ${barbearia.nome}.`,
  duvida: `Olá! Vim pelo site da ${barbearia.nome} e tenho uma dúvida.`,
  /** Mensagem usada no botão "Agendar" de cada card de serviço. */
  agendarServico: (servico: string) =>
    `Olá! Vim pelo site e gostaria de agendar o serviço "${servico}" na ${barbearia.nome}. Quais horários estão disponíveis?`,
};

// ---------- Menu ----------

export const linksMenu: LinkMenu[] = [
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Horários", href: "#horarios" },
];

// ---------- Imagens fixas ----------

export const imagemHero: Imagem = {
  src: unsplash("1585747860715-2ba37e788b70"),
  alt: "Interior de barbearia com parede de tijolos, espelhos iluminados e cadeiras de barbeiro de couro",
};

export const imagemSobre: Imagem = {
  src: unsplash("1512690459411-b9245aed614b"),
  alt: "Cadeira de barbeiro clássica de couro marrom em destaque",
};

// ---------- Serviços ----------

export const servicos: Servico[] = [
  {
    id: "corte",
    nome: "Corte masculino",
    descricao: "Corte na tesoura ou máquina, com lavagem e finalização.",
    preco: 60,
    duracaoMin: 40,
  },
  {
    id: "barba",
    nome: "Barba completa",
    descricao: "Modelagem com navalha, toalha quente e hidratação.",
    preco: 45,
    duracaoMin: 30,
  },
  {
    id: "corte-barba",
    nome: "Corte + barba",
    descricao: "O combo mais pedido da casa, com toalha quente.",
    preco: 95,
    duracaoMin: 70,
    destaque: true,
  },
  {
    id: "degrade",
    nome: "Degradê na navalha",
    descricao: "Fade com acabamento na navalha e desenho opcional.",
    preco: 70,
    duracaoMin: 50,
  },
  {
    id: "barboterapia",
    nome: "Barboterapia",
    descricao: "Ritual com óleos, vapor de ozônio e massagem facial.",
    preco: 65,
    duracaoMin: 40,
  },
  {
    id: "sobrancelha",
    nome: "Sobrancelha",
    descricao: "Limpeza e alinhamento na navalha ou pinça.",
    preco: 25,
    duracaoMin: 15,
  },
  {
    id: "pezinho",
    nome: "Pezinho",
    descricao: "Acabamento do contorno entre um corte e outro.",
    preco: 20,
    duracaoMin: 15,
  },
  {
    id: "platinado",
    nome: "Platinado / luzes",
    descricao: "Descoloração com tonalização. Inclui corte.",
    preco: 180,
    duracaoMin: 150,
  },
];

// ---------- Barbeiros ----------

export const barbeiros: Barbeiro[] = [
  {
    nome: "Rafael Moreira",
    especialidade: "Fundador · cortes clássicos",
    bio: "Mais de 12 anos de navalha. Especialista em cortes sociais e barbas tradicionais.",
    foto: {
      src: unsplash("1506794778202-cad84cf45f1d"),
      alt: "Retrato de Rafael Moreira, barbeiro de barba curta, vestindo suéter escuro",
    },
  },
  {
    nome: "Diego Santana",
    especialidade: "Degradê e desenhos",
    bio: "Referência em fade e freestyle. Transforma qualquer corte em assinatura.",
    foto: {
      src: unsplash("1507003211169-0a1dd7228f2d"),
      alt: "Retrato de Diego Santana, barbeiro sorridente de camiseta branca",
    },
  },
  {
    nome: "Lucas Andrade",
    especialidade: "Barba e coloração",
    bio: "Cuida de barbas com paciência de artesão e manda muito bem no platinado.",
    foto: {
      src: unsplash("1500648767791-00dcc994a43e"),
      alt: "Retrato de Lucas Andrade, barbeiro sorridente de camisa social e suéter",
    },
  },
];

// ---------- Galeria ----------

export const galeria: Imagem[] = [
  {
    src: unsplash("1567894340315-735d7c361db0"),
    alt: "Barbeiro finalizando corte degradê em cliente de cabelo crespo",
  },
  {
    src: unsplash("1599351431202-1e0f0137899a"),
    alt: "Barbeiro tatuado acertando o contorno da barba com navalha",
  },
  {
    src: unsplash("1622286342621-4bd786c2447c"),
    alt: "Corte texturizado com laterais em degradê sendo finalizado",
  },
  {
    src: unsplash("1647140655214-e4a2d914971f"),
    alt: "Barbeiro aparando o cabelo do cliente com tesoura e pente",
  },
  {
    src: unsplash("1503951914875-452162b0f3f1"),
    alt: "Cliente recostado na cadeira durante barbear com navalha em ambiente escuro",
  },
  {
    src: unsplash("1532710093739-9470acff878f"),
    alt: "Barba com espuma de barbear sendo preparada para a navalha",
  },
  {
    src: unsplash("1596728325488-58c87691e9af"),
    alt: "Barbeiro aparando a barba de cliente com máquina",
  },
  {
    src: unsplash("1605497788044-5a32c7078486"),
    alt: "Barbeiro de avental secando o cabelo de cliente sorridente após o corte",
  },
];

// ---------- Depoimentos ----------

export const depoimentos: Depoimento[] = [
  {
    nome: "Thiago R.",
    texto:
      "Melhor degradê que já fiz em São Paulo. Pontuais, ambiente top e o café é ótimo.",
    nota: 5,
    servico: "Degradê na navalha",
  },
  {
    nome: "Marcos V.",
    texto:
      "Agendei pelo WhatsApp em dois minutos. A barboterapia vale cada centavo.",
    nota: 5,
    servico: "Barboterapia",
  },
  {
    nome: "Felipe C.",
    texto:
      "Atendimento caprichado do começo ao fim. Virei cliente fixo do combo corte + barba.",
    nota: 5,
    servico: "Corte + barba",
  },
  {
    nome: "André L.",
    texto:
      "Levei meu filho e os dois saíram satisfeitos. Lugar organizado e barbeiros atenciosos.",
    nota: 4,
    servico: "Corte masculino",
  },
];

// ---------- Horários ----------

export const horarios: Horario[] = [
  { dias: "Segunda-feira", horario: null },
  { dias: "Terça a sexta", horario: "09h às 20h" },
  { dias: "Sábado", horario: "08h às 18h" },
  { dias: "Domingo", horario: null },
];

// ---------- Redes sociais ----------

export const redesSociais: RedeSocial[] = [
  {
    nome: "Instagram",
    usuario: "@barbearianavalha",
    url: "https://www.instagram.com/barbearianavalha",
  },
  {
    nome: "Facebook",
    usuario: "Barbearia Navalha",
    url: "https://www.facebook.com/barbearianavalha",
  },
  {
    nome: "TikTok",
    usuario: "@barbearianavalha",
    url: "https://www.tiktok.com/@barbearianavalha",
  },
];
