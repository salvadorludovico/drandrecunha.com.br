// Todo o texto visível do site, em português e inglês. A estrutura das duas línguas é a mesma.

export type Idioma = "pt" | "en";

const pt = {
  html: "pt-BR",
  caminho: "/",
  titulo: "Dr. André Marquez Cunha · Ginecologista e psicanalista em Goiânia",
  descricao:
    "Ginecologista e psicanalista em Goiânia, com consultas presenciais e online. Tratamento de disfunções sexuais, questões do desejo e dos relacionamentos, unindo medicina e psicanálise. Professor da Faculdade de Medicina da UFG.",
  pular: "Pular para o conteúdo",
  mensagemWhatsapp: "Olá, gostaria de agendar uma consulta com o Dr. André Marquez Cunha.",
  idioma: { rotulo: "Idioma", pt: "Português", en: "English" },
  nav: {
    secoes: "Seções",
    temas: "Temas",
    abordagem: "Abordagem",
    sobre: "Sobre",
    perguntas: "Perguntas",
    agendar: "Agendar",
    sobreTitulo: "Ginecologista, psicanalista e professor da UFG",
    sobreTexto:
      "Ginecologia e obstetrícia, urologia e andrologia, sexualidade humana, terapia sexual e psicanálise no Campo Freudiano.",
    menuAbrir: "Abrir menu",
    menuFechar: "Fechar menu",
    temasLinha: "Corpo, desejo, vínculos e identidade",
    abordagemLinha: "Médico e psicanalista no mesmo consultório",
    sobreLinha: "Formação, carta e currículo Lattes",
    perguntasLinha: "Online, convênio e sigilo",
  },
  pendente: { foto: "foto profissional", confirmar: "confirmar", whatsapp: "número do WhatsApp" },
  hero: {
    fotoAlt: "Dr. André Marquez Cunha em seu consultório",
    credencial: "Ginecologista · Psicanalista · Professor da UFG",
    frase: "O que acontece na sua vida sexual raramente é só físico.",
    destaque: "Ou só emocional.",
    agendar: "Agendar consulta",
    conhecer: "Conhecer a abordagem ↓",
    lugar: "Goiânia e online · Hora marcada e sigilo",
    rolar: "Role para abrir",
  },
  pilha: {
    aria: "Formação e sociedades científicas",
    rotulo: "Formação e sociedades",
    itens: [
      [
        { sigla: "UFG", nome: "Professor da Faculdade de Medicina" },
        { sigla: "UNIFESP", nome: "Mestrado e doutorado" },
      ],
      [
        { sigla: "FEBRASGO", nome: "Federação Brasileira das Associações de Ginecologia e Obstetrícia" },
        { sigla: "SGGO", nome: "Comissão de Sexologia da Sociedade Goiana de Ginecologia e Obstetrícia" },
      ],
      [
        { sigla: "ISSM", nome: "International Society for Sexual Medicine" },
        { sigla: "SLAMS", nome: "Sociedade Latino-Americana de Medicina Sexual" },
      ],
      [
        { sigla: "ABEMSS", nome: "Associação Brasileira de Estudos em Medicina e Saúde Sexual" },
        { sigla: "Campo Freudiano", nome: "Formação contínua em psicanálise" },
      ],
    ],
  },
  abordagem: {
    rotulo: "A abordagem",
    frase: "Um único médico para as duas metades do problema:",
    destaque: "o corpo e o desejo.",
    medicoTitulo: "O ginecologista",
    medicoTexto:
      "Examina, investiga hormônios, revê medicamentos e trata o que é orgânico: dor, disfunção, efeitos de doenças.",
    psiTitulo: "O psicanalista",
    psiTexto:
      "Escuta o que o sintoma diz sobre a sua vida, os seus vínculos e o seu desejo. O sintoma sexual raramente é o problema inteiro. Às vezes, é a porta de entrada.",
  },
  temas: {
    rotulo: "Explore os temas",
    titulo: "Talvez você tenha chegado aqui por um destes motivos",
    fecho: "São queixas mais comuns do que se fala, e quase sempre tratáveis.",
    fechoLink: "O primeiro passo é uma conversa →",
    itens: [
      { titulo: "Desejo", texto: "Desejo que sumiu, que sobra, que não encontra o outro." },
      { titulo: "Dor", texto: "Dor na relação, vaginismo, vulvodínia." },
      { titulo: "Desempenho", texto: "Disfunção erétil, ejaculação precoce ou retardada, ansiedade na hora H." },
      { titulo: "Vínculos", texto: "Crises no casamento e dificuldade de se relacionar." },
      { titulo: "Identidade", texto: "Orientação sexual e identidade de gênero, sem julgamento." },
      { titulo: "Corpo e hormônios", texto: "Doenças, medicamentos e hormônios que mudam a resposta sexual." },
    ],
  },
  metodo: {
    rotulo: "Como é o tratamento",
    titulo: "Um método, não uma receita",
    passos: [
      {
        titulo: "Escuta",
        texto: "A primeira consulta começa pela sua história, sem pressa: o que incomoda, desde quando, o que já foi tentado.",
      },
      {
        titulo: "Investigação",
        texto: "Exame clínico e, quando indicado, exames laboratoriais, avaliação hormonal e revisão dos medicamentos em uso.",
      },
      {
        titulo: "Plano",
        texto:
          "Você sai entendendo o que está acontecendo e qual caminho é proposto: tratamento médico, terapia sexual, psicanálise ou a combinação delas.",
      },
      {
        titulo: "Acompanhamento",
        texto: "Retornos para avaliar o que mudou e ajustar o rumo. O que importa é a diferença na sua vida, não só nos exames.",
      },
    ],
  },
  sobre: {
    rotulo: "Sobre",
    fotoAlt: "Dr. André Marquez Cunha de jaleco, em retrato de estúdio",
    eventoAlt: "Dr. André Marquez Cunha de terno, com crachá, em um congresso científico",
    eventoLegenda: "Em congresso científico",
    titulo: "Ginecologista, psicanalista e professor da Faculdade de Medicina da Universidade Federal de Goiás.",
    carta: [
      "A medicina me ensinou a examinar o corpo: a urologia e a andrologia, a ginecologia e a obstetrícia, a medicina fetal, o mestrado e o doutorado. Durante o doutorado, estudei teatro por três anos, e ali aprendi algo que nenhum livro de medicina ensina: escutar de verdade o que uma pessoa diz, e o que ela não consegue dizer.",
      "Depois vieram a sexualidade humana, a sexologia, a terapia cognitivo-comportamental e, por fim, a psicanálise. Hoje meu trabalho é ajudar cada paciente a se alinhar ao próprio desejo.",
    ],
    formacaoAbrir: "Ver a formação completa",
    lattes: "Currículo Lattes ↗",
    formacao: [
      { item: "1991 · Graduação em Medicina, Universidade Federal de Goiás (UFG)" },
      { item: "1993 · Aperfeiçoamento em Urologia e Andrologia, Hospital Geral do Exército de Brasília" },
      { item: "1996 · Residência em Ginecologia e Obstetrícia, Hospital do Servidor Público Estadual de São Paulo (IAMSPE)" },
      { item: "1995 · Título de especialista em Ginecologia e Obstetrícia (TEGO), AMB/FEBRASGO" },
      { item: "1999 · Especialização em Medicina Fetal, Clínica Fetus" },
      { item: "2000 · Mestrado em Obstetrícia, Universidade Federal de São Paulo (UNIFESP)" },
      { item: "2004 · Formação de ator, Oficina de Atores Nilton Travesso, São Paulo" },
      { item: "2005 · Doutorado em Ciências, UNIFESP" },
      { item: "2005 · Área de atuação em Medicina Fetal, AMB/FEBRASGO" },
      { item: "2010 · Especialização em Administração Hospitalar e de Sistemas de Saúde, Fundação Getulio Vargas (FGV)" },
      { item: "2016 · Especialização em Sexualidade Humana, Universidade de São Paulo (USP)" },
      { item: "2016 · Área de atuação em Sexologia, AMB/FEBRASGO" },
      { item: "2020 · Formação em Terapia Cognitivo-Comportamental" },
      { item: "Formação contínua em Psicanálise, IPP · Campo Freudiano" },
      { item: "Professor adjunto da Faculdade de Medicina da UFG, por concurso público, e professor nas Faculdades Alfredo Nasser" },
      { item: "Membro da Comissão de Sexologia da Sociedade Goiana de Ginecologia e Obstetrícia (SGGO)" },
    ] as { item: string; pendente?: string }[],
  },
  perguntas: {
    rotulo: "Antes de agendar",
    titulo: "Perguntas frequentes",
    nota: "Dúvidas sobre o seu caso são respondidas em consulta, onde podem ser avaliadas com cuidado.",
    itens: [
      {
        p: "Preciso de encaminhamento médico?",
        r: "Não. Você pode agendar diretamente. Se tiver exames ou relatórios de outros médicos, leve à consulta.",
      },
      {
        p: "Atende por convênio?",
        r: "O atendimento é particular. No agendamento, você recebe as orientações para pedir reembolso, se o seu plano oferecer.",
        pendente: true,
      },
      {
        p: "Posso ir com meu parceiro ou parceira?",
        r: "Sim. Algumas queixas são tratadas melhor quando o casal participa de parte do processo.",
        pendente: true,
      },
      {
        p: "O atendimento é para pessoas LGBTQIAPN+?",
        r: "Sim. O consultório recebe todas as pessoas com o mesmo respeito e o mesmo rigor.",
      },
      {
        p: "Há atendimento online?",
        r: "Sim. Quem preferir pode fazer a consulta online, por vídeo, com o mesmo sigilo do consultório. O atendimento presencial é em Goiânia.",
      },
      {
        p: "Posso tirar uma dúvida pelo WhatsApp?",
        r: "O WhatsApp é usado apenas para agendamento. Dúvidas sobre o seu caso são respondidas em consulta, onde podem ser avaliadas com cuidado. Perguntas gerais sobre sexualidade, sem relação com casos pessoais, podem ser enviadas e algumas viram conteúdo informativo.",
      },
      {
        p: "Quanto tempo dura o tratamento?",
        r: "Depende da queixa e de cada pessoa. A primeira consulta serve justamente para propor um caminho e uma estimativa.",
      },
    ] as { p: string; r: string; pendente?: boolean }[],
  },
  agendar: {
    rotulo: "Agendamento",
    titulo: "O primeiro passo é uma conversa.",
    texto:
      "Agende pelo WhatsApp do consultório. Consulta presencial em Goiânia ou online, por vídeo, sempre com hora marcada. Você recebe um lembrete na véspera.",
    botao: "Agendar pelo WhatsApp",
    oficial: "Este é o único número oficial do consultório. Desconfie de mensagens de outros números em nome do Dr. André.",
    endereco: "Endereço",
    cep: "CEP",
    referencia: "Perto do Clube Jaó",
    abrirMapa: "Abrir no mapa ↗",
    chegada: "Chegada",
    chegadaTexto: "Estacionamento no local. Ao chegar, avise pelo WhatsApp e o portão será aberto.",
    horarios: "Horários",
    horariosTexto: "Segunda a sexta, também à noite.",
  },
  mapa: {
    rotulo: "Como chegar",
    aria: "Mapa com a localização do consultório",
    nome: "Consultório Dr. André Marquez Cunha",
    bairro: "Setor Jaó · Goiânia",
    carregando: "Carregando mapa…",
    semMapa: "Não foi possível carregar o mapa.",
    recarregar: "Tentar de novo",
    calcular: "Ver quanto tempo leva daqui",
    calculando: "Localizando você…",
    privacidade:
      "Sua localização fica no seu navegador; só as coordenadas vão ao serviço de rotas do OpenStreetMap.",
    negado: "Sem acesso à localização. Use os botões abaixo para traçar a rota.",
    longe: (km: string) => `Você está a ${km} km de Goiânia. A consulta também pode ser online, por vídeo.`,
    carro: "de carro",
    bike: "de bicicleta",
    erroRota: "Não foi possível calcular a rota agora. Use os botões abaixo.",
    km: (km: string) => `${km} km`,
  },
  consultorio: {
    aria: "Ilustração interativa do consultório: divã, poltrona, luminária, quadro e estante",
    dica: "Toque nos objetos do consultório.",
    luzLigar: "Acender a luz",
    luzApagar: "Apagar a luz",
    itens: {
      diva: {
        titulo: "O divã",
        texto: "Na psicanálise, você fala livremente, no seu tempo. Deitado, fica mais fácil dizer o que, olhando nos olhos, ficaria guardado.",
      },
      poltrona: {
        titulo: "A poltrona",
        texto: "O analista se senta atrás e escuta, sem pressa e sem julgamento. Uma escuta que o Dr. André aprendeu no teatro e afinou na psicanálise.",
      },
      luminaria: {
        titulo: "A luz",
        texto: "Um consultório numa casa reservada, com luz baixa e sigilo. Toque de novo para acender ou apagar.",
      },
      quadro: {
        titulo: "Do corpo ao desejo",
        texto: "O traço do logotipo do Dr. André: uma linha só, que liga o corpo ao desejo.",
      },
      estante: {
        titulo: "A ciência",
        texto: "Ginecologista, mestre e doutor, professor da Faculdade de Medicina da UFG. A escuta se apoia na medicina.",
      },
    },
  },
  // Versão de teste /teste/emocoes/: travessia pelas emoções antes do resto da página.
  // Resolução CFM nº 2.336/2023: sem promessa de cura ou resultado, sem susto, sem diagnóstico do leitor.
  emocoes: {
    frase: "Nem tudo o que a gente sente cabe numa palavra.",
    destaque: "Mas dá para começar por uma.",
    rolar: "Role devagar",
    cenas: [
      { nome: "Ansiedade", frase: "Às vezes o pensamento corre na frente, e o corpo tenta acompanhar." },
      { nome: "Medo", frase: "Há medos que ainda não têm nome. Eles também merecem ser ouvidos." },
      { nome: "Tristeza e luto", frase: "Perder alguém, ou uma parte da vida, pede tempo. E, às vezes, companhia." },
      { nome: "Raiva", frase: "A raiva costuma guardar algo importante. Vale escutar o que ela diz." },
      { nome: "Vazio", frase: "E há dias em que falta alguma coisa que nem se sabe nomear." },
    ],
    calma: {
      rotulo: "Um lugar para falar",
      titulo: "Nada disso precisa ser carregado em silêncio.",
      texto:
        "Na psicanálise, você fala no seu ritmo, e o que sente pode, aos poucos, ganhar palavras. O Dr. André Marquez Cunha, médico e psicanalista, atende em Goiânia e online, com hora marcada e sigilo.",
      conhecer: "Conhecer a abordagem ↓",
    },
  },
  versoes: {
    botao: "Versões do site",
    titulo: "Versões do site",
    nota: "Para comparar. Some quando uma versão for escolhida.",
    itens: [
      { id: "foto", nome: "Foto", descricao: "Primeira tela com a foto do Dr. André" },
      { id: "consultorio", nome: "Consultório", descricao: "Primeira tela com o consultório interativo" },
      { id: "portal", nome: "Portal", descricao: "Primeira tela fechada que se abre ao rolar" },
      { id: "emocoes", nome: "Emoções", descricao: "Uma travessia pelas emoções ao rolar a página" },
    ],
  },
  rodape: {
    especialidade: "Ginecologista",
    atuacao: "Atuação em medicina sexual e psicanálise · Professor da Faculdade de Medicina da UFG",
    cidade: "Goiânia (GO)",
  },
};

export type Textos = typeof pt;

const en: Textos = {
  html: "en",
  caminho: "/en/",
  titulo: "Dr. André Marquez Cunha · Gynecologist and psychoanalyst in Goiânia, Brazil",
  descricao:
    "Gynecologist and psychoanalyst in Goiânia, Brazil, seeing patients in person and online. Treatment of sexual dysfunction, desire and relationship issues, bringing medicine and psychoanalysis together. Professor at the Federal University of Goiás School of Medicine.",
  pular: "Skip to content",
  mensagemWhatsapp: "Hello, I would like to book an appointment with Dr. André Marquez Cunha.",
  idioma: { rotulo: "Language", pt: "Português", en: "English" },
  nav: {
    secoes: "Sections",
    temas: "Topics",
    abordagem: "Approach",
    sobre: "About",
    perguntas: "FAQ",
    agendar: "Book",
    sobreTitulo: "Gynecologist, psychoanalyst and professor at UFG",
    sobreTexto:
      "Gynecology and obstetrics, urology and andrology, human sexuality, sex therapy and psychoanalysis in the Freudian Field.",
    menuAbrir: "Open menu",
    menuFechar: "Close menu",
    temasLinha: "Body, desire, relationships and identity",
    abordagemLinha: "Physician and psychoanalyst in the same office",
    sobreLinha: "Training, letter and Lattes CV",
    perguntasLinha: "Online visits, insurance and confidentiality",
  },
  pendente: { foto: "professional photo", confirmar: "to confirm", whatsapp: "WhatsApp number" },
  hero: {
    fotoAlt: "Dr. André Marquez Cunha in his office",
    credencial: "Gynecologist · Psychoanalyst · Professor at UFG",
    frase: "What happens in your sex life is rarely just physical.",
    destaque: "Or just emotional.",
    agendar: "Book an appointment",
    conhecer: "See the approach ↓",
    lugar: "Goiânia and online · By appointment, in confidence",
    rolar: "Scroll to open",
  },
  pilha: {
    aria: "Education and scientific societies",
    rotulo: "Education and societies",
    itens: [
      [
        { sigla: "UFG", nome: "Professor, School of Medicine" },
        { sigla: "UNIFESP", nome: "Master's and PhD" },
      ],
      [
        { sigla: "FEBRASGO", nome: "Brazilian Federation of Gynecology and Obstetrics Associations" },
        { sigla: "SGGO", nome: "Sexology Committee, Goiás Society of Obstetrics and Gynecology" },
      ],
      [
        { sigla: "ISSM", nome: "International Society for Sexual Medicine" },
        { sigla: "SLAMS", nome: "Latin American Society for Sexual Medicine" },
      ],
      [
        { sigla: "ABEMSS", nome: "Brazilian Association for Studies in Sexual Medicine and Health" },
        { sigla: "Freudian Field", nome: "Ongoing training in psychoanalysis" },
      ],
    ],
  },
  abordagem: {
    rotulo: "The approach",
    frase: "One doctor for both halves of the problem:",
    destaque: "the body and desire.",
    medicoTitulo: "The gynecologist",
    medicoTexto:
      "Examines, checks hormones, reviews medications and treats what is physical: pain, dysfunction, the effects of illness.",
    psiTitulo: "The psychoanalyst",
    psiTexto:
      "Listens to what the symptom says about your life, your relationships and your desire. A sexual symptom is rarely the whole problem. Sometimes it is the way in.",
  },
  temas: {
    rotulo: "Explore the topics",
    titulo: "You may have come here for one of these reasons",
    fecho: "These concerns are more common than people admit, and almost always treatable.",
    fechoLink: "The first step is a conversation →",
    itens: [
      { titulo: "Desire", texto: "Desire that faded, that overflows, that doesn't meet the other person's." },
      { titulo: "Pain", texto: "Pain during sex, vaginismus, vulvodynia." },
      { titulo: "Performance", texto: "Erectile dysfunction, premature or delayed ejaculation, performance anxiety." },
      { titulo: "Relationships", texto: "Marriage crises and difficulty connecting with others." },
      { titulo: "Identity", texto: "Sexual orientation and gender identity, without judgment." },
      { titulo: "Body and hormones", texto: "Illnesses, medications and hormones that change sexual response." },
    ],
  },
  metodo: {
    rotulo: "How treatment works",
    titulo: "A method, not a recipe",
    passos: [
      {
        titulo: "Listening",
        texto: "The first appointment starts with your story, unhurried: what bothers you, since when, what you have already tried.",
      },
      {
        titulo: "Investigation",
        texto: "A clinical exam and, when needed, lab tests, a hormonal assessment and a review of the medications you take.",
      },
      {
        titulo: "Plan",
        texto:
          "You leave understanding what is going on and which path is proposed: medical treatment, sex therapy, psychoanalysis or a combination.",
      },
      {
        titulo: "Follow-up",
        texto: "Follow-up visits to see what has changed and adjust course. What matters is the difference in your life, not only in the tests.",
      },
    ],
  },
  sobre: {
    rotulo: "About",
    fotoAlt: "Dr. André Marquez Cunha in a white coat, studio portrait",
    eventoAlt: "Dr. André Marquez Cunha in a suit, wearing a badge, at a scientific conference",
    eventoLegenda: "At a scientific conference",
    titulo: "Gynecologist, psychoanalyst and professor at the Federal University of Goiás School of Medicine.",
    carta: [
      "Medicine taught me to examine the body: urology and andrology, gynecology and obstetrics, fetal medicine, my master's and PhD. During my PhD I studied acting for three years, and there I learned something no medical textbook teaches: to truly listen to what a person says, and to what they cannot say.",
      "Then came human sexuality, sexology, cognitive behavioral therapy and, finally, psychoanalysis. Today my work is to help each patient come into line with their own desire.",
    ],
    formacaoAbrir: "See full education",
    lattes: "Lattes CV ↗",
    formacao: [
      { item: "1991 · Medical degree, Federal University of Goiás (UFG)" },
      { item: "1993 · Advanced training in Urology and Andrology, Army General Hospital, Brasília" },
      { item: "1996 · Residency in Obstetrics and Gynecology, São Paulo State Public Servants' Hospital (IAMSPE)" },
      { item: "1995 · Board certification in Obstetrics and Gynecology (TEGO), AMB/FEBRASGO" },
      { item: "1999 · Specialization in Fetal Medicine, Clínica Fetus" },
      { item: "2000 · Master's in Obstetrics, Federal University of São Paulo (UNIFESP)" },
      { item: "2004 · Acting training, Oficina de Atores Nilton Travesso, São Paulo" },
      { item: "2005 · PhD in Science, UNIFESP" },
      { item: "2005 · Certification in Maternal-Fetal Medicine, AMB/FEBRASGO" },
      { item: "2010 · Specialization in Hospital and Health Systems Administration, Fundação Getulio Vargas (FGV)" },
      { item: "2016 · Specialization in Human Sexuality, University of São Paulo (USP)" },
      { item: "2016 · Certification in Sexology, AMB/FEBRASGO" },
      { item: "2020 · Training in Cognitive Behavioral Therapy" },
      { item: "Ongoing training in Psychoanalysis, IPP · Freudian Field" },
      { item: "Associate professor at the UFG School of Medicine, by public examination, and professor at Faculdades Alfredo Nasser" },
      { item: "Member of the Sexology Committee of the Goiás Society of Obstetrics and Gynecology (SGGO)" },
    ],
  },
  perguntas: {
    rotulo: "Before you book",
    titulo: "Frequently asked questions",
    nota: "Questions about your own case are answered in an appointment, where they can be assessed with care.",
    itens: [
      {
        p: "Do I need a referral?",
        r: "No. You can book directly. If you have tests or reports from other doctors, bring them to the appointment.",
      },
      {
        p: "Do you accept health insurance?",
        r: "Appointments are private. When you book, you get guidance on requesting reimbursement if your plan offers it.",
        pendente: true,
      },
      {
        p: "Can I come with my partner?",
        r: "Yes. Some concerns are best treated when the couple takes part in some of the process.",
        pendente: true,
      },
      {
        p: "Do you see LGBTQIAPN+ patients?",
        r: "Yes. The practice welcomes everyone with the same respect and the same rigor.",
      },
      {
        p: "Do you offer online appointments?",
        r: "Yes. Anyone who prefers can have the appointment online, by video, with the same confidentiality as in the office. In-person appointments are in Goiânia, Brazil.",
      },
      {
        p: "Can I ask a question on WhatsApp?",
        r: "WhatsApp is used only for booking. Questions about your case are answered in an appointment, where they can be assessed with care. General questions about sexuality, unrelated to personal cases, are welcome, and some become educational content.",
      },
      {
        p: "How long does treatment take?",
        r: "It depends on the concern and on each person. The first appointment is precisely for proposing a path and an estimate.",
      },
    ],
  },
  agendar: {
    rotulo: "Booking",
    titulo: "The first step is a conversation.",
    texto:
      "Book through the office's WhatsApp. Appointments in person in Goiânia or online by video, always by appointment. You get a reminder the day before. Appointments are in Portuguese.",
    botao: "Book on WhatsApp",
    oficial: "This is the office's only official number. Be wary of messages from other numbers in Dr. André's name.",
    endereco: "Address",
    cep: "ZIP",
    referencia: "Near Clube Jaó",
    abrirMapa: "Open in maps ↗",
    chegada: "Arrival",
    chegadaTexto: "Parking on site. When you arrive, send a WhatsApp message and the gate will be opened.",
    horarios: "Hours",
    horariosTexto: "Monday to Friday, including evenings.",
  },
  mapa: {
    rotulo: "Getting here",
    aria: "Map showing the office location",
    nome: "Dr. André Marquez Cunha's office",
    bairro: "Setor Jaó · Goiânia",
    carregando: "Loading map…",
    semMapa: "The map could not be loaded.",
    recarregar: "Try again",
    calcular: "See how long it takes from here",
    calculando: "Finding your location…",
    privacidade:
      "Your location stays in your browser; only the coordinates go to OpenStreetMap's routing service.",
    negado: "No access to your location. Use the buttons below to get directions.",
    longe: (km: string) => `You are ${km} km from Goiânia. Appointments can also be online, by video.`,
    carro: "by car",
    bike: "by bike",
    erroRota: "The route could not be calculated right now. Use the buttons below.",
    km: (km: string) => `${km} km`,
  },
  consultorio: {
    aria: "Interactive illustration of the office: couch, armchair, lamp, picture and bookshelf",
    dica: "Tap the objects in the office.",
    luzLigar: "Turn the light on",
    luzApagar: "Turn the light off",
    itens: {
      diva: {
        titulo: "The couch",
        texto: "In psychoanalysis, you speak freely, at your own pace. Lying down makes it easier to say what would stay unsaid face to face.",
      },
      poltrona: {
        titulo: "The armchair",
        texto: "The analyst sits behind you and listens, unhurried and without judgment. A way of listening Dr. André learned in the theater and refined in psychoanalysis.",
      },
      luminaria: {
        titulo: "The light",
        texto: "An office in a private house, with soft light and confidentiality. Tap again to turn the light on or off.",
      },
      quadro: {
        titulo: "From the body to desire",
        texto: "The line from Dr. André's logo: a single stroke connecting the body to desire.",
      },
      estante: {
        titulo: "The science",
        texto: "Gynecologist, MSc and PhD, professor at the UFG School of Medicine. The listening rests on medicine.",
      },
    },
  },
  emocoes: {
    frase: "Not everything we feel fits into a word.",
    destaque: "But we can start with one.",
    rolar: "Scroll slowly",
    cenas: [
      { nome: "Anxiety", frase: "Sometimes thoughts run ahead, and the body tries to keep up." },
      { nome: "Fear", frase: "Some fears don't have a name yet. They deserve to be heard too." },
      { nome: "Sadness and grief", frase: "Losing someone, or a part of life, takes time. And sometimes, company." },
      { nome: "Anger", frase: "Anger often holds something important. It's worth hearing what it says." },
      { nome: "Emptiness", frase: "And there are days when something is missing that we can't quite name." },
    ],
    calma: {
      rotulo: "A place to talk",
      titulo: "None of this has to be carried in silence.",
      texto:
        "In psychoanalysis, you speak at your own pace, and what you feel can, little by little, find words. Dr. André Marquez Cunha, physician and psychoanalyst, sees patients in Goiânia and online, by appointment and in confidence.",
      conhecer: "See the approach ↓",
    },
  },
  versoes: {
    botao: "Site versions",
    titulo: "Site versions",
    nota: "For comparison. Goes away once a version is chosen.",
    itens: [
      { id: "foto", nome: "Photo", descricao: "First screen with Dr. André's photo" },
      { id: "consultorio", nome: "Office", descricao: "First screen with the interactive office" },
      { id: "portal", nome: "Portal", descricao: "First screen starts closed and opens as you scroll" },
      { id: "emocoes", nome: "Emotions", descricao: "A journey through emotions as you scroll" },
    ],
  },
  rodape: {
    especialidade: "Gynecologist",
    atuacao: "Practice in sexual medicine and psychoanalysis · Professor at the UFG School of Medicine",
    cidade: "Goiânia, Brazil",
  },
};

export const textos: Record<Idioma, Textos> = { pt, en };
