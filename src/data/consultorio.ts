// Dados do consultório que não dependem do idioma. Os textos ficam em src/i18n/textos.ts.
// `null` = ainda não confirmado com o Dr. André: o site mostra o campo marcado como pendente.
// Fontes: 01-briefing/briefing.docx e 01-briefing/fatos-confirmados.md.

export const consultorio = {
  nome: "André Marquez Cunha",
  nomeCompleto: "Prof. Dr. André Marquez Cunha",
  crm: null as string | null, // ex.: "CRM-GO 00000"
  rqe: null as string | null, // ex.: "RQE 0000"
  whatsapp: "5562999152300" as string | null, // só dígitos, com 55 e DDD
  whatsappExibicao: "(62) 99915-2300" as string | null,
  instagram: null as string | null, // "https://instagram.com/..."
  contatoEventos: null as string | null, // e-mail profissional no domínio
  lattes: "https://busca-cv-lattes.cnpq.br/curriculo/8177107222998904",
  endereco: {
    linha1: "Praça J-43, Quadra 82, Lote 14",
    linha2: "Setor Jaó, Goiânia (GO)",
    cep: "74673-600",
    mapa: "https://maps.google.com/?q=-16.646900,-49.225300",
    lat: -16.6469,
    lng: -49.2253,
  },
};

// Sem número confirmado, os botões levam à seção de agendamento.
export function linkAgendar(mensagem: string) {
  return consultorio.whatsapp
    ? `https://wa.me/${consultorio.whatsapp}?text=${encodeURIComponent(mensagem)}`
    : "#agendar";
}

// Ilustração e cor de cada tema, na mesma ordem dos textos.
export const temasVisual = [
  { desenho: "desejo", cor: "#c9542f" },
  { desenho: "dor", cor: "#1f3a5f" },
  { desenho: "desempenho", cor: "#d99a2b" },
  { desenho: "vinculos", cor: "#7a8f6b" },
  { desenho: "identidade", cor: "#5d5a8c" },
  { desenho: "corpo", cor: "#a0463c" },
];

// Aba lateral para alternar entre as versões em teste. false = some do site.
export const mostrarSeletorVersoes = true;

// Fotos reais enviadas em 28/11/2026 (originais em 01-briefing/imagens/fotos-reais/).
export const fotos = {
  hero: "/fotos/andre-recorte.webp" as string | null,
  // mesma foto de terno (congresso), recortada e alinhada pelos olhos com a de jaleco: a primeira
  // tela troca uma pela outra ao rolar, como se só a roupa mudasse
  heroTerno: "/fotos/andre-recorte-terno.webp" as string | null,
  retrato: "/fotos/andre-jaleco-estudio.jpg" as string | null,
  evento: "/fotos/andre-congresso.jpg" as string | null,
};
