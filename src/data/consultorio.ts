// Todos os dados do consultório num lugar só.
// `null` = ainda não confirmado com o Dr. André: o site mostra o campo marcado como pendente.
// Fontes: 01-briefing/briefing.docx e 01-briefing/fatos-confirmados.md.

export const consultorio = {
  nome: "André Marquez Cunha",
  nomeCompleto: "Prof. Dr. André Marquez Cunha",
  crm: null as string | null, // ex.: "CRM-GO 00000"
  rqe: null as string | null, // ex.: "RQE 0000 · Ginecologia e Obstetrícia"
  whatsapp: null as string | null, // só dígitos, com 55 e DDD: "5562900000000"
  whatsappExibicao: null as string | null, // "(62) 90000-0000"
  instagram: null as string | null, // "https://instagram.com/..."
  contatoEventos: null as string | null, // e-mail profissional no domínio
  lattes: "http://lattes.cnpq.br/5403083415327334",
  endereco: {
    linha1: "Praça J-43, Quadra 82, Lote 14",
    linha2: "Setor Jaó, Goiânia (GO)",
    cep: "74673-600",
    referencia: "Perto do Clube Jaó",
    mapa: "https://maps.google.com/?q=-16.646900,-49.225300",
    lat: -16.6469,
    lng: -49.2253,
  },
};

const mensagem = encodeURIComponent(
  "Olá, gostaria de agendar uma consulta com o Dr. André Marquez Cunha.",
);

// Sem número confirmado, os botões levam à seção de agendamento.
export const linkAgendar = consultorio.whatsapp
  ? `https://wa.me/${consultorio.whatsapp}?text=${mensagem}`
  : "#agendar";

export const queixas = [
  {
    titulo: "No corpo",
    texto:
      "Disfunção erétil, ejaculação precoce ou retardada, dor na relação sexual, vaginismo, vulvodínia, alterações hormonais, efeitos de doenças e de medicamentos sobre a resposta sexual.",
  },
  {
    titulo: "No desejo",
    texto:
      "Desejo que diminuiu ou desapareceu. Desejo que aumentou a ponto de sair do controle. Compulsões.",
  },
  {
    titulo: "Nos vínculos e na vida",
    texto:
      "Crises no casamento, dificuldade de se relacionar, indecisões que travam a vida profissional.",
  },
  {
    titulo: "Na identidade",
    texto:
      "Dúvidas e conflitos sobre orientação sexual e identidade de gênero, acolhidos sem julgamento.",
  },
];

export const metodo = [
  {
    titulo: "Escuta",
    texto:
      "A primeira consulta começa pela sua história, sem pressa: o que incomoda, desde quando, o que já foi tentado.",
  },
  {
    titulo: "Investigação",
    texto:
      "Exame clínico e, quando indicado, exames laboratoriais, avaliação hormonal e revisão dos medicamentos em uso.",
  },
  {
    titulo: "Plano",
    texto:
      "Você sai entendendo o que está acontecendo e qual caminho é proposto: tratamento médico, terapia sexual, psicanálise ou a combinação delas.",
  },
  {
    titulo: "Acompanhamento",
    texto:
      "Retornos para avaliar o que mudou e ajustar o rumo. O que importa é a diferença na sua vida, não só nos exames.",
  },
];

// Ordem da trajetória. `pendente` = detalhe a confirmar (instituição, ano).
export const formacao: { item: string; pendente?: string }[] = [
  { item: "Formação de ator, Oficina de Atores Nilton Travesso, São Paulo" },
  { item: "Graduação em Medicina", pendente: "instituição e ano" },
  { item: "Estágio em Urologia e Andrologia" },
  { item: "Residência em Ginecologia e Obstetrícia", pendente: "instituição" },
  { item: "Especialização em Medicina Fetal" },
  { item: "Mestrado e Doutorado", pendente: "instituição e tema" },
  { item: "Pós-graduação em Sexualidade Humana e em Terapia Sexual" },
  { item: "Pós-graduação em Terapia Cognitivo-Comportamental" },
  { item: "Formação contínua em Psicanálise, IPP · Campo Freudiano" },
  { item: "Professor da Faculdade de Medicina da UFG desde 2017, por concurso público" },
];

export const sociedades = [
  { sigla: "ISSM", nome: "International Society for Sexual Medicine" },
  { sigla: "SLAMS", nome: "Sociedade Latino-Americana de Medicina Sexual" },
  { sigla: "ABEMSS", nome: "Associação Brasileira de Estudos em Medicina e Saúde Sexual" },
  { sigla: "FEBRASGO", nome: "Federação Brasileira das Associações de Ginecologia e Obstetrícia" },
  { sigla: "SGGO", nome: "Sociedade Goiana de Ginecologia e Obstetrícia" },
];

export const expectativas = [
  {
    titulo: "Um tratamento, não uma solução instantânea",
    texto:
      "Algumas queixas melhoram rápido; outras pedem tempo. Em todos os casos, você sabe desde o início o que está sendo feito e por quê.",
  },
  {
    titulo: "Base científica do começo ao fim",
    texto:
      "Tudo o que é proposto tem respaldo na medicina e na pesquisa em sexualidade humana. A psicanálise entra como método clínico, conduzida por um médico.",
  },
  {
    titulo: "Atendimento particular",
    texto:
      "Consultas longas e um único profissional para o corpo e para a mente. Os valores são informados no agendamento.",
  },
  {
    titulo: "Sigilo",
    texto:
      "O consultório é uma casa reservada, com estacionamento no local. Ninguém precisa saber por que você está ali.",
  },
  {
    titulo: "Agendamento sem aplicativo, de propósito",
    texto:
      "Cada horário é reservado a uma única pessoa. Por isso a marcação é feita diretamente com o consultório, pelo WhatsApp, com lembrete na véspera.",
  },
];

export const perguntas: { p: string; r: string; pendente?: boolean }[] = [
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
];

// Temas ilustrados (estilo cartões da Esther Perel, traço de linha única do logotipo).
// `desenho` escolhe a ilustração em components/Desenho.astro.
export const temas = [
  { titulo: "Desejo", texto: "Desejo que sumiu, que sobra, que não encontra o outro.", desenho: "desejo", cor: "#c9542f" },
  { titulo: "Dor", texto: "Dor na relação, vaginismo, vulvodínia.", desenho: "dor", cor: "#1f3a5f" },
  { titulo: "Desempenho", texto: "Disfunção erétil, ejaculação precoce ou retardada, ansiedade na hora H.", desenho: "desempenho", cor: "#d99a2b" },
  { titulo: "Vínculos", texto: "Crises no casamento e dificuldade de se relacionar.", desenho: "vinculos", cor: "#7a8f6b" },
  { titulo: "Identidade", texto: "Orientação sexual e identidade de gênero, sem julgamento.", desenho: "identidade", cor: "#5d5a8c" },
  { titulo: "Corpo e hormônios", texto: "Doenças, medicamentos e hormônios que mudam a resposta sexual.", desenho: "corpo", cor: "#a0463c" },
];

// Faixa de credenciais em pilha: cada item cai e toma o lugar do anterior.
// Quatro posições lado a lado; cada uma alterna entre dois itens, uma depois da outra.
export const credenciais = [
  [
    { sigla: "UFG", nome: "Professor da Faculdade de Medicina" },
    { sigla: "Mestre e doutor", nome: "Formação acadêmica" },
  ],
  [
    { sigla: "FEBRASGO", nome: "Federação Brasileira das Associações de Ginecologia e Obstetrícia" },
    { sigla: "SGGO", nome: "Sociedade Goiana de Ginecologia e Obstetrícia" },
  ],
  [
    { sigla: "ISSM", nome: "International Society for Sexual Medicine" },
    { sigla: "SLAMS", nome: "Sociedade Latino-Americana de Medicina Sexual" },
  ],
  [
    { sigla: "ABEMSS", nome: "Associação Brasileira de Estudos em Medicina e Saúde Sexual" },
    { sigla: "Campo Freudiano", nome: "Formação contínua em psicanálise" },
  ],
];

// Foto: null até chegar a foto real (ou a provisória aprovada pelo Dr. André).
// Foto do site antigo (03-site-antigo-v0). Trocar pela sessão de fotos profissional quando houver.
export const fotos = {
  hero: "/fotos/andre.jpg" as string | null,
  retrato: "/fotos/andre.jpg" as string | null,
};
