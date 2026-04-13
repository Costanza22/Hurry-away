import type { AreaAlert, DisasterSeverity } from "@/lib/types";

const SEVERITY_RANK: Record<DisasterSeverity, number> = {
  critico: 0,
  alto: 1,
  moderado: 2,
  baixo: 3,
};

export type AlertBucket = "urgente" | "moderado" | "informativo";

export function alertBucket(severity: DisasterSeverity): AlertBucket {
  if (severity === "critico" || severity === "alto") return "urgente";
  if (severity === "moderado") return "moderado";
  return "informativo";
}

export function sortAlertsBySeverity(items: AreaAlert[]): AreaAlert[] {
  return [...items].sort((a, b) => SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity]);
}

export const ALERT_BUCKET_META: Record<
  AlertBucket,
  { title: string; blurb: string; stripeClass: string }
> = {
  urgente: {
    title: "Prioridade alta",
    blurb: "Exige decisão rápida ou preparo imediato — leia o boletim e ajuste rotas.",
    stripeClass: "alert-group-stripe--urgent",
  },
  moderado: {
    title: "Acompanhamento",
    blurb: "Risco em evolução: monitore chuva, vento e avisos municipais.",
    stripeClass: "alert-group-stripe--watch",
  },
  informativo: {
    title: "Contexto",
    blurb: "Panorama ou cenário associado — útil para planejar, sem alerta elevado.",
    stripeClass: "alert-group-stripe--info",
  },
};

export function groupAlertsByBucket(items: AreaAlert[]): { bucket: AlertBucket; items: AreaAlert[] }[] {
  const sorted = sortAlertsBySeverity(items);
  const order: AlertBucket[] = ["urgente", "moderado", "informativo"];
  return order
    .map((bucket) => ({
      bucket,
      items: sorted.filter((a) => alertBucket(a.severity) === bucket),
    }))
    .filter((g) => g.items.length > 0);
}
