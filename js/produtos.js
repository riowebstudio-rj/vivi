/*
  Dados das bolsas. Edite só este arquivo.

  - colecao: "pura-cor" ou "mulheres". Vazio não aparece no site.
  - preco: número em reais (ex.: 189.9) ou null. null mostra "Consulte o valor"
    e o botão vira "Perguntar no WhatsApp". Com preço, o botão é "Colocar na sacola".
  - descricao: texto livre. Vazio não aparece no site.
  - fotos: arquivos em assets/produtos/. A primeira é a capa do card.
  - visual: descreve a bolsa para quem usa leitor de tela (texto alternativo das fotos).
  - disponivel: false mostra "Sob encomenda".
  - linkPagamento: reservado para um link do Mercado Pago no futuro. Ainda sem uso no site.

  Os nomes são provisórios, para a Vivi aprovar.
*/

const WHATSAPP = "5521968348098"; // número da Vivi, só dígitos, com 55 e DDD
const INSTAGRAM = "https://instagram.com/vianeviatelie_";

const produtos = [
  {
    id: "concha",
    colecao: "pura-cor",
    nome: "Bolsa Concha", // TODO: nome provisório
    preco: null, // TODO: preço
    descricao: "",
    visual: "bolsa pequena em crochê azul-claro em formato de concha, com estrelas-do-mar douradas e pérolas",
    fotos: ["concha-1.webp", "concha-2.webp", "concha-3.webp", "concha-4.webp", "concha-5.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "franja-vermelha",
    colecao: "pura-cor",
    nome: "Bolsa Franja Vermelha com argola",
    preco: null,
    descricao: "",
    visual: "bolsa de franjas vermelhas presa a uma argola dourada",
    fotos: ["franja-vermelha-1.webp", "franja-vermelha-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "franja-dourada",
    colecao: "pura-cor",
    nome: "Bolsa Franja Dourada com alça de contas",
    preco: null,
    descricao: "",
    visual: "bolsa de franjas douradas com alça de contas cor de creme",
    fotos: ["franja-dourada-1.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "vertical-bege",
    colecao: "mulheres",
    nome: "Bolsa Vertical Bege com borla",
    preco: null,
    descricao: "",
    visual: "bolsa vertical em crochê bege com tampa e borla",
    fotos: ["vertical-bege-1.webp", "vertical-bege-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "vertical-mostarda",
    colecao: "mulheres",
    nome: "Bolsa Vertical Mostarda com borla",
    preco: null,
    descricao: "",
    visual: "bolsa vertical em crochê mostarda com tampa e borla",
    fotos: ["vertical-mostarda-1.webp", "vertical-mostarda-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "saco-preto",
    colecao: "pura-cor",
    nome: "Bolsa Saco Preta com pedrarias",
    preco: null,
    descricao: "",
    visual: "bolsa saco em crochê preto com pedrarias e alça longa",
    fotos: ["saco-preto-1.webp", "saco-preto-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "saco-cinza",
    colecao: "pura-cor",
    nome: "Bolsa Saco Cinza com alça longa",
    preco: null,
    descricao: "",
    visual: "bolsa saco em crochê cinza com alça longa",
    fotos: ["saco-cinza-1.webp", "saco-cinza-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "saco-laranja",
    colecao: "", // TODO: confirmar a coleção com a Vivi
    nome: "Bolsa Laranja franzida",
    preco: null,
    descricao: "",
    visual: "bolsa franzida em crochê laranja",
    fotos: ["saco-laranja-1.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "canelada-caramelo",
    colecao: "mulheres",
    nome: "Bolsa Canelada Caramelo",
    preco: null,
    descricao: "",
    visual: "bolsa canelada em crochê caramelo com alça de mão",
    fotos: ["canelada-caramelo-1.webp", "canelada-caramelo-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "canelada-creme",
    colecao: "mulheres",
    nome: "Bolsa Canelada Creme",
    preco: null,
    descricao: "",
    visual: "bolsa canelada em crochê creme com alça de mão",
    fotos: ["canelada-creme-1.webp", "canelada-creme-2.webp", "canelada-creme-3.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "canelada-pink",
    colecao: "mulheres",
    nome: "Bolsa Canelada Pink com borla",
    preco: null,
    descricao: "",
    visual: "bolsa canelada em crochê pink com borla",
    fotos: ["canelada-pink-1.webp", "canelada-pink-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "canelada-amarela",
    colecao: "mulheres",
    nome: "Bolsa Canelada Amarela",
    preco: null,
    descricao: "",
    visual: "bolsa canelada em crochê amarelo com alça de mão",
    fotos: ["canelada-amarela-1.webp", "canelada-amarela-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "tote-vermelha",
    colecao: "", // TODO: confirmar a coleção com a Vivi
    nome: "Bolsa Tote Vermelha vazada",
    preco: null,
    descricao: "",
    visual: "bolsa tote em crochê vermelho com ponto vazado e borla",
    fotos: ["tote-vermelha-1.webp", "tote-vermelha-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "azul-madeira",
    colecao: "", // TODO: confirmar a coleção com a Vivi
    nome: "Bolsa Azul Marinho com alça de madeira",
    preco: null,
    descricao: "",
    visual: "bolsa em crochê azul-marinho com alças redondas de madeira e borla",
    fotos: ["azul-madeira-1.webp", "azul-madeira-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "amarela-madeira",
    colecao: "mulheres",
    nome: "Bolsa Amarela com alça de madeira",
    preco: null,
    descricao: "",
    visual: "bolsa em crochê amarelo com alças de madeira e borla",
    fotos: ["amarela-madeira-1.webp", "amarela-madeira-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "multicolor",
    colecao: "pura-cor",
    nome: "Bolsa Hobo Multicolor",
    preco: null,
    descricao: "",
    visual: "bolsa hobo em crochê com fio multicolorido",
    fotos: ["multicolor-1.webp", "multicolor-2.webp", "multicolor-3.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "verde-branca",
    colecao: "pura-cor",
    nome: "Bolsa Verde e Branca com franjas",
    preco: null,
    descricao: "",
    visual: "bolsa em crochê verde e branco com franjas na alça",
    fotos: ["verde-branca-1.webp", "verde-branca-2.webp"],
    disponivel: true,
    linkPagamento: ""
  },
  {
    id: "azul-branca",
    colecao: "pura-cor",
    nome: "Bolsa Azul e Branca",
    preco: null,
    descricao: "",
    visual: "bolsa em crochê azul e branco com alça trançada",
    fotos: ["azul-branca-1.webp"],
    disponivel: true,
    linkPagamento: ""
  }
];
