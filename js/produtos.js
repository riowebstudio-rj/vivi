/*
  Dados das bolsas. Edite só este arquivo.

  - colecao: "pura-cor" ou "mulheres".
  - preco: número em reais, com ponto (ex.: 189.9), ou null. null mostra "Consulte o valor"
    e o botão vira "Perguntar no WhatsApp". Com preço, o botão é "Colocar na sacola".
  - descricao: texto livre, com as palavras da Vivi. Vazio não aparece no site.
  - detalhes: lista de "Rótulo": "valor" que aparece no detalhe da bolsa.
  - fotos: arquivos em assets/produtos/. A primeira é a capa do card e precisa
    também da versão menor, com -480 no nome (ex.: azura-1-480.webp).
  - visual: descreve a bolsa para quem usa leitor de tela (texto alternativo das fotos).
  - sobEncomenda: true mostra "Feita sob encomenda" no detalhe.
  - ativo: false esconde a bolsa do site inteiro. Sem este campo, ela aparece.
  - linkPagamento: reservado para um link do Mercado Pago no futuro. Ainda sem uso no site.

  Nomes, preços e textos vêm dos catálogos "Pura Cor" e "Mulheres da Minha Vida".
*/

const WHATSAPP = "5521968348098"; // número da Vivi, só dígitos, com 55 e DDD
const INSTAGRAM = "https://instagram.com/vianeviatelie_";

const produtos = [
  {
    id: "azura",
    nome: "Azura",
    colecao: "pura-cor",
    preco: 175.98,
    descricao: "A alça de macramê acompanha a curva da bolsa em azul e branco.",
    detalhes: {
      "Cor": "Azul e branco",
      "Material": "Fio de malha premium Fischer",
      "Fechamento": "Ímã"
    },
    visual: "bolsa em crochê azul e branco com alça trançada",
    fotos: ["azura-1.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "iris",
    nome: "Íris",
    colecao: "pura-cor",
    preco: 275,
    descricao: "Listras multicoloridas percorrem o corpo da bolsa e as alças.",
    detalhes: {
      "Cor": "Colorida",
      "Material": "Fio de malha premium Fischer",
      "Fechamento": "Ímã"
    },
    visual: "bolsa hobo em crochê com fio multicolorido",
    fotos: ["iris-1.webp", "iris-2.webp", "iris-3.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "siena",
    nome: "Siena",
    colecao: "pura-cor",
    preco: 250,
    descricao: "A alça clara contrasta com as franjas que cobrem a frente da bolsa.",
    detalhes: {
      "Cor": "Colorida", // TODO: confirmar com a Vivi (a bolsa da foto é dourada)
      "Material": "Fio de malha premium Fischer",
      "Fechamento": "Ímã"
    },
    visual: "bolsa de franjas douradas com alça de contas cor de creme",
    fotos: ["siena-1.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "luna",
    nome: "Luna",
    colecao: "pura-cor",
    preco: 175.8,
    descricao: "O cordão ajusta a abertura e forma pregas no corpo da bolsa.",
    detalhes: {
      "Cor": "Rose", // TODO: confirmar com a Vivi (a bolsa da foto é cinza)
      "Material": "Fio náutico",
      "Fechamento": "Ímã"
    },
    visual: "bolsa saco em crochê cinza com alça longa",
    fotos: ["luna-1.webp", "luna-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "onix",
    nome: "Ônix",
    colecao: "pura-cor",
    preco: 155.9,
    descricao: "O preto destaca a textura dos pontos e o contorno da alça curta.",
    detalhes: {
      "Cor": "Preta",
      "Material": "Fio barroco",
      "Fechamento": "Sacola" // TODO: confirmar com a Vivi (está assim no catálogo)
    },
    visual: "bolsa saco em crochê preto com pedrarias e alça longa",
    fotos: ["onix-1.webp", "onix-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "shell-azul-cielo",
    nome: "Shell Azul Cielo",
    colecao: "pura-cor",
    preco: 298.99,
    descricao: "Conchas e estrelas-do-mar enfeitam a frente arredondada da bolsa.",
    detalhes: {
      "Cor": "Azul Cielo",
      "Material": "Fio barroco",
      "Fechamento": "Pérola" // TODO: confirmar com a Vivi
    },
    visual: "bolsa pequena em crochê azul-claro em formato de concha, com estrelas-do-mar douradas e pérolas",
    fotos: ["shell-azul-cielo-1.webp", "shell-azul-cielo-2.webp", "shell-azul-cielo-3.webp", "shell-azul-cielo-4.webp", "shell-azul-cielo-5.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "shell-cru",
    nome: "Shell Cru",
    colecao: "pura-cor",
    preco: 298.99,
    descricao: "Conchas e estrelas-do-mar enfeitam a frente arredondada da bolsa.",
    detalhes: {
      "Cor": "Cru",
      "Material": "Fio barroco",
      "Fechamento": "Pérola" // TODO: confirmar com a Vivi
    },
    visual: "bolsa pequena em crochê cru em formato de concha, com estrelas-do-mar douradas e pérolas",
    fotos: ["shell-cru-1.webp", "shell-cru-2.webp", "shell-cru-3.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "jade",
    nome: "Jade",
    colecao: "pura-cor",
    preco: 165,
    descricao: "O verde e o branco se alternam no corpo da bolsa e na alça curta.",
    detalhes: {
      "Cor": "Verde e branco",
      "Material": "Fio de malha premium Fischer",
      "Fechamento": "Ímã"
    },
    visual: "bolsa em crochê verde e branco com franjas na alça",
    fotos: ["jade-1.webp", "jade-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "brasa",
    nome: "Brasa",
    colecao: "pura-cor",
    preco: 250,
    descricao: "Os fios vermelhos lembram brasa de fogo, com um toque dourado na alça.",
    detalhes: {
      "Cor": "Vermelha",
      "Material": "Fio Poli premium Fischer",
      "Fechamento": "Ímã"
    },
    visual: "bolsa de franjas vermelhas presa a uma argola dourada",
    fotos: ["brasa-1.webp", "brasa-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "christiani",
    nome: "Christiani",
    colecao: "mulheres",
    preco: 142.25,
    descricao: "Na Christiani, a alça de madeira emoldura os pontos em amarelo-ovo. O pingente lateral acompanha o movimento da bolsa.",
    detalhes: {
      "Cor": "Amarelo Gema",
      "Material": "Fio de tecido residual",
      "Fechamento": "Ímã",
      "Alça": "Madeira"
    },
    visual: "bolsa em crochê amarelo com alça de madeira e borla",
    fotos: ["christiani-1.webp", "christiani-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "cecilia",
    nome: "Cecília",
    colecao: "mulheres",
    preco: 105,
    descricao: "Dediquei a Cecília à minha avó. Os detalhes delicados e as linhas clássicas da bolsa me lembram sua gentileza e sabedoria.",
    detalhes: {
      "Cor": "Rosa Escuro",
      "Material": "Fio de tecido premium",
      "Fechamento": "Ímã",
      "Alça": "Crochê"
    },
    visual: "bolsa canelada em crochê pink com borla",
    fotos: ["cecilia-1.webp", "cecilia-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "monica",
    nome: "Mônica",
    colecao: "mulheres",
    preco: 112.5,
    descricao: "O formato alongado e a alça curta da Mônica traduzem o jeito ousado e independente da minha tia.",
    detalhes: {
      "Cor": "Areia",
      "Material": "Fio náutico",
      "Fechamento": "Ímã"
    },
    visual: "bolsa vertical em crochê bege com tampa e borla",
    fotos: ["monica-1.webp", "monica-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "adriana",
    nome: "Adriana",
    colecao: "mulheres",
    preco: 120,
    descricao: "Minha madrinha inspirou a Adriana. A elegância dela está nas linhas simples da bolsa, e o amarelo vivo me lembra sua presença constante.",
    detalhes: {
      "Cor": "Amarelo Ovo",
      "Material": "Fio de tecido residual",
      "Fechamento": "Ímã",
      "Alça": "Crochê"
    },
    visual: "bolsa canelada em crochê amarelo com alça de mão",
    fotos: ["adriana-1.webp", "adriana-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "vanessa",
    nome: "Vanessa",
    colecao: "mulheres",
    preco: 100,
    descricao: "Minha tia Vanessa é vibrante e prática. Para homenageá-la, escolhi uma bolsa espaçosa em tom de âmbar.",
    detalhes: {
      "Cor": "Âmbar",
      "Material": "Fio náutico",
      "Fechamento": "Ímã"
    },
    visual: "bolsa vertical em crochê mostarda com tampa e borla",
    fotos: ["vanessa-1.webp", "vanessa-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "marly",
    nome: "Marly",
    colecao: "mulheres",
    preco: 90,
    descricao: "A Marly é uma homenagem à minha avó. Os pontos em relevo e o tom de areia me lembram o aconchego que eu sentia ao lado dela.",
    detalhes: {
      "Cor": "Areia",
      "Material": "Fio náutico",
      "Fechamento": "Ímã"
    },
    visual: "bolsa canelada em crochê creme com alça de mão",
    fotos: ["marly-1.webp", "marly-2.webp", "marly-3.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "patricia",
    nome: "Patrícia",
    colecao: "mulheres",
    preco: 120,
    descricao: "A Patrícia leva o nome da minha tia. A forma bem definida e a alça arredondada são minha maneira de representar sua força e determinação.",
    detalhes: {
      "Cor": "Âmbar",
      "Material": "Fio náutico",
      "Fechamento": "Ímã"
    },
    visual: "bolsa canelada em crochê caramelo com alça de mão",
    fotos: ["patricia-1.webp", "patricia-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "saco-laranja",
    ativo: false, // TODO: não está nos catálogos, confirmar com a Vivi
    colecao: "", // TODO: confirmar a coleção com a Vivi
    nome: "Bolsa Laranja franzida",
    preco: null,
    descricao: "",
    visual: "bolsa franzida em crochê laranja",
    fotos: ["saco-laranja-1.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "tote-vermelha",
    ativo: false, // TODO: não está nos catálogos, confirmar com a Vivi
    colecao: "", // TODO: confirmar a coleção com a Vivi
    nome: "Bolsa Tote Vermelha vazada",
    preco: null,
    descricao: "",
    visual: "bolsa tote em crochê vermelho com ponto vazado e borla",
    fotos: ["tote-vermelha-1.webp", "tote-vermelha-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  },
  {
    id: "azul-madeira",
    ativo: false, // TODO: não está nos catálogos, confirmar com a Vivi
    colecao: "", // TODO: confirmar a coleção com a Vivi
    nome: "Bolsa Azul Marinho com alça de madeira",
    preco: null,
    descricao: "",
    visual: "bolsa em crochê azul-marinho com alças redondas de madeira e borla",
    fotos: ["azul-madeira-1.webp", "azul-madeira-2.webp"],
    sobEncomenda: true,
    linkPagamento: ""
  }
];
