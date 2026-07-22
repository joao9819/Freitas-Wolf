/* ==========================================================================
   Clínica Freitas & Wolf — Dados editáveis do site
   --------------------------------------------------------------------------
   Este arquivo guarda TODO o conteúdo editável. Você pode abrir no Bloco de
   Notas, trocar os textos entre aspas e salvar. Não apague vírgulas nem
   chaves { }.  Depois de editar, atualize a página com Ctrl + F5.

   IMPORTANTE (regras do CFO): não coloque preços, promoções nem promessas
   de resultado. Mantenha os nomes dos tratamentos como estão (nomenclatura
   correta). Veja o README.md antes de publicar.
   ========================================================================== */
(function () {
  "use strict";

  window.__FREITASWOLF__ = {

    /* -------------------- Marca / contato -------------------- */
    brand: {
      name: "Clínica Freitas & Wolf",
      tagline: "Odontologia com técnica e acolhimento.",
      kicker: "Implantes · Lentes de contato dental · Harmonização orofacial — Ribeirão Preto",
      googleRating: "5,0",
      googleReviews: "73",
      googleUrl: "https://www.google.com/search?q=Cl%C3%ADnica+Freitas+%26+Wolf+Ribeir%C3%A3o+Preto",
      cidade: "Ribeirão Preto / SP",
      bairro: "Alto da Boa Vista",
      sideLabel: "RIBEIRÃO PRETO · ALTO DA BOA VISTA",

      /* WhatsApp — para trocar o número, altere aqui E no index.html */
      whatsappDisplay: "(16) 98118-1140",
      whatsappNumber: "5516981181140", // formato internacional, só números
      whatsappMsgGeral: "Olá! Vim pelo site e gostaria de agendar uma avaliação.",

      endereco: "Av. Independência, 3320 — Salas 14 e 15, Alto da Boa Vista, Ribeirão Preto/SP",
      cep: "CEP 14025-390",
      horarioSemana: "Segunda a sexta, 8h–18h",
      horarioSabado: "Sábado, 8h–12h",

      /* Responsável técnico — PREENCHER antes de publicar (obrigatório CFO). */
      responsavelTecnico: "Responsável técnico: cirurgião-dentista — CRO/SP a confirmar."
    },

    /* -------------------- Dentistas -------------------- */
    /* PREENCHER: nomes completos + CRO de cada um (obrigatório CFO). */
    dentistas: [
      {
        nome: "Dr. Christian",
        titulo: "Cirurgião-dentista",
        cro: "CRO/SP a confirmar",
        image: "assets/img/team/dr-freitas.svg",
        alt: "Retrato do cirurgião-dentista da Clínica Freitas & Wolf",
        bio: "Atendimento próximo, com escuta atenta e explicação clara de cada etapa. Foco em planejamento cuidadoso e conforto durante todo o tratamento."
      },
      {
        nome: "Dra. Daniela",
        titulo: "Cirurgiã-dentista",
        cro: "CRO/SP a confirmar",
        image: "assets/img/team/dr-wolf.svg",
        alt: "Retrato da cirurgiã-dentista da Clínica Freitas & Wolf",
        bio: "Dedicação à técnica e ao acolhimento. Cada caso é avaliado de forma individual, sempre com transparência e respeito ao tempo do paciente."
      }
    ],

    /* -------------------- Tratamentos --------------------
       Também estão escritos no index.html (hardcoded). Se editar aqui,
       edite também lá para manter tudo igual. */
    tratamentos: [
      {
        titulo: "Implante dentário",
        resumo: "Repor um ou mais dentes com segurança e planejamento.",
        descricao: "Reabilitação para quem perdeu um ou mais dentes. Após uma avaliação individual, é feito um planejamento para devolver função e estética com estabilidade.",
        image: "assets/img/tratamentos/implante.svg",
        alt: "Ilustração referente a implante dentário",
        msg: "Olá! Gostaria de agendar uma avaliação de implante dentário."
      },
      {
        titulo: "Lentes de contato dental",
        resumo: "Ajuste de forma e cor dos dentes, avaliado caso a caso.",
        descricao: "Procedimento estético para harmonizar forma, alinhamento aparente e cor dos dentes. A indicação depende de avaliação individual de cada sorriso.",
        image: "assets/img/tratamentos/lentes.svg",
        alt: "Ilustração referente a lentes de contato dental",
        msg: "Olá! Gostaria de agendar uma avaliação de lentes de contato dental."
      },
      {
        titulo: "Harmonização orofacial",
        resumo: "Procedimentos faciais por profissional habilitado, mediante avaliação.",
        descricao: "Conjunto de procedimentos estéticos da face realizados por profissional habilitado. Cada indicação é definida em avaliação, considerando o seu caso.",
        image: "assets/img/tratamentos/harmonizacao.svg",
        alt: "Ilustração referente a harmonização orofacial",
        msg: "Olá! Gostaria de agendar uma avaliação de harmonização orofacial."
      },
      {
        titulo: "Extração de siso",
        resumo: "Remoção do siso com cuidado e acompanhamento.",
        descricao: "Remoção dos terceiros molares quando indicada, com foco no conforto e no acompanhamento do pós-operatório.",
        image: "assets/img/tratamentos/siso.svg",
        alt: "Ilustração referente a extração de siso",
        msg: "Olá! Gostaria de agendar uma avaliação para extração de siso."
      },
      {
        titulo: "Clínico geral & prevenção",
        resumo: "Consultas, limpeza e cuidado de rotina para manter tudo em dia.",
        descricao: "Consultas de rotina, limpeza e orientação de cuidados para manter a saúde bucal em dia e prevenir problemas.",
        image: "assets/img/tratamentos/clinico.svg",
        alt: "Ilustração referente a clínico geral e prevenção",
        msg: "Olá! Gostaria de agendar uma avaliação de rotina (clínico geral)."
      }
    ],

    /* -------------------- Jornada -------------------- */
    jornada: [
      { num: "01", titulo: "Avaliação", texto: "Entendemos seu caso e explicamos tudo com clareza." },
      { num: "02", titulo: "Plano de tratamento", texto: "Um plano individual, no seu tempo e com transparência." },
      { num: "03", titulo: "Procedimento com cuidado", texto: "Feito com técnica e foco no seu conforto." },
      { num: "04", titulo: "Acompanhamento", texto: "Cuidamos de você também depois, no pós." }
    ],

    /* -------------------- Galeria da clínica -------------------- */
    clinica: [
      { image: "assets/img/clinica/clinica-1.svg", alt: "Ambiente da recepção da clínica" },
      { image: "assets/img/clinica/clinica-2.svg", alt: "Detalhe do espaço de espera acolhedor" },
      { image: "assets/img/clinica/clinica-3.svg", alt: "Consultório iluminado e organizado" },
      { image: "assets/img/clinica/clinica-4.svg", alt: "Corredor da clínica com iluminação suave" },
      { image: "assets/img/clinica/clinica-5.svg", alt: "Detalhe de conforto e decoração do ambiente" },
      { image: "assets/img/clinica/clinica-6.svg", alt: "Sala de atendimento higienizada e agradável" }
    ],

    /* -------------------- Depoimentos --------------------
       Somente experiências (acolhimento, sem dor, explicação clara,
       ambiente agradável). NÃO exaltar resultado de tratamento.
       Também estão no index.html (hardcoded). */
    depoimentos: [
      { texto: "Transformaram tudo em algo leve e tranquilo, sem dor nenhuma. Me senti acolhida, segura e em ótimas mãos.", autor: "Avaliação pública no Google" },
      { texto: "Atendimento excelente, desde a Laura no WhatsApp até o dia da consulta. Fui muito bem recebida — lugar ótimo, ambiente muito agradável.", autor: "Avaliação pública no Google" },
      { texto: "Muito cuidado e atenção na avaliação. Tudo foi explicado com calma e me senti segura em todas as etapas.", autor: "Avaliação pública no Google" },
      { texto: "O doutor tira todas as dúvidas e orienta o melhor caminho a seguir. Me senti bem informada sobre o meu caso.", autor: "Avaliação pública no Google" }
    ]
  };
})();
