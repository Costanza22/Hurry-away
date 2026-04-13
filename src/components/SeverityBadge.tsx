import type { DisasterSeverity } from "@/lib/types";

const styles: Record<DisasterSeverity, string> = {
  critico: "u-sev-critico",
  alto: "u-sev-alto",
  moderado: "u-sev-moderado",
  baixo: "u-sev-baixo",
};

const labels: Record<DisasterSeverity, string> = {
  critico: "Crítico",
  alto: "Alto",
  moderado: "Moderado",
  baixo: "Baixo",
};

export function SeverityBadge({ severity }: { severity: DisasterSeverity }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium tracking-wide ${styles[severity]}`}
    >
      {labels[severity]}
    </span>
  );
}
