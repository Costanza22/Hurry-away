import { unstable_cache } from "next/cache";
import type { AreaAlert, DisasterSeverity, DisasterType } from "@/lib/types";
import { alerts as localAlerts } from "@/data/mock";
import { METEO_KEYWORDS, NORTE_SC_KEYWORDS } from "@/lib/region-norte-sc";
import { formatRelativePt } from "@/lib/format-relative";

const WP_ORIGIN =
  process.env.DEFESA_CIVIL_SC_WP_ORIGIN ?? "https://www.defesacivil.sc.gov.br";

/** Endpoint público de leitura usado para listar postagens (WordPress REST API). */
export function getDefesaCivilScWpPostsApiBase(): string {
  return `${WP_ORIGIN.replace(/\/$/, "")}/wp-json/wp/v2/posts`;
}

type WpTitle = { rendered: string };
type WpExcerpt = { rendered: string };

interface WpPost {
  id: number;
  date: string;
  link: string;
  title: WpTitle;
  excerpt: WpExcerpt;
}

export interface AlertsPayload {
  items: AreaAlert[];
  /** true quando pelo menos um aviso veio do site da Defesa Civil de SC */
  fromDefesaCivilSc: boolean;
  /** true quando a API do site falhou / bloqueou e usamos só o fallback local */
  usedLocalFallback: boolean;
  /** Mensagem curta para debug / transparência (sem PII) */
  fetchNote?: string;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .trim();
}

function normalize(s: string): string {
  return stripHtml(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function mentionsNorteSc(text: string): boolean {
  const n = normalize(text);
  if (n.includes("santa catarina")) return true;
  if (/\bsc\b/.test(n)) return true;
  return NORTE_SC_KEYWORDS.some((k) => n.includes(normalize(String(k))));
}

function mentionsMeteo(text: string): boolean {
  const n = normalize(text);
  return METEO_KEYWORDS.some((k) => n.includes(k));
}

function inferType(title: string, excerpt: string): DisasterType {
  const n = normalize(`${title} ${excerpt}`);
  if (n.includes("ciclone") || n.includes("extratropical")) return "ciclone";
  if (n.includes("alagamento") || n.includes("enchente") || n.includes("inunda") || n.includes("cheia"))
    return "inundacao";
  if (n.includes("desliz")) return "deslizamento";
  if (n.includes("incendio") || n.includes("incêndio")) return "incendio";
  if (n.includes("terremoto") || n.includes("tremor")) return "terremoto";
  return "tempestade";
}

function inferSeverity(title: string, excerpt: string): DisasterSeverity {
  const n = normalize(`${title} ${excerpt}`);
  if (/\bextremo\b|\bcritico\b|\bgravissim|\bemergencia\b/.test(n)) return "critico";
  if (/\balerta\b|\bsevero\b|\bvendaval\b|\bciclone\b/.test(n)) return "alto";
  if (/\bobservac|\batencao\b|\bmoderad/.test(n)) return "moderado";
  return "moderado";
}

function extractMagnitude(title: string, excerpt: string): string {
  const plain = stripHtml(`${title} ${excerpt}`);
  const km = plain.match(/(\d{1,3})\s*(?:km\/h|kmh)/i);
  if (km) return `Rajadas ~${km[1]} km/h`;
  const m = plain.match(/(\d+(?:[.,]\d+)?)\s*m\b/i);
  if (m) return `Ondas / mar ~${m[1]} m`;
  return "Detalhes no boletim oficial";
}

/** Tenta extrair macro-região do texto em vez de um rótulo genérico. */
function inferRegionLabel(title: string, excerpt: string): string {
  const n = normalize(`${title} ${excerpt}`);
  for (const k of NORTE_SC_KEYWORDS) {
    const nk = normalize(String(k));
    if (nk.length >= 4 && n.includes(nk)) {
      return String(k)
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    }
  }
  if (n.includes("santa catarina") || (/\bsc\b/.test(n) && n.includes("catarina"))) {
    return "Santa Catarina · âmbito estadual";
  }
  return "SC · Norte / Litoral / Vale";
}

function postRelevant(post: WpPost): boolean {
  const blob = `${post.title.rendered} ${post.excerpt.rendered}`;
  if (!mentionsMeteo(blob)) return false;
  const n = normalize(blob);
  /** Estado inteiro (ciclone costuma ser macro) ou âncoras do Norte / Vale / Litoral Norte. */
  if (n.includes("santa catarina")) return true;
  if (n.includes("norte") && n.includes("catarina")) return true;
  return mentionsNorteSc(blob);
}

function mapWpPost(post: WpPost): AreaAlert {
  const title = stripHtml(post.title.rendered);
  const excerpt = stripHtml(post.excerpt.rendered);
  return {
    id: `dc-sc-${post.id}`,
    type: inferType(title, excerpt),
    title,
    region: inferRegionLabel(title, excerpt),
    magnitude: extractMagnitude(title, excerpt),
    severity: inferSeverity(title, excerpt),
    updatedAt: formatRelativePt(post.date),
    summary: excerpt.length > 320 ? `${excerpt.slice(0, 317)}…` : excerpt || "Sem resumo — abra o link oficial.",
    source: "defesa_civil_sc",
    href: post.link,
  };
}

async function tryFetchDefesaCivilSc(): Promise<{ posts: WpPost[]; note?: string }> {
  const url = `${getDefesaCivilScWpPostsApiBase()}?per_page=20&_fields=id,date,link,title,excerpt`;
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "VigiaNorteSC/1.0 (educativo; +https://github.com/)",
      },
      next: { revalidate: 600 },
    });
    if (!res.ok) {
      return { posts: [], note: `Defesa Civil SC: HTTP ${res.status}` };
    }
    const data = (await res.json()) as unknown;
    if (!Array.isArray(data)) {
      return { posts: [], note: "Defesa Civil SC: resposta inesperada" };
    }
    return { posts: data as WpPost[] };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "erro de rede";
    return { posts: [], note: `Defesa Civil SC: ${msg}` };
  }
}

async function loadAlertsUncached(): Promise<AlertsPayload> {
  const { posts, note } = await tryFetchDefesaCivilSc();
  const relevant = posts.filter(postRelevant).map(mapWpPost);

  if (relevant.length > 0) {
    return {
      items: relevant,
      fromDefesaCivilSc: true,
      usedLocalFallback: false,
      fetchNote: note,
    };
  }

  const mergedNote =
    note ??
    (posts.length === 0
      ? "Nenhum post retornado ou filtro regional não encontrou correspondência."
      : "Posts retornados, mas nenhum casou com palavras-chave do Norte de SC + meteorologia.");

  return {
    items: localAlerts,
    fromDefesaCivilSc: false,
    usedLocalFallback: true,
    fetchNote: mergedNote,
  };
}

export const getAlertsPayload = unstable_cache(loadAlertsUncached, ["alerts-norte-sc"], {
  revalidate: 600,
});
