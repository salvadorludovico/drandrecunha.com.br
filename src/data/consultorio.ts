// Dados do consultório que não dependem do idioma. Os textos ficam em src/i18n/textos.ts.
// `null` = ainda não confirmado com o Dr. André: o site mostra o campo marcado como pendente.
// Fontes: 01-briefing/briefing.docx e 01-briefing/fatos-confirmados.md.

export const consultorio = {
  nome: "André Marquez Cunha",
  nomeCompleto: "Prof. Dr. André Marquez Cunha",
  crm: null as string | null, // ex.: "CRM-GO 00000"
  rqe: null as string | null, // ex.: "RQE 0000"
  whatsapp: null as string | null, // só dígitos, com 55 e DDD: "5562900000000"
  whatsappExibicao: null as string | null, // "(62) 90000-0000"
  instagram: null as string | null, // "https://instagram.com/..."
  contatoEventos: null as string | null, // e-mail profissional no domínio
  lattes: "http://lattes.cnpq.br/5403083415327334",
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

// Foto do site antigo (03-site-antigo-v0). Trocar pela sessão de fotos profissional quando houver.
export const fotos = {
  hero: "/fotos/andre.jpg" as string | null,
  retrato: "/fotos/andre.jpg" as string | null,
};
