/* ===== CONFIGURAÇÃO — edite só este arquivo ===== */
const BEGINE = {
  ip: "play.beginesmp.com",                   // TROQUE pelo IP real
  discord: "https://discord.gg/SEU-CONVITE",  // TROQUE pelo convite real
  logo: "img/logo.svg",                       // troque o arquivo em /img (png, svg, jpg)
  heroImage: "",                              // ex.: "img/fundo.jpg" (opcional, fundo da página inicial)
  // URL de uma API sua que devolva JSON: [{"name":"Steve","value":1234}, ...]
  // Vazio = o ranking mostra aviso de "indisponível" (nada é inventado).
  rankingApi: "",
  vips: [
    { name: "EMBER",    price: "R$ 9,90",  perks: ["Tag EMBER no chat e tab", "Kit diário EMBER", "Acesso a /home extra"] },
    { name: "NOVA",     price: "R$ 19,90", perks: ["Tudo do EMBER", "Kit semanal NOVA", "Cor personalizada no chat"] },
    { name: "PHANTOM",  price: "R$ 29,90", perks: ["Tudo do NOVA", "Fila prioritária", "Partículas exclusivas"], featured: true },
    { name: "OVERLORD", price: "R$ 44,90", perks: ["Tudo do PHANTOM", "Kit mensal OVERLORD", "Mais homes e warps"] },
    { name: "BEGINE",   price: "R$ 59,90", perks: ["Tudo do OVERLORD", "Benefícios exclusivos BEGINE", "Suporte prioritário"] }
  ],
  // Preço vazio ("") exibe "Valor no Discord". Ex.: price: "R$ 4,90"
  gems: [
    { amount: 500, price: "" }, { amount: 1200, price: "" },
    { amount: 2600, price: "" }, { amount: 5500, price: "" }
  ]
};
