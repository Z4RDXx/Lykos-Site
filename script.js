/* =========================================================
   LYKOS — Landing + questionário de orçamento
   Estrutura da referência: tela única, um botão principal,
   questionário em 6 etapas no mesmo ecrã, PT/EN.
   ========================================================= */

// Função autoexecutável (IIFE): isola as variáveis deste arquivo para não dar conflito com outros scripts
(function () {
  "use strict";
  const WHATSAPP_NUMBER = "5515935004599"; // Ativa modo estrito do JS para evitar erros silenciosos

  /* =========================================================
     BLOCO 1: ÍCONES SVG
     Guarda o desenho interno de cada ícone usado nos cards e no formulário.
     ========================================================= */
  const ICONS = {
    monitor: '<rect x="5" y="9" width="38" height="27" rx="3"/><path d="M5 16h38"/><circle cx="10" cy="12.5" r="1"/><circle cx="14.5" cy="12.5" r="1"/><path d="M18 43h12M24 36v7"/><path d="M14 24l5 5 10-11"/>', // Site comercial
    phone: '<rect x="13" y="5" width="22" height="38" rx="3"/><path d="M19 12h10M19 18h10M19 24h6"/><circle cx="24" cy="35" r="3.5"/><path d="M22.5 35h3"/>', // Cardápio online
    gear: '<circle cx="24" cy="24" r="7"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.7 10.7l4.2 4.2M33.1 33.1l4.2 4.2M37.3 10.7l-4.2 4.2M14.9 33.1l-4.2 4.2"/><circle cx="24" cy="24" r="2.2"/>', // Automação
    users: '<circle cx="17" cy="16" r="6"/><path d="M5 40c0-6.6 5.4-12 12-12s12 5.4 12 12"/><circle cx="34" cy="14" r="4.5"/><path d="M34 21.5c5.2 0 9.5 4.3 9.5 9.5"/><path d="M31 34l3 3 6-7"/>', // CRM sob medida
    bulb: '<path d="M24 5a13 13 0 0 1 7.5 23.6c-.9.7-1.5 1.8-1.5 3.4h-12c0-1.6-.6-2.7-1.5-3.4A13 13 0 0 1 24 5z"/><path d="M19 39h10M20.5 44h7"/>', // Ideia (etapa 4)
    rocket: '<path d="M24 4c6 4 9 11 9 19l-9 9-9-9c0-8 3-15 9-19z"/><circle cx="24" cy="18" r="4"/><path d="M15 28l-6 8 8-2M33 28l6 8-8-2M21 38c0 3 1 5 3 7 2-2 3-4 3-7"/>', // Evoluir (etapa 4)
    chart: '<path d="M6 42h36"/><path d="M12 42V28M22 42V18M32 42V24M42 42V10"/><path d="M10 20l10-7 9 5 11-10"/>', // Escalar (etapa 4)
    user: '<circle cx="24" cy="15" r="7"/><path d="M8 42c0-8.8 7.2-16 16-16s16 7.2 16 16"/>', // Campo Nome
    mail: '<rect x="5" y="10" width="38" height="28" rx="3"/><path d="M6 13l18 14 18-14"/>', // Campo E-mail
    building: '<rect x="12" y="6" width="24" height="36" rx="2"/><path d="M19 15h4M25 15h4M19 23h4M25 23h4M19 31h4M25 31h4M20 42v-6h8v6"/>', // Campo Nome do negócio
    send: '<path d="M42 6L6 22l14 6 6 14 16-36z"/><path d="M20 28L42 6"/>', // Botão Enviar
    check: '<path d="M8 25l11 11L40 12"/>' // Ícone de sucesso (etapa 7)
  };

  // Monta a tag <svg> completa usando o nome do ícone e o tamanho desejado (padrão 30px)
  function icon(name, size) {
    return '<svg viewBox="0 0 48 48" width="' + (size || 30) + '" height="' + (size || 30) +
      '" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ICONS[name] + "</svg>";
  }

  /* =========================================================
     BLOCO 2: DICIONÁRIO DE TEXTOS (PT / EN)
     Tudo o que aparece escrito na tela sai daqui. Se quiser mudar
     algum título, botão, opção ou placeholder, é só editar aqui.
     ========================================================= */
  const T = {
    pt: {
      // Cabeçalho, Hero e marquee
      tag: "soluções digitais",
      back: "Voltar",
      heroTitle: "Seu negócio forte, organizado e vendendo mais.",
      heroSub: "Responda a poucas perguntas e receba uma proposta sob medida para o seu negócio. Leva menos de 2 minutos.",
      cta: "Quero meu orçamento",
      proof: "<strong>Feito para quem toca a empresa de verdade</strong> — restaurantes, clínicas, lojas e muito mais.",
      segments: ["Restaurantes", "Clínicas", "Lojas", "Prestadores de serviço", "Escritórios", "Empreendedores"],
      slogan: "Forte. Leal. Estratégica.",
      question: (x) => "Pergunta " + x + " de 6",
      rights: "Todos os direitos reservados.",

      // Etapa 1 do quiz (e também usada na seção #solucoes da página inicial)
      s1Title: 'O que você <span class="text-red">precisa</span>?',
      s1Hint: "Escolha a opção que melhor descreve a sua necessidade.",
      s1: [
        { key: "site", color: "blue", icon: "monitor", title: "Site comercial", desc: "Um site profissional e rápido que apresenta seu negócio, passa confiança e leva clientes novos até você." },
        { key: "cardapio", color: "purple", icon: "phone", title: "Cardápio online", desc: "Cardápio digital com fotos e preços que o cliente abre no celular e faz o pedido na hora, direto com você." },
        { key: "automacao", color: "magenta", icon: "gear", title: "Automação", desc: "Tarefas repetitivas acontecem sozinhas. Você economiza horas por semana e reduz erros no dia a dia." },
        { key: "crm", color: "red", icon: "users", title: "CRM sob medida", desc: "Um painel para organizar clientes, orçamentos e vendas, para nenhuma oportunidade se perder." }
      ],

      // Etapa 2: integração
      s2Title: "Precisa se conectar a algum sistema que você já usa?",
      s2: [
        { key: "sim", label: "Sim, com sistemas que já uso no negócio" },
        { key: "nao", label: "Não, começa do zero, sem depender de outro sistema" },
        { key: "naosei", label: "Ainda não sei, preciso de ajuda para avaliar" }
      ],

      // Etapa 3: dispositivo
      s3Title: "Onde seus clientes vão usar?",
      s3: [
        { key: "celular", label: "Principalmente no celular" },
        { key: "computador", label: "Principalmente no computador" },
        { key: "ambos", label: "Nos dois, celular e computador" }
      ],

      // Etapa 4: momento do projeto
      s4Title: "Em que ponto está o seu projeto?",
      s4: [
        { key: "ideia", tint: "purple", icon: "bulb", title: "Ainda é só uma ideia", desc: "Você sabe o que quer resolver e precisa de alguém para tirar do papel do jeito certo." },
        { key: "evoluir", tint: "blue", icon: "rocket", title: "Já tenho algo e quero evoluir", desc: "Já existe um site, cardápio ou processo funcionando e você quer deixar ele profissional." },
        { key: "escalar", tint: "red", icon: "chart", title: "Já vendo e quero escalar", desc: "O negócio já vende e você precisa de estrutura para crescer sem perder o controle." }
      ],

      // Etapa 5: vitrine ilustrativa
      s5Title: "Veja o que a Lykos constrói",
      s5Hint: "Imagens ilustrativas do que podemos criar para o seu negócio.",
      s5Badge: "Ilustrativo",
      s5: [
        { name: "Site comercial", cat: "Presença online", img: "assets/ilustracoes/site.webp" },
        { name: "Cardápio online", cat: "Restaurantes", img: "assets/ilustracoes/cardapio.webp" },
        { name: "Automação", cat: "Rotina da equipe", img: "assets/ilustracoes/automacao.webp" },
        { name: "CRM sob medida", cat: "Clientes e vendas", img: "assets/ilustracoes/crm.webp" }
      ],
      s5Btn: "Avançar — última etapa",

      // Etapa 6: textos e opções do formulário
      s6Title: "Para onde enviamos a proposta?",
      s6Hint: "Preencha seus dados e retornamos com uma proposta clara, sem compromisso.",
      fName: "Nome completo", fNamePh: "Como podemos te chamar?",
      fBusiness: "Nome do negócio", fBusinessPh: "Ex.: Restaurante do Zé",
      fEmail: "E-mail", fEmailPh: "voce@exemplo.com",
      fPhone: "Telefone / WhatsApp", fPhonePh: "(15) 99999-9999",
      fEmployees: "Número de funcionários", optional: "(opcional)",
      employees: ["1–10", "11–50", "51–100", "Acima de 100"],
      fSource: "Como nos conheceu?", fSourcePh: "Selecione uma opção",
      sources: ["Google", "Instagram", "LinkedIn", "Facebook", "TikTok", "YouTube", "Indicação", "Outro"],
      fDeadline: "Prazo desejado",
      deadlines: ["1–3 meses", "3–6 meses", "6+ meses", "Flexível"],
      fDesc: "Descreva o seu projeto", fDescPh: "O que você gostaria de resolver?",
      submit: "Enviar pedido de orçamento",
      submit: "Enviar pedido pelo WhatsApp",
      direct: "Prefere começar de novo? Voltar ao início",

      // Etapa 7: tela de sucesso
      successTitle: "Recebemos o seu pedido!",
      successText: "Obrigado pela confiança. Em breve entramos em contato com uma proposta clara, sem compromisso.",
      waBtn: "Abrir WhatsApp com meu pedido",
      waHeader: "Olá! Quero um orçamento com a Lykos. Segue o resumo:",
      summaryTitle: "Resumo do seu pedido",
      sumService: "O que você precisa", sumIntegration: "Integração", sumDevice: "Onde vai usar",
      sumStage: "Momento do projeto", sumName: "Nome", sumBusiness: "Negócio",
      again: "Voltar ao início",

      // Seções da página inicial (injetadas dentro de #sections)
      sec: {
        solEyebrow: "O que fazemos", solTitle: "Soluções sob medida para o seu negócio",
        solLead: "Nada de pacote pronto. Cada projeto é desenhado para o seu negócio, do primeiro contato à venda fechada. Toque em uma solução para começar o orçamento por ela.",
        whoEyebrow: "Nosso público", whoTitle: "Feito para quem toca a empresa de verdade",
        whoLead: "Se o seu negócio precisa vender mais, organizar a rotina e ter cara profissional, a Lykos é para você.",
        who: [
          ["Restaurantes e lanchonetes", "Cardápio digital, pedidos diretos e mais movimento no salão e no delivery."],
          ["Clínicas e consultórios", "Agenda organizada, confirmações automáticas e pacientes bem atendidos."],
          ["Lojas e comércio", "Catálogo na internet, vitrine que vende e clientes voltando mais."],
          ["Prestadores de serviço", "Orçamentos no automático, agenda em ordem e mais tempo no que importa."],
          ["Escritórios e agências", "Processos organizados, clientes acompanhados e equipe sincronizada."],
          ["Empreendedores", "Quem está começando ou crescendo e quer a estrutura certa desde cedo."]
        ],
        howEyebrow: "O processo", howTitle: "Como funciona",
        howLead: "Simples, transparente e do seu lado. Você acompanha tudo e aprova cada etapa.",
        how: [
          ["Conversa", "A gente entende o seu negócio, o que dói hoje e onde você quer chegar."],
          ["Plano", "Você recebe uma proposta clara: o que será feito, prazo e valor — sem letras miúdas."],
          ["Execução", "A Lykos constrói a solução com você acompanhando de perto e aprovando cada detalhe."],
          ["Lançamento e cuidado", "Colocamos no ar, treinamos sua equipe e seguimos por perto para ajustar o que precisar."]
        ],
        aboutEyebrow: "Sobre a Lykos", aboutTitle: "A alcateia que caça resultados com você",
        about1: "Lykos vem do grego lýkos — lobo. Assim como uma alcateia, trabalhamos lado a lado com cada cliente: protegemos o seu negócio, caçamos resultados juntos e não deixamos ninguém para trás.",
        about2: "Não vendemos peça pronta. Desenhamos a solução sob medida para a sua realidade, com estratégia, força e o cuidado de quem trata o seu negócio como parceiro — não como mais um número na fila.",
        values: [
          ["Força", "Soluções sólidas que aguentam o ritmo do seu negócio."],
          ["Lealdade", "Estamos por perto antes, durante e depois do lançamento."],
          ["Estratégia", "Cada decisão pensada para vender mais e gastar melhor."]
        ],
        ctaTitle: "Pronto para o seu negócio vender mais?",
        ctaLead: "Responda a poucas perguntas e receba uma proposta sob medida. Leva menos de 2 minutos."
      }
    },

    // Versão em inglês (mesma estrutura do objeto pt acima)
    en: {
      tag: "digital solutions",
      back: "Back",
      heroTitle: "Your business strong, organized and selling more.",
      heroSub: "Answer a few questions and get a tailored proposal for your business. It takes less than 2 minutes.",
      cta: "Get my quote",
      proof: "<strong>Built for people who really run a business</strong> — restaurants, clinics, shops and much more.",
      segments: ["Restaurants", "Clinics", "Shops", "Service providers", "Offices", "Entrepreneurs"],
      slogan: "Strong. Loyal. Strategic.",
      question: (x) => "Question " + x + " of 6",
      rights: "All rights reserved.",
      s1Title: 'What do you <span class="text-red">need</span>?',
      s1Hint: "Choose the option that best describes your need.",
      s1: [
        { key: "site", color: "blue", icon: "monitor", title: "Business website", desc: "A fast, professional website that presents your business, builds trust and brings new customers to you." },
        { key: "cardapio", color: "purple", icon: "phone", title: "Online menu", desc: "A digital menu with photos and prices that customers open on their phone and order right away, directly from you." },
        { key: "automacao", color: "magenta", icon: "gear", title: "Automation", desc: "Repetitive tasks happen on their own. You save hours every week and reduce day-to-day mistakes." },
        { key: "crm", color: "red", icon: "users", title: "Custom CRM", desc: "A panel to organize customers, quotes and sales, so no opportunity slips away." }
      ],
      s2Title: "Does it need to connect to a system you already use?",
      s2: [
        { key: "sim", label: "Yes, with systems I already use in the business" },
        { key: "nao", label: "No, it starts from scratch, independent from other systems" },
        { key: "naosei", label: "I don't know yet, I need help evaluating" }
      ],
      s3Title: "Where will your customers use it?",
      s3: [
        { key: "celular", label: "Mostly on their phone" },
        { key: "computador", label: "Mostly on a computer" },
        { key: "ambos", label: "Both phone and computer" }
      ],
      s4Title: "Where is your project right now?",
      s4: [
        { key: "ideia", tint: "purple", icon: "bulb", title: "It's still just an idea", desc: "You know what you want to solve and need someone to build it the right way." },
        { key: "evoluir", tint: "blue", icon: "rocket", title: "I have something and want to evolve", desc: "A website, menu or process already works and you want to make it professional." },
        { key: "escalar", tint: "red", icon: "chart", title: "I already sell and want to scale", desc: "The business already sells and you need structure to grow without losing control." }
      ],
      s5Title: "See what Lykos builds",
      s5Hint: "Illustrative images of what we can create for your business.",
      s5Badge: "Illustrative",
      s5: [
        { name: "Business website", cat: "Online presence", img: "assets/ilustracoes/site.webp" },
        { name: "Online menu", cat: "Restaurants", img: "assets/ilustracoes/cardapio.webp" },
        { name: "Automation", cat: "Team routine", img: "assets/ilustracoes/automacao.webp" },
        { name: "Custom CRM", cat: "Customers and sales", img: "assets/ilustracoes/crm.webp" }
      ],
      s5Btn: "Continue — last step",
      s6Title: "Where should we send the proposal?",
      s6Hint: "Fill in your details and we will reply with a clear proposal, no commitment.",
      fName: "Full name", fNamePh: "What should we call you?",
      fBusiness: "Business name", fBusinessPh: "E.g.: Joe's Restaurant",
      fEmail: "Email", fEmailPh: "you@example.com",
      fPhone: "Phone / WhatsApp", fPhonePh: "(555) 999-9999",
      fEmployees: "Number of employees", optional: "(optional)",
      employees: ["1–10", "11–50", "51–100", "Over 100"],
      fSource: "How did you find us?", fSourcePh: "Select an option",
      sources: ["Google", "Instagram", "LinkedIn", "Facebook", "TikTok", "YouTube", "Referral", "Other"],
      fDeadline: "Desired timeline",
      deadlines: ["1–3 months", "3–6 months", "6+ months", "Flexible"],
      fDesc: "Describe your project", fDescPh: "What would you like to solve?",
      submit: "Send quote request",
      direct: "Prefer to start over? Back to the beginning",
      successTitle: "We received your request!",
      successText: "Thanks for your trust. We will soon get in touch with a clear proposal, no commitment.",
      waBtn: "Open WhatsApp with my quote",
      waHeader: "Hello! I'd like a quote from Lykos. Here is my summary:",
      summaryTitle: "Your request summary",
      sumService: "What you need", sumIntegration: "Integration", sumDevice: "Where it will be used",
      sumStage: "Project stage", sumName: "Name", sumBusiness: "Business",
      again: "Back to the beginning",
      sec: {
        solEyebrow: "What we do", solTitle: "Tailored solutions for your business",
        solLead: "No ready-made packages. Every project is designed for your business, from first contact to closed sale. Tap a solution to start your quote from it.",
        whoEyebrow: "Who it's for", whoTitle: "Built for people who really run a business",
        whoLead: "If your business needs to sell more, organize its routine and look professional, Lykos is for you.",
        who: [
          ["Restaurants and snack bars", "Digital menu, direct orders and more movement in the dining room and delivery."],
          ["Clinics and practices", "Organized schedule, automatic confirmations and well-served patients."],
          ["Shops and retail", "Online catalog, a storefront that sells and customers coming back more."],
          ["Service providers", "Quotes on autopilot, schedule in order and more time for what matters."],
          ["Offices and agencies", "Organized processes, tracked customers and a synced team."],
          ["Entrepreneurs", "For those starting or growing who want the right structure from day one."]
        ],
        howEyebrow: "The process", howTitle: "How it works",
        howLead: "Simple, transparent and on your side. You follow everything and approve each step.",
        how: [
          ["Conversation", "We understand your business, what hurts today and where you want to get."],
          ["Plan", "You get a clear proposal: what will be built, timeline and price — no fine print."],
          ["Execution", "Lykos builds the solution with you following closely and approving every detail."],
          ["Launch and care", "We put it live, train your team and stay close to adjust whatever is needed."]
        ],
        aboutEyebrow: "About Lykos", aboutTitle: "The pack that hunts results with you",
        about1: "Lykos comes from the Greek lýkos — wolf. Like a pack, we work side by side with each customer: we protect your business, hunt results together and leave no one behind.",
        about2: "We don't sell ready-made pieces. We design the solution tailored to your reality, with strategy, strength and the care of a partner — not just another number in line.",
        values: [
          ["Strength", "Solid solutions that keep up with your business pace."],
          ["Loyalty", "We stay close before, during and after launch."],
          ["Strategy", "Every decision made to sell more and spend better."]
        ],
        ctaTitle: "Ready for your business to sell more?",
        ctaLead: "Answer a few questions and get a tailored proposal. It takes less than 2 minutes."
      }
    }
  };

  /* =========================================================
     BLOCO 3: ESTADO DO SITE E REFERÊNCIAS DO HTML
     Guarda o idioma atual, a etapa do quiz, as respostas do usuário
     e os elementos principais do DOM que serão alterados.
     ========================================================= */
  let lang = "pt"; // Idioma ativo ("pt" ou "en")
  let step = 0; // 0 = tela inicial, 1–6 = questionário, 7 = tela de sucesso
  const answers = {}; // Guarda as escolhas clicadas nas etapas 1 a 4
  const form = { name: "", business: "", email: "", phone: "", employees: "", source: "", deadline: "", desc: "" }; // Guarda o que foi preenchido na etapa 6

  const $ = (id) => document.getElementById(id); // Atalho para document.getElementById
  const heroEl = $("hero"), quizEl = $("quiz"), bodyEl = $("quiz-body"), backBtn = $("back-btn"), sectionsEl = $("sections");

  // Retorna o objeto de textos do idioma ativo (T.pt ou T.en)
  function t() {  return T[lang];}


  // Escapa caracteres especiais HTML para evitar quebra de layout ou XSS ao inserir texto dinâmico
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* =========================================================
     BLOCO 4: TEXTOS FIXOS E IDIOMA
     Atualiza o HTML estático (cabeçalho, hero, rodapé, marquee)
     toda vez que o site carrega ou quando o usuário troca PT/EN.
     ========================================================= */
  function applyStatic() {
    const d = t();
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en"; // Altera atributo lang do <html>
    $("brand-tag").textContent = d.tag; // Texto abaixo da logo
    $("back-label").textContent = d.back; // Texto do botão Voltar
    $("hero-title").textContent = d.heroTitle; // Título principal do hero
    $("hero-subtitle").textContent = d.heroSub; // Subtítulo do hero
    $("start-btn").textContent = d.cta; // Texto do botão principal do hero
    $("proof-line").innerHTML = d.proof; // Frase de prova social (usa innerHTML por causa do <strong>)
    $("quiz-slogan").textContent = d.slogan; // Slogan no topo do questionário
    $("footer-rights").textContent = d.rights; // Direitos autorais no rodapé

    // Duplica os segmentos para o efeito de marquee contínuo no CSS
    const items = d.segments.concat(d.segments);
    $("marquee-track").innerHTML = items.map((s) => "<span>" + esc(s) + "</span>").join("");

    renderSections(); // Recria as seções institucionais (#sections) no idioma atual

    // Atualiza o estado visual (borda ativa) e aria-pressed dos botões de bandeira PT/EN
    document.querySelectorAll(".lang__btn").forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  /* =========================================================
     BLOCO 5: SEÇÕES DA PÁGINA INICIAL (#sections)
     Monta o HTML das seções Soluções, Para Quem, Como Funciona,
     Sobre a Lykos e CTA final.
     ========================================================= */
  // Helper que gera o cabeçalho padrão (eyebrow + título + texto introdutório) das seções
  function sectionHead(eyebrow, title, lead) {
    return '<div class="section__head reveal"><p class="eyebrow">' + esc(eyebrow) + "</p>" +
      '<h2 class="section__title">' + esc(title) + "</h2>" +
      (lead ? '<p class="section__lead">' + esc(lead) + "</p>" : "") + "</div>";
  }

  function renderSections() {
    const d = t(), sec = d.sec;
    sectionsEl.innerHTML =
      // Seção #solucoes: cards clicáveis que já pulam direto para a etapa 2
      '<section class="section" id="solucoes"><div class="container">' +
        sectionHead(sec.solEyebrow, sec.solTitle, sec.solLead) +
        '<div class="cards-2x2 cards-2x2--section">' + d.s1.map((o) =>
          '<button type="button" class="pick-card pick-card--' + o.color + ' reveal" data-service="' + o.key + '">' +
            '<span class="pick-card__icon">' + icon(o.icon, 30) + "</span>" +
            '<span class="pick-card__title">' + esc(o.title) + "</span>" +
            '<span class="pick-card__desc">' + esc(o.desc) + "</span>" +
          "</button>").join("") + "</div>" +
      "</div></section>" +

      // Seção #para-quem: grade de segmentos de clientes
      '<section class="section section--alt" id="para-quem"><div class="container">' +
        sectionHead(sec.whoEyebrow, sec.whoTitle, sec.whoLead) +
        '<div class="segments">' + sec.who.map((w) =>
          '<article class="segment reveal"><h3>' + esc(w[0]) + "</h3><p>" + esc(w[1]) + "</p></article>").join("") + "</div>" +
      "</div></section>" +

      // Seção #como-funciona: 4 passos numerados
      '<section class="section" id="como-funciona"><div class="container">' +
        sectionHead(sec.howEyebrow, sec.howTitle, sec.howLead) +
        '<div class="steps">' + sec.how.map((w, i) =>
          '<article class="step reveal"><span class="step__num">0' + (i + 1) + "</span><h3>" + esc(w[0]) + "</h3><p>" + esc(w[1]) + "</p></article>").join("") + "</div>" +
      "</div></section>" +

      // Seção #sobre: imagem da logo (Lykos2.jpeg) + texto institucional + valores
      '<section class="section section--alt" id="sobre"><div class="container about">' +
        '<div class="about__visual reveal"><img src="assets/Lykos2.jpeg" alt="" class="about__logo" width="420" height="160"></div>' +
        '<div class="about__content reveal"><p class="eyebrow">' + esc(sec.aboutEyebrow) + "</p>" +
          '<h2 class="section__title section__title--left">' + esc(sec.aboutTitle) + "</h2>" +
          '<p class="about__text">' + esc(sec.about1) + "</p>" +
          '<p class="about__text">' + esc(sec.about2) + "</p>" +
          '<div class="values">' + sec.values.map((v) =>
            '<div class="value"><strong>' + esc(v[0]) + "</strong><span>" + esc(v[1]) + "</span></div>").join("") + "</div>" +
        "</div>" +
      "</div></section>" +

      // Faixa final de chamada para ação (leva para a etapa 1 do quiz)
      '<section class="section"><div class="container"><div class="cta-band reveal">' +
        '<h2 class="section__title">' + esc(sec.ctaTitle) + "</h2>" +
        '<p class="section__lead">' + esc(sec.ctaLead) + "</p>" +
        '<button type="button" class="btn-cta" data-start="1">' + esc(d.cta) + "</button>" +
      "</div></div></section>";

    // Clique em um card de #solucoes salva o serviço e já avança para a pergunta 2
    sectionsEl.querySelectorAll("[data-service]").forEach((el) => {
      el.addEventListener("click", () => {
        answers.service = el.dataset.service;
        goTo(2);
      });
    });

    // Clique no botão da faixa final inicia o quiz na pergunta 1
    sectionsEl.querySelectorAll("[data-start]").forEach((el) => {
      el.addEventListener("click", () => goTo(1));
    });

    initReveal(); // Ativa a animação de aparecer ao rolar a página
  }

  /* =========================================================
     BLOCO 6: ANIMAÇÃO DE APARECER NO SCROLL (.reveal)
     Observa os elementos com classe .reveal e adiciona .is-visible
     quando entram na tela, disparando a transição do CSS.
     ========================================================= */
  let revealObserver = null;
  function initReveal() {
    const els = sectionsEl.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible")); // Fallback para navegadores antigos
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible"); // Torna o elemento visível
            revealObserver.unobserve(entry.target); // Para de observar depois que já apareceu
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  /* =========================================================
     BLOCO 7: NAVEGAÇÃO ENTRE TELA INICIAL E QUIZ
     Esconde/mostra #hero, #sections, #quiz e o botão #back-btn,
     além de atualizar a barra de progresso e os pontinhos.
     ========================================================= */
  function showHero() {
    step = 0;
    heroEl.hidden = false; // Mostra o hero
    sectionsEl.hidden = false; // Mostra as seções abaixo do hero
    quizEl.hidden = true; // Esconde o quiz
    backBtn.hidden = true; // Esconde o botão Voltar
    window.scrollTo({ top: 0 }); // Sobe a tela para o topo
  }

  function renderProgress() {
    const shown = Math.min(step, 6); // Limita o contador visual em 6 mesmo na tela de sucesso (step 7)
    const pct = Math.round((shown / 6) * 100); // Calcula a porcentagem da barra
    $("progress-label").textContent = t().question(shown); // Atualiza "Pergunta X de 6"
    $("progress-pct").textContent = pct + "%"; // Atualiza "XX%"
    $("progress-fill").style.width = pct + "%"; // Altera largura da barra preenchida

    // Monta os 6 pontinhos indicadores (concluído, atual ou futuro)
    let dots = "";
    for (let i = 1; i <= 6; i++) {
      dots += '<span class="dot' + (i < shown ? " is-done" : i === shown ? " is-current" : "") + '"></span>';
    }
    $("progress-dots").innerHTML = dots;
  }

  function goTo(next) {
    step = next;
    heroEl.hidden = true; // Esconde o hero
    sectionsEl.hidden = true; // Esconde as seções institucionais
    quizEl.hidden = false; // Mostra o quiz
    backBtn.hidden = step === 7; // Esconde o botão Voltar na tela de sucesso
    renderProgress(); // Atualiza barra e contador
    renderStep(); // Renderiza o conteúdo da etapa atual
    window.scrollTo({ top: 0 }); // Sobe a tela para o topo
  }

  // Salva a escolha do usuário, aplica destaque visual (.is-picked) e avança após 190ms
  function choose(field, key, el) {
    answers[field] = key;
    if (el) el.classList.add("is-picked");
    window.setTimeout(() => goTo(step + 1), 190);
  }

  /* =========================================================
     BLOCO 8: RENDERIZAÇÃO DAS ETAPAS 1 A 5 DO QUIZ
     Desenha dentro de #quiz-body o conteúdo correspondente ao `step`.
     ========================================================= */
  function stepHead(title, hint) {
    return '<h2 class="quiz__title">' + title + "</h2>" +
      (hint ? '<p class="quiz__hint">' + esc(hint) + "</p>" : "");
  }

  function renderStep() {
    const d = t();

    // Etapa 1: 4 cards em grade 2x2 (o que você precisa?)
    if (step === 1) {
      bodyEl.innerHTML = stepHead(d.s1Title, d.s1Hint) +
        '<div class="cards-2x2">' + d.s1.map((o) =>
          '<button type="button" class="pick-card pick-card--' + o.color + '" data-key="' + o.key + '">' +
            '<span class="pick-card__icon">' + icon(o.icon, 30) + "</span>" +
            '<span class="pick-card__title">' + esc(o.title) + "</span>" +
            '<span class="pick-card__desc">' + esc(o.desc) + "</span>" +
          "</button>").join("") + "</div>";
      bodyEl.querySelectorAll(".pick-card").forEach((el) =>
        el.addEventListener("click", () => choose("service", el.dataset.key, el)));
      return;
    }

    // Etapas 2 e 3: lista de opções em linhas (integração e dispositivo)
    if (step === 2 || step === 3) {
      const isTwo = step === 2;
      const opts = isTwo ? d.s2 : d.s3;
      bodyEl.innerHTML = stepHead(isTwo ? d.s2Title : d.s3Title) +
        '<div class="rows">' + opts.map((o) =>
          '<button type="button" class="row-option" data-key="' + o.key + '">' + esc(o.label) + "</button>").join("") + "</div>";
      bodyEl.querySelectorAll(".row-option").forEach((el) =>
        el.addEventListener("click", () => choose(isTwo ? "integration" : "device", el.dataset.key, el)));
      return;
    }

    // Etapa 4: 3 cards em coluna (em que ponto está o projeto?)
    if (step === 4) {
      bodyEl.innerHTML = stepHead(d.s4Title) +
        '<div class="cards-3">' + d.s4.map((o) =>
          '<button type="button" class="stage-card" data-key="' + o.key + '">' +
            '<span class="stage-card__icon stage-card__icon--' + o.tint + '">' + icon(o.icon, 28) + "</span>" +
            '<span class="stage-card__title">' + esc(o.title) + "</span>" +
            '<span class="stage-card__desc">' + esc(o.desc) + "</span>" +
          "</button>").join("") + "</div>";
      bodyEl.querySelectorAll(".stage-card").forEach((el) =>
        el.addEventListener("click", () => choose("stage", el.dataset.key, el)));
      return;
    }

    // Etapa 5: vitrine com 4 imagens ilustrativas e botão de avançar
    if (step === 5) {
      bodyEl.innerHTML = stepHead(d.s5Title, d.s5Hint) +
        '<div class="showcase">' + d.s5.map((o) =>
          '<figure class="showcase__card">' +
            '<img src="' + o.img + '" alt="' + esc(o.name) + '" loading="lazy">' +
            '<span class="showcase__badge">' + esc(d.s5Badge) + "</span>" +
            '<figcaption class="showcase__meta"><strong>' + esc(o.name) + "</strong><small>" + esc(o.cat) + "</small></figcaption>" +
          "</figure>").join("") + "</div>" +
        '<div class="quiz__actions"><button type="button" class="btn-next" id="next-btn">' + esc(d.s5Btn) +
        ' <span aria-hidden="true">→</span></button></div>';
      $("next-btn").addEventListener("click", () => goTo(6));
      return;
    }

    // Etapa 6: chama a montagem do formulário
    if (step === 6) {
      renderForm();
      return;
    }

    // Etapa 7: chama a tela de sucesso com o resumo
    if (step === 7) {
      renderSuccess();
    }
  }

  /* =========================================================
     BLOCO 9: FORMULÁRIO (ETAPA 6), VALIDAÇÃO E MÁSCARA
     Gera os campos, botões em pílula, dropdown customizado,
     máscara de telefone BR e libera/bloqueia o botão Enviar.
     ========================================================= */
  function pillGroup(field, options) {
    return '<div class="pills" data-field="' + field + '">' + options.map((o) =>
      '<button type="button" class="pill' + (form[field] === o ? " is-selected" : "") +
      '" data-value="' + esc(o) + '">' + esc(o) + "</button>").join("") + "</div>";
  }

  function buildWhatsAppUrl() {
  const d = t();
  const lines = [
    d.waHeader,
    "",
    "*" + d.sumService + ":* " + labelOf(d.s1, answers.service),
    "*" + d.sumIntegration + ":* " + labelOf(d.s2, answers.integration, "label"),
    "*" + d.sumDevice + ":* " + labelOf(d.s3, answers.device, "label"),
    "*" + d.sumStage + ":* " + labelOf(d.s4, answers.stage),
    "",
    "*" + d.fName + ":* " + form.name.trim(),
    "*" + d.fBusiness + ":* " + form.business.trim(),
    "*" + d.fEmail + ":* " + form.email.trim(),
    "*" + d.fPhone + ":* " + form.phone.trim()
  ];

  if (form.employees) lines.push("*" + d.fEmployees + ":* " + form.employees);
  if (form.source) lines.push("*" + d.fSource + ":* " + form.source);
  if (form.deadline) lines.push("*" + d.fDeadline + ":* " + form.deadline);
  if (form.desc.trim()) lines.push("", "*" + d.fDesc + ":*\n" + form.desc.trim());

  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
}

  function renderForm() {
    const d = t();
    bodyEl.innerHTML = stepHead(d.s6Title, d.s6Hint) +
      '<form class="form-card" id="quote-form" novalidate>' +
        '<label class="field"><span>' + esc(d.fName) + ' *</span>' +
          '<span class="input-wrap"><span class="input-icon">' + icon("user", 20) + '</span>' +
          '<input id="f-name" type="text" autocomplete="name" placeholder="' + esc(d.fNamePh) + '" value="' + esc(form.name) + '"></span></label>' +
        '<label class="field"><span>' + esc(d.fBusiness) + " *</span>" +
          '<span class="input-wrap"><span class="input-icon">' + icon("building", 20) + '</span>' +
          '<input id="f-business" type="text" autocomplete="organization" placeholder="' + esc(d.fBusinessPh) + '" value="' + esc(form.business) + '"></span></label>' +
        '<label class="field"><span>' + esc(d.fEmail) + ' *</span>' +
          '<span class="input-wrap"><span class="input-icon">' + icon("mail", 20) + '</span>' +
          '<input id="f-email" type="email" autocomplete="email" placeholder="' + esc(d.fEmailPh) + '" value="' + esc(form.email) + '"></span></label>' +
        '<label class="field"><span>' + esc(d.fPhone) + ' *</span>' +
          '<span class="input-wrap input-wrap--phone"><span class="phone-prefix">🇧🇷 +55</span>' +
          '<input id="f-phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="' + esc(d.fPhonePh) + '" value="' + esc(form.phone) + '"></span></label>' +
        '<div class="field"><span>' + esc(d.fEmployees) + ' <small>' + esc(d.optional) + "</small></span>" +
          pillGroup("employees", d.employees) + "</div>" +
        '<div class="field"><span>' + esc(d.fSource) + "</span>" +
          '<div class="dropdown" id="source-dropdown">' +
            '<button type="button" class="dropdown__btn" id="source-btn" aria-haspopup="listbox" aria-expanded="false">' +
              '<span id="source-label">' + esc(form.source || d.fSourcePh) + '</span><span aria-hidden="true">▾</span></button>' +
            '<div class="dropdown__panel" id="source-panel" role="listbox" hidden>' +
              d.sources.map((s) =>
                '<button type="button" class="dropdown__option" role="option" data-value="' + esc(s) + '">' +
                '<span class="dropdown__avatar">' + esc(s.charAt(0)) + "</span>" + esc(s) + "</button>").join("") +
            "</div></div></div>" +
        '<div class="field"><span>' + esc(d.fDeadline) + ' <small>' + esc(d.optional) + "</small></span>" +
          pillGroup("deadline", d.deadlines) + "</div>" +
        '<label class="field"><span>' + esc(d.fDesc) + ' <small>' + esc(d.optional) + "</small></span>" +
          '<textarea id="f-desc" rows="4" placeholder="' + esc(d.fDescPh) + '">' + esc(form.desc) + "</textarea></label>" +
        '<button type="submit" class="btn-submit" id="submit-btn" disabled>' + icon("send", 20) + esc(d.submit) + "</button>" +
        '<button type="button" class="direct-link" id="direct-link">' + esc(d.direct) + "</button>" +
      "</form>";

    const fields = { name: $("f-name"), business: $("f-business"), email: $("f-email"), phone: $("f-phone"), desc: $("f-desc") };
    const submitBtn = $("submit-btn");

    // Salva os valores digitados no objeto `form` e só ativa o botão Enviar se nome, negócio, e-mail e telefone forem válidos
    function validate() {
      form.name = fields.name.value;
      form.business = fields.business.value;
      form.email = fields.email.value;
      form.phone = fields.phone.value;
      form.desc = fields.desc.value;
      const ok = form.name.trim().length >= 2 &&
        form.business.trim().length >= 2 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
        form.phone.replace(/\D/g, "").length >= 10;
      submitBtn.disabled = !ok; // Ativa ou desativa o botão #submit-btn
      return ok;
    }

    // Dispara a validação a cada letra digitada em qualquer campo
    Object.values(fields).forEach((el) => el.addEventListener("input", validate));

    // Formata o telefone automaticamente no padrão (XX) XXXXX-XXXX
    fields.phone.addEventListener("input", () => {
      let v = fields.phone.value.replace(/\D/g, "").slice(0, 11);
      if (v.length > 6) v = "(" + v.slice(0, 2) + ") " + v.slice(2, 7) + "-" + v.slice(7);
      else if (v.length > 2) v = "(" + v.slice(0, 2) + ") " + v.slice(2);
      else if (v.length > 0) v = "(" + v;
      fields.phone.value = v;
      validate();
    });

    // Clique nas pílulas (funcionários e prazo): salva a escolha e alterna a classe .is-selected
    bodyEl.querySelectorAll(".pills").forEach((group) => {
      group.querySelectorAll(".pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          form[group.dataset.field] = pill.dataset.value;
          group.querySelectorAll(".pill").forEach((p) => p.classList.toggle("is-selected", p === pill));
        });
      });
    });

    // Abre e fecha o dropdown "Como nos conheceu?" e atualiza o texto selecionado
    const sourceBtn = $("source-btn"), sourcePanel = $("source-panel");
    sourceBtn.addEventListener("click", () => {
      const open = sourcePanel.hidden;
      sourcePanel.hidden = !open;
      sourceBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    sourcePanel.querySelectorAll(".dropdown__option").forEach((opt) => {
      opt.addEventListener("click", () => {
        form.source = opt.dataset.value;
        $("source-label").textContent = form.source;
        sourcePanel.hidden = true;
        sourceBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Link abaixo do botão para limpar tudo e voltar ao início
    $("direct-link").addEventListener("click", resetAll);

    // Ao enviar o formulário, impede o recarregamento da página e vai para a tela de sucesso (step 7)
    $("quote-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) return;
      goTo(7);
    });

    validate(); // Já checa o estado inicial (caso o usuário tenha voltado da etapa 7 ou trocado idioma)
  }

  /* =========================================================
     BLOCO 10: TELA DE SUCESSO (ETAPA 7) E RESET
     Traduz as chaves salvas em `answers` para texto legível
     e exibe o resumo final do pedido.
     ========================================================= */
  function labelOf(list, key, field) {
    const found = list.find((o) => o.key === key);
    return found ? found[field || "title"] || found.label : "—";
  }

  function renderSuccess() {
    const d = t();
    const waUrl = buildWhatsAppUrl();
    const rows = [
      [d.sumService, labelOf(d.s1, answers.service)],
      [d.sumIntegration, labelOf(d.s2, answers.integration, "label")],
      [d.sumDevice, labelOf(d.s3, answers.device, "label")],
      [d.sumStage, labelOf(d.s4, answers.stage)],
      [d.sumName, form.name],
      [d.sumBusiness, form.business]
    ];
    bodyEl.innerHTML =
      '<div class="success">' +
        '<span class="success__check">' + icon("check", 38) + "</span>" +
        '<h2 class="quiz__title">' + esc(d.successTitle) + "</h2>" +
        '<p class="quiz__hint">' + esc(d.successText) + "</p>" +
        '<a class="btn-cta" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">' + esc(d.waBtn) + '</a>' +
        '<div class="summary"><h3>' + esc(d.summaryTitle) + "</h3>" +
          rows.map((r) => '<p><span>' + esc(r[0]) + "</span><strong>" + esc(r[1]) + "</strong></p>").join("") +
        "</div>" +
        '<button type="button" class="btn-cta" id="again-btn">' + esc(d.again) + "</button>" +
      "</div>";
    $("again-btn").addEventListener("click", resetAll);
  }

  // Limpa todas as respostas e campos do formulário e volta para a página inicial
  function resetAll() {
    Object.keys(answers).forEach((k) => delete answers[k]);
    Object.keys(form).forEach((k) => { form[k] = ""; });
    showHero();
  }

  /* =========================================================
     BLOCO 11: EVENTOS GLOBAIS E INICIALIZAÇÃO
     Liga os cliques do topo/hero e executa a primeira renderização
     assim que a página abre.
     ========================================================= */
  $("start-btn").addEventListener("click", () => goTo(1)); // Botão CTA do hero abre a pergunta 1
  backBtn.addEventListener("click", () => {
    if (step <= 1) showHero(); // Se estiver na pergunta 1, volta para o hero
    else goTo(step - 1); // Senão, volta uma etapa
  });
  $("brand").addEventListener("click", (e) => {
    e.preventDefault();
    resetAll(); // Clicar na logo reseta e volta para o início
  });

  // Troca de idioma nos botões de bandeira PT/EN
  document.querySelectorAll(".lang__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (lang === btn.dataset.lang) return; // Ignora se já estiver no idioma clicado
      lang = btn.dataset.lang;
      applyStatic(); // Atualiza textos fixos e #sections
      if (step >= 1) { renderProgress(); renderStep(); } // Se estiver no quiz, atualiza a etapa aberta também
    });
  });

  $("year").textContent = new Date().getFullYear(); // Preenche o ano atual no rodapé
  applyStatic(); // Carrega os textos iniciais em PT
  showHero(); // Garante que a página abra na tela inicial
})();