/* =========================================================
   LYKOS — Landing + questionário de orçamento
   Estrutura da referência: tela única, um botão principal,
   questionário em 6 etapas no mesmo ecrã, PT/EN.
   ========================================================= */

(function () {
  "use strict"; // Ativa modo estrito do JS para evitar erros silenciosos
  const WHATSAPP_NUMBER = "5515935004599";

  /* =========================================================
     BLOCO 1: ÍCONES SVG
     ========================================================= */
  const ICONS = {
    monitor: '<rect x="5" y="9" width="38" height="27" rx="3"/><path d="M5 16h38"/><circle cx="10" cy="12.5" r="1"/><circle cx="14.5" cy="12.5" r="1"/><path d="M18 43h12M24 36v7"/><path d="M14 24l5 5 10-11"/>',
    phone: '<rect x="13" y="5" width="22" height="38" rx="3"/><path d="M19 12h10M19 18h10M19 24h6"/><circle cx="24" cy="35" r="3.5"/><path d="M22.5 35h3"/>',
    gear: '<circle cx="24" cy="24" r="7"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.7 10.7l4.2 4.2M33.1 33.1l4.2 4.2M37.3 10.7l-4.2 4.2M14.9 33.1l-4.2 4.2"/><circle cx="24" cy="24" r="2.2"/>',
    users: '<circle cx="17" cy="16" r="6"/><path d="M5 40c0-6.6 5.4-12 12-12s12 5.4 12 12"/><circle cx="34" cy="14" r="4.5"/><path d="M34 21.5c5.2 0 9.5 4.3 9.5 9.5"/><path d="M31 34l3 3 6-7"/>',
    bulb: '<path d="M24 5a13 13 0 0 1 7.5 23.6c-.9.7-1.5 1.8-1.5 3.4h-12c0-1.6-.6-2.7-1.5-3.4A13 13 0 0 1 24 5z"/><path d="M19 39h10M20.5 44h7"/>',
    rocket: '<path d="M24 4c6 4 9 11 9 19l-9 9-9-9c0-8 3-15 9-19z"/><circle cx="24" cy="18" r="4"/><path d="M15 28l-6 8 8-2M33 28l6 8-8-2M21 38c0 3 1 5 3 7 2-2 3-4 3-7"/>',
    chart: '<path d="M6 42h36"/><path d="M12 42V28M22 42V18M32 42V24M42 42V10"/><path d="M10 20l10-7 9 5 11-10"/>',
    user: '<circle cx="24" cy="15" r="7"/><path d="M8 42c0-8.8 7.2-16 16-16s16 7.2 16 16"/>',
    mail: '<rect x="5" y="10" width="38" height="28" rx="3"/><path d="M6 13l18 14 18-14"/>',
    building: '<rect x="12" y="6" width="24" height="36" rx="2"/><path d="M19 15h4M25 15h4M19 23h4M25 23h4M19 31h4M25 31h4M20 42v-6h8v6"/>',
    send: '<path d="M42 6L6 22l14 6 6 14 16-36z"/><path d="M20 28L42 6"/>',
    check: '<path d="M8 25l11 11L40 12"/>'
  };

  function icon(name, size) {
    return '<svg viewBox="0 0 48 48" width="' + (size || 30) + '" height="' + (size || 30) +
      '" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ICONS[name] + "</svg>";
  }

  /* =========================================================
     BLOCO 2: DICIONÁRIO DE TEXTOS (PT / EN)
     ========================================================= */
  const T = {
    pt: {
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

      s1Title: 'O que você <span class="text-red">precisa</span>?',
      s1Hint: "Escolha a opção que melhor descreve a sua necessidade.",
      s1: [
        { key: "site", color: "blue", icon: "monitor", title: "Site comercial", desc: "Um site profissional e rápido que apresenta seu negócio, passa confiança e leva clientes novos até você." },
        { key: "cardapio", color: "purple", icon: "phone", title: "Cardápio online", desc: "Cardápio digital com fotos e preços que o cliente abre no celular e faz o pedido na hora, direto com você." },
        { key: "automacao", color: "magenta", icon: "gear", title: "Automação", desc: "Tarefas repetitivas acontecem sozinhas. Você economiza horas por semana e reduz erros no dia a dia." },
        { key: "crm", color: "red", icon: "users", title: "CRM sob medida", desc: "Um painel para organizar clientes, orçamentos e vendas, para nenhuma oportunidade se perder." }
      ],

      s2Title: "Precisa se conectar a algum sistema que você já usa?",
      s2: [
        { key: "sim", label: "Sim, com sistemas que já uso no negócio" },
        { key: "nao", label: "Não, começa do zero, sem depender de outro sistema" },
        { key: "naosei", label: "Ainda não sei, preciso de ajuda para avaliar" }
      ],

      s3Title: "Onde seus clientes vão usar?",
      s3: [
        { key: "celular", label: "Principalmente no celular" },
        { key: "computador", label: "Principalmente no computador" },
        { key: "ambos", label: "Nos dois, celular e computador" }
      ],

      s4Title: "Em que ponto está o seu projeto?",
      s4: [
        { key: "ideia", tint: "purple", icon: "bulb", title: "Ainda é só uma ideia", desc: "Você sabe o que quer resolver e precisa de alguém para tirar do papel do jeito certo." },
        { key: "evoluir", tint: "blue", icon: "rocket", title: "Já tenho algo e quero evoluir", desc: "Já existe um site, cardápio ou processo funcionando e você quer deixar ele profissional." },
        { key: "escalar", tint: "red", icon: "chart", title: "Já vendo e quero escalar", desc: "O negócio já vende e você precisa de estrutura para crescer sem perder o controle." }
      ],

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
      submit: "Enviar pedido pelo WhatsApp",
      lgpdNote: "Seus dados não ficam salvos neste site. Ao enviar, as informações seguem direto para o nosso WhatsApp apenas para elaboração do seu orçamento.",
      privacyBtn: "Ver política de privacidade",
      direct: "Prefere começar de novo? Voltar ao início",

      successTitle: "Recebemos o seu pedido!",
      successText: "Obrigado pela confiança. Em breve entramos em contato com uma proposta clara, sem compromisso.",
      waBtn: "Abrir WhatsApp com meu pedido",
      waHeader: "Olá! Quero um orçamento com a Lykos. Segue o resumo:",
      summaryTitle: "Resumo do seu pedido",
      sumService: "O que você precisa", sumIntegration: "Integração", sumDevice: "Onde vai usar",
      sumStage: "Momento do projeto", sumName: "Nome", sumBusiness: "Negócio",
      again: "Voltar ao início",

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

        /* =========================================================
           PORTFÓLIO (TEXTOS DA SEÇÃO E LISTA DE PROJETOS — PT)
           Tudo o que aparece na seção #portfolio sai daqui.
           ========================================================= */
        portfolioTitle: "Projetos em Destaque", // Título principal
        portfolioSub: "Soluções reais feitas para simplificar o dia a dia e gerar mais clientes.", // Subtítulo abaixo do título
        projects: [
          // --- Card 1 ---
          { img: "assets/ilustracoes/cardapio.webp", 
            alt: "Cardápio Digital com WhatsApp", 
            tag: "Cardápio Digital", 
            title: "Vilma Refeições", 
            desc: "Cardápio interativo para celular com pedido estruturado indo direto para o WhatsApp da loja." },
          
            // --- Card 2 ---
            { img: "assets/ilustracoes/crm.webp", 
            alt: "Sistema de Prontuário Eletrônico Syscare", 
            tag: "Sistema Web", 
            title: "Syscare", 
            desc: "Prontuário eletrônico completo com fluxo clínico organizado para ambulatório acadêmico." },
         
         // --- Card 3 ---
            { img: "assets/ilustracoes/automacao.webp", 
            alt: "Automação de Alertas de Estoque", 
            tag: "Automação", 
            title: "Controle de Estoque", 
            desc: "Alertas automáticos por e-mail para produtos próximos do vencimento em planilhas de refrigerados." },
         
          // --- Card 4 ---    
            { img: "assets/ilustracoes/site.webp", 
            alt: "Site Institucional e Landing Page", 
            tag: "Site & Conversão", 
            title: "Landing Pages Locais", 
            desc: "Páginas rápidas, responsivas e integradas ao WhatsApp para prestadores de serviço e comércios." }
        ],
        ctaTitle: "Pronto para o seu negócio vender mais?",
        ctaLead: "Responda a poucas perguntas e receba uma proposta sob medida. Leva menos de 2 minutos."
      }
    },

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
      submit: "Send request via WhatsApp",
      lgpdNote: "Your data is not stored on this website. When sent, the information goes directly to our WhatsApp solely to prepare your quote.",
      privacyBtn: "View privacy policy",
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

        /* =========================================================
           PORTFOLIO (SECTION TEXTS & PROJECT LIST — EN)
           Espelho em inglês dos mesmos cards acima.
           ========================================================= */
        portfolioTitle: "Featured Projects",
        portfolioSub: "Real solutions built to simplify daily operations and bring in more customers.",
        projects: [
          // --- Card 1 ---
          { img: "assets/ilustracoes/cardapio.webp", 
            alt: "Digital Menu with WhatsApp", 
            tag: "Digital Menu", 
            title: "Vilma Refeições", 
            desc: "Interactive mobile menu sending structured orders straight to the store's WhatsApp." },
          
          // --- Card 2 ---
            { img: "assets/ilustracoes/crm.webp", 
            alt: "Syscare Electronic Medical Record System", 
            tag: "Web System", 
            title: "Syscare", 
            desc: "Complete electronic medical record with organized clinical workflow for an academic clinic." },
          
          // --- Card 3 ---
            { img: "assets/ilustracoes/automacao.webp", 
            alt: "Inventory Expiration Alerts Automation", 
            tag: "Automation", 
            title: "Inventory Control", 
            desc: "Automated email alerts for products nearing expiration in cold storage spreadsheets." },
          
          // --- Card 4 ---
            { img: "assets/ilustracoes/site.webp", 
            alt: "Business Website and Landing Page", 
            tag: "Site & Conversion", 
            title: "Local Landing Pages", 
            desc: "Fast, responsive pages integrated with WhatsApp for service providers and local businesses." }
        ],
        ctaTitle: "Ready for your business to sell more?",
        ctaLead: "Answer a few questions and get a tailored proposal. It takes less than 2 minutes."
      }
    }
  };

  /* =========================================================
     BLOCO 3: ESTADO DO SITE E REFERÊNCIAS DO HTML
     ========================================================= */
  let lang = "pt";
  let step = 0;
  let carouselInterval = null; // Guarda o timer do carrossel para evitar duplicação ao trocar idioma
  const answers = {};
  const form = { name: "", business: "", email: "", phone: "", employees: "", source: "", deadline: "", desc: "" };

  const $ = (id) => document.getElementById(id);
  const heroEl = $("hero"), quizEl = $("quiz"), bodyEl = $("quiz-body"), backBtn = $("back-btn"), sectionsEl = $("sections");

  function t() { return T[lang]; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* =========================================================
     BLOCO 4: TEXTOS FIXOS E IDIOMA
     ========================================================= */
  function applyStatic() {
    const d = t();
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    $("brand-tag").textContent = d.tag;
    $("back-label").textContent = d.back;
    $("hero-title").textContent = d.heroTitle;
    $("hero-subtitle").textContent = d.heroSub;
    $("start-btn").textContent = d.cta;
    $("proof-line").innerHTML = d.proof;
    $("quiz-slogan").textContent = d.slogan;
    $("footer-rights").textContent = d.rights;

    const items = d.segments.concat(d.segments);
    $("marquee-track").innerHTML = items.map((s) => "<span>" + esc(s) + "</span>").join("");

    renderSections();

    document.querySelectorAll(".lang__btn").forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  /* =========================================================
     BLOCO 5: SEÇÕES DA PÁGINA INICIAL (#sections)
     ========================================================= */
  function sectionHead(eyebrow, title, lead) {
    return '<div class="section__head reveal"><p class="eyebrow">' + esc(eyebrow) + "</p>" +
      '<h2 class="section__title">' + esc(title) + "</h2>" +
      (lead ? '<p class="section__lead">' + esc(lead) + "</p>" : "") + "</div>";
  }

  function renderSections() {
    const d = t(), sec = d.sec;
    sectionsEl.innerHTML =
      // Seção #solucoes
      '<section class="section" id="solucoes"><div class="container">' +
        sectionHead(sec.solEyebrow, sec.solTitle, sec.solLead) +
        '<div class="cards-2x2 cards-2x2--section">' + d.s1.map((o) =>
          '<button type="button" class="pick-card pick-card--' + o.color + ' reveal" data-service="' + o.key + '">' +
            '<span class="pick-card__icon">' + icon(o.icon, 30) + "</span>" +
            '<span class="pick-card__title">' + esc(o.title) + "</span>" +
            '<span class="pick-card__desc">' + esc(o.desc) + "</span>" +
          "</button>").join("") + "</div>" +
      "</div></section>" +

      // Seção #para-quem
      '<section class="section section--alt" id="para-quem"><div class="container">' +
        sectionHead(sec.whoEyebrow, sec.whoTitle, sec.whoLead) +
        '<div class="segments">' + sec.who.map((w) =>
          '<article class="segment reveal"><h3>' + esc(w[0]) + "</h3><p>" + esc(w[1]) + "</p></article>").join("") + "</div>" +
      "</div></section>" +

      // Seção #como-funciona
      '<section class="section" id="como-funciona"><div class="container">' +
        sectionHead(sec.howEyebrow, sec.howTitle, sec.howLead) +
        '<div class="steps">' + sec.how.map((w, i) =>
          '<article class="step reveal"><span class="step__num">0' + (i + 1) + "</span><h3>" + esc(w[0]) + "</h3><p>" + esc(w[1]) + "</p></article>").join("") + "</div>" +
      "</div></section>" +

      // Seção #portfolio: logo (Lykos2.jpeg) + carrossel automático de projetos
      '<section class="section section--alt" id="portfolio" aria-labelledby="portfolio-title"><div class="container">' +
        '<div class="portfolio-header reveal">' +
          '<img src="assets/Lykos2.jpeg" alt="Logo Lykos" class="portfolio-logo" loading="lazy">' +
          '<h2 class="section__title" id="portfolio-title">' + esc(sec.portfolioTitle) + "</h2>" +
          '<p class="portfolio-sub">' + esc(sec.portfolioSub) + "</p>" +
        "</div>" +
        '<div class="carousel-wrapper reveal" id="portfolioCarousel">' +
          '<button type="button" class="carousel-btn prev" id="carouselPrev" aria-label="Projeto anterior">&#10094;</button>' +
          '<div class="carousel-track" id="carouselTrack">' +
            sec.projects.map((p) =>
              '<article class="project-card">' +
                '<div class="project-thumb"><img src="' + p.img + '" alt="' + esc(p.alt) + '" loading="lazy"></div>' +
                '<div class="project-info">' +
                  '<span class="project-tag">' + esc(p.tag) + "</span>" +
                  "<h3>" + esc(p.title) + "</h3>" +
                  "<p>" + esc(p.desc) + "</p>" +
                "</div>" +
              "</article>").join("") +
          "</div>" +
          '<button type="button" class="carousel-btn next" id="carouselNext" aria-label="Próximo projeto">&#10095;</button>' +
        "</div>" +
      "</div></section>" +

      // Faixa final de chamada para ação
      '<section class="section"><div class="container"><div class="cta-band reveal">' +
        '<h2 class="section__title">' + esc(sec.ctaTitle) + "</h2>" +
        '<p class="section__lead">' + esc(sec.ctaLead) + "</p>" +
        '<button type="button" class="btn-cta" data-start="1">' + esc(d.cta) + "</button>" +
      "</div></div></section>";

    sectionsEl.querySelectorAll("[data-service]").forEach((el) => {
      el.addEventListener("click", () => {
        answers.service = el.dataset.service;
        goTo(2);
      });
    });

    sectionsEl.querySelectorAll("[data-start]").forEach((el) => {
      el.addEventListener("click", () => goTo(1));
    });

    initCarousel();
    initReveal();
  }

  /* =========================================================
     BLOCO 5.1: CARROSSEL AUTOMÁTICO DO PORTFÓLIO
     ========================================================= */
  function initCarousel() {
    if (carouselInterval) {
      clearInterval(carouselInterval);
      carouselInterval = null;
    }

    const track = $("carouselTrack");
    const prevBtn = $("carouselPrev");
    const nextBtn = $("carouselNext");
    const wrapper = $("portfolioCarousel");

    if (!track || !prevBtn || !nextBtn || !wrapper) return;

    const getStep = () => {
      const card = track.querySelector(".project-card");
      return card ? card.offsetWidth + 20 : 300;
    };

    const scrollNext = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 5) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: getStep(), behavior: "smooth" });
      }
    };

    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -getStep(), behavior: "smooth" });
    });

    nextBtn.addEventListener("click", scrollNext);

    const startAuto = () => {
      if (carouselInterval) clearInterval(carouselInterval);
      carouselInterval = setInterval(scrollNext, 3500);
    };

    const pauseAuto = () => {
      if (carouselInterval) {
        clearInterval(carouselInterval);
        carouselInterval = null;
      }
    };

    wrapper.addEventListener("mouseenter", pauseAuto);
    wrapper.addEventListener("mouseleave", startAuto);
    wrapper.addEventListener("touchstart", pauseAuto, { passive: true });
    wrapper.addEventListener("touchend", startAuto, { passive: true });

    startAuto();
  }

  /* =========================================================
     BLOCO 6: ANIMAÇÃO DE APARECER NO SCROLL (.reveal)
     ========================================================= */
  let revealObserver = null;
  function initReveal() {
    const els = sectionsEl.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  /* =========================================================
     BLOCO 7: NAVEGAÇÃO ENTRE TELA INICIAL E QUIZ
     ========================================================= */
  function showHero() {
    step = 0;
    heroEl.hidden = false;
    sectionsEl.hidden = false;
    quizEl.hidden = true;
    backBtn.hidden = true;
    window.scrollTo({ top: 0 });
  }

  function renderProgress() {
    const shown = Math.min(step, 6);
    const pct = Math.round((shown / 6) * 100);
    $("progress-label").textContent = t().question(shown);
    $("progress-pct").textContent = pct + "%";
    $("progress-fill").style.width = pct + "%";

    let dots = "";
    for (let i = 1; i <= 6; i++) {
      dots += '<span class="dot' + (i < shown ? " is-done" : i === shown ? " is-current" : "") + '"></span>';
    }
    $("progress-dots").innerHTML = dots;
  }

  function goTo(next) {
    step = next;
    heroEl.hidden = true;
    sectionsEl.hidden = true;
    quizEl.hidden = false;
    backBtn.hidden = step === 7;
    renderProgress();
    renderStep();
    window.scrollTo({ top: 0 });
  }

  function choose(field, key, el) {
    answers[field] = key;
    if (el) el.classList.add("is-picked");
    window.setTimeout(() => goTo(step + 1), 190);
  }

  /* =========================================================
     BLOCO 8: RENDERIZAÇÃO DAS ETAPAS 1 A 5 DO QUIZ
     ========================================================= */
  function stepHead(title, hint) {
    return '<h2 class="quiz__title">' + title + "</h2>" +
      (hint ? '<p class="quiz__hint">' + esc(hint) + "</p>" : "");
  }

  function renderStep() {
    const d = t();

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

    if (step === 6) {
      renderForm();
      return;
    }

    if (step === 7) {
      renderSuccess();
    }
  }

  /* =========================================================
     BLOCO 9: FORMULÁRIO (ETAPA 6), VALIDAÇÃO E MÁSCARA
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
        '<p class="lgpd-note">' + esc(d.lgpdNote) + ' <button type="button" class="privacy-link" id="openPrivacyModal">' + esc(d.privacyBtn) + ".</button></p>" +
        '<button type="button" class="direct-link" id="direct-link">' + esc(d.direct) + "</button>" +
      "</form>";

    const fields = { name: $("f-name"), business: $("f-business"), email: $("f-email"), phone: $("f-phone"), desc: $("f-desc") };
    const submitBtn = $("submit-btn");

    // Salva os valores digitados no objeto `form` e libera/bloqueia o botão Enviar
    function validate() {
      // 1. Copia o texto atual de cada campo da tela para o objeto `form`
      form.name = fields.name.value;
      form.business = fields.business.value;
      form.email = fields.email.value;
      form.phone = fields.phone.value;
      form.desc = fields.desc.value;

      // 2. Testa se os 4 campos obrigatórios estão em um formato válido
      const ok =
        form.name.trim().length >= 2 &&                            // Nome: mínimo 2 caracteres (ignorando espaços)
        form.business.trim().length >= 2 &&                        // Negócio: mínimo 2 caracteres (ignorando espaços)
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&    // E-mail: formato algo@dominio.com (aceita Gmail, Yahoo, Outlook, etc.)
        form.phone.replace(/\D/g, "").length >= 10;                // Telefone: remove () - e espaços; exige mínimo 10 dígitos

      // 3. Se tudo estiver certo (ok = true), ativa o botão; senão, mantém bloqueado (disabled)
      submitBtn.disabled = !ok;
      return ok;
    }

    Object.values(fields).forEach((el) => el.addEventListener("input", validate));

    fields.phone.addEventListener("input", () => {
      let v = fields.phone.value.replace(/\D/g, "").slice(0, 11);
      if (v.length > 6) v = "(" + v.slice(0, 2) + ") " + v.slice(2, 7) + "-" + v.slice(7);
      else if (v.length > 2) v = "(" + v.slice(0, 2) + ") " + v.slice(2);
      else if (v.length > 0) v = "(" + v;
      fields.phone.value = v;
      validate();
    });

    bodyEl.querySelectorAll(".pills").forEach((group) => {
      group.querySelectorAll(".pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          form[group.dataset.field] = pill.dataset.value;
          group.querySelectorAll(".pill").forEach((p) => p.classList.toggle("is-selected", p === pill));
        });
      });
    });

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

    $("direct-link").addEventListener("click", resetAll);

    $("quote-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) return;
      goTo(7);
    });

    validate();
  }

  /* =========================================================
     BLOCO 10: TELA DE SUCESSO (ETAPA 7) E RESET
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
        '<a class="btn-cta" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">' + esc(d.waBtn) + "</a>" +
        '<div class="summary"><h3>' + esc(d.summaryTitle) + "</h3>" +
          rows.map((r) => "<p><span>" + esc(r[0]) + "</span><strong>" + esc(r[1]) + "</strong></p>").join("") +
        "</div>" +
        '<button type="button" class="btn-cta" id="again-btn">' + esc(d.again) + "</button>" +
      "</div>";
    $("again-btn").addEventListener("click", resetAll);
  }

  function resetAll() {
    Object.keys(answers).forEach((k) => delete answers[k]);
    Object.keys(form).forEach((k) => { form[k] = ""; });
    showHero();
  }

  /* =========================================================
     BLOCO 11: EVENTOS GLOBAIS, MODAL LGPD E INICIALIZAÇÃO
     ========================================================= */
  $("start-btn").addEventListener("click", () => goTo(1));
  backBtn.addEventListener("click", () => {
    if (step <= 1) showHero();
    else goTo(step - 1);
  });
  $("brand").addEventListener("click", (e) => {
    e.preventDefault();
    resetAll();
  });

  // Delegação de eventos para o Modal de Política de Privacidade (funciona mesmo após re-renderizar o formulário)
  document.addEventListener("click", (e) => {
    const modal = $("privacyModal");
    if (!modal) return;

    if (e.target.id === "openPrivacyModal") {
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
    } else if (e.target.id === "closePrivacyModal" || e.target === modal) {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
    }
  });

  document.addEventListener("keydown", (e) => {
    const modal = $("privacyModal");
    if (e.key === "Escape" && modal && !modal.hidden) {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
    }
  });

  document.querySelectorAll(".lang__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (lang === btn.dataset.lang) return;
      lang = btn.dataset.lang;
      applyStatic();
      if (step >= 1) { renderProgress(); renderStep(); }
    });
  });

  $("year").textContent = new Date().getFullYear();
  applyStatic();
  showHero();
})();