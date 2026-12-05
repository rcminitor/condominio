// =====================================================================
// DADOS DO APP DO CONDOMÍNIO
// Para atualizar o app, edite SÓ ESTE ARQUIVO no GitHub e salve (Commit).
// Em 1 a 2 minutos o site mostra a mudança para todos.
//
// status das etapas: "pendente", "andamento" ou "feito"
// situacao: "em dia" ou "atrasado" (use quando não souber a data do último serviço)
// futuro: true = aparece em "Para o futuro" (serviço sem prazo fixo)
// escolhido: posição do orçamento escolhido (0 = primeiro, 1 = segundo...)
//            -1 = nenhum escolhido ainda
// autorizacoes: resposta de cada apartamento no WhatsApp:
//   "sim" = autorizou, "nao" = não autorizou. Quem não está na lista aparece como "aguardando".
//   ex.: { "101": "sim", "203": "nao" }
// contatos: tels = telefones; whatsapp = número do WhatsApp (opcional)
// documentos: arquivos anexados (coloque o PDF na pasta documentos/ do repositório)
//   ex.: [{ nome: "Autorizações dos moradores", arquivo: "documentos/extintores-autorizacoes.pdf" }]
// Não coloque nomes nem telefones de moradores aqui nem nos documentos: o site é público.
// =====================================================================

// Cria um serviço novo já com as etapas padrão.
function novo(id, nome, resumo, periodicidade, ultima, notas, situacao) {
  return {
    id: id, nome: nome, resumo: resumo,
    periodicidade: periodicidade, ultima: ultima, situacao: situacao || "atrasado",
    etapas: [
      { nome: "Levantar 3 orçamentos", status: "pendente" },
      { nome: "Autorização dos moradores pelo WhatsApp", status: "pendente" },
      { nome: "Cobrança no boleto do condomínio (administração)", status: "pendente" },
      { nome: "Executar o serviço", status: "pendente" }
    ],
    orcamentos: [], escolhido: -1, autorizacoes: {}, documentos: [],
    contatos: [], notas: notas || []
  };
}

window.DADOS = {
  condominio: "Nosso Prédio",
  atualizado: "05/12/2026",

  // Número do WhatsApp do síndico (só números, com 55 e DDD), ex.: "5585999999999".
  // Deixe "" para o morador escolher o grupo na hora de enviar.
  whatsappSindico: "",

  andares: [
    { nome: "Térreo", aptos: ["101", "102", "103", "104"] },
    { nome: "1º andar", aptos: ["201", "202", "203", "204"] },
    { nome: "2º andar", aptos: ["301", "302", "303", "304"] },
    { nome: "3º andar", aptos: ["401", "402", "403", "404"] }
  ],

  // Telefones de emergência (aparecem na tela inicial).
  emergencia: [
    { nome: "Bombeiros", tel: "193" },
    { nome: "SAMU", tel: "192" },
    { nome: "Polícia", tel: "190" }
  ],

  // Avisos aparecem na tela inicial (o mais novo primeiro).
  avisos: [
    {
      data: "05/12/2026",
      texto: "Começamos a organizar a recarga dos extintores. A previsão é de R$ 43 a R$ 47 por apartamento. Veja os detalhes no app."
    }
  ],

  projetos: [
    {
      id: "extintores",
      periodicidade: 12, // meses entre um serviço e outro (0 = sem prazo fixo)
      ultima: "",        // data do último serviço, ex.: "15/01/2026"
      situacao: "atrasado",
      nome: "Recarga dos extintores",
      resumo: "8 extintores: 4 de pó ABC e 4 de CO₂ (2 por andar).",
      etapas: [
        { nome: "Levantar 3 orçamentos", status: "andamento" },
        { nome: "Autorização dos moradores pelo WhatsApp", status: "pendente" },
        { nome: "Cobrança no boleto do condomínio (administração)", status: "pendente" },
        { nome: "Empresa retira e recarrega (por partes)", status: "pendente" },
        { nome: "Extintores de volta, com etiqueta nova", status: "pendente" }
      ],
      orcamentos: [
        { empresa: "Brisa Extintores (Ramos de Brito)", valor: 694.40, tipo: "previsão",
          detalhe: "Pó ABC R$ 80 (TJCE, 2026) + CO₂ R$ 93,60 (média TJCE, 2023)" },
        { empresa: "Média de 3 empresas de Fortaleza", valor: 735.72, tipo: "previsão",
          detalhe: "Pó ABC R$ 90,33 + CO₂ R$ 93,60 (mapa de preços TJCE, 2023)" },
        { empresa: "Ceará Extintores", valor: 752.00, tipo: "previsão",
          detalhe: "CO₂ R$ 128 + pó R$ 60 (contrato CONAB, 2023; preço do pó BC)" }
      ],
      escolhido: -1,
      autorizacoes: {},
      documentos: [],
      contatos: [
        { nome: "Ceará Extintores", info: "R. Maria José Teixeira, 706 – Quintino Cunha",
          tels: ["(85) 3235-1459", "(85) 99852-0016"] },
        { nome: "Fontal Extintores", info: "R. Dona Mendinha, 999 – Álvaro Weyne · seg a sex, 7h30–17h30",
          tels: ["(85) 3038-1010", "(85) 98887-0340"], whatsapp: "(85) 98887-0340", site: "https://fontalextintores.com.br/" },
        { nome: "Extinfogo", info: "Av. Alberto Craveiro, 1153 – Boa Vista",
          tels: ["(85) 3295-2020", "(85) 98685-3083"], site: "https://extinfogo.com.br/" },
        { nome: "Ceforse", info: "Centro",
          tels: ["(85) 3045-9957", "(85) 98967-7803"], whatsapp: "(85) 98967-7803", site: "https://ceforse.com.br/" },
        { nome: "Ultratec Extintores", info: "Busca e entrega em Fortaleza e região",
          tels: ["(85) 3235-8310"], site: "https://www.ultratecextintores.com.br/" },
        { nome: "Fortaleza Extintores", info: "Vila Velha",
          tels: ["(85) 3282-5790"] },
        { nome: "Barreto Extintores", info: "Caucaia · empresa da etiqueta atual do CO₂",
          tels: ["(85) 3237-1038", "(85) 3237-0043"] }
      ],
      notas: [
        "Os valores são previsões, baseadas em preços que empresas de Fortaleza cobraram de órgãos públicos. Para 8 extintores pode sair um pouco mais caro.",
        "Pó ABC: recarga anual. CO₂: teste hidrostático a cada 5 anos. A empresa deve ter registro no Inmetro.",
        "Sem recarga, o condomínio pode levar multa e até interdição do Corpo de Bombeiros (Lei estadual 13.556/2004; Portaria CBMCE 618/2025)."
      ]
    },
    novo("bombas", "Conserto das bombas d'água", "Revisão e conserto das bombas que enchem a caixa.", 12, ""),
    novo("caixa", "Limpeza da caixa d'água", "Limpeza e desinfecção da caixa d'água.", 6, "",
      ["Recomendação comum: limpar a cada 6 meses.", "Avisar os moradores do horário em que a água vai faltar."]),
    Object.assign(novo("pintura", "Pintura", "Pintura das áreas comuns e fachada.", 60, "", [], "em dia"), { etapas: [] }),
    novo("portao", "Portão", "Manutenção do portão e do motor.", 12, ""),
    Object.assign(novo("comunicacoes", "Interfone e antena", "Interfone, antena coletiva e cabos. Sem prazo fixo: fazer quando precisar.", 0, ""), { futuro: true }),
    novo("dedetizacao", "Dedetização", "Controle de insetos e ratos nas áreas comuns.", 6, ""),
    novo("eletrica", "Iluminação e parte elétrica", "Lâmpadas, quadro de luz e luz de emergência.", 12, ""),
    novo("telhado", "Telhado e calhas", "Limpeza de calhas e revisão do telhado.", 12, "",
      ["Melhor fazer antes da quadra chuvosa (fevereiro a maio)."])
  ]
};
