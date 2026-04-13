export type DisasterSeverity = "critico" | "alto" | "moderado" | "baixo";

export type DisasterType =
  | "ciclone"
  | "inundacao"
  | "terremoto"
  | "incendio"
  | "tempestade"
  | "deslizamento"
  | "outro";

export type AlertSource = "defesa_civil_sc" | "inmet" | "local";

export interface AreaAlert {
  id: string;
  type: DisasterType;
  title: string;
  region: string;
  magnitude: string;
  severity: DisasterSeverity;
  updatedAt: string;
  summary: string;
  /** Origem do texto (transparência para o cidadão) */
  source?: AlertSource;
  /** Link para o boletim oficial, quando existir */
  href?: string;
}

export interface GuideTopic {
  id: string;
  title: string;
  description: string;
  steps: string[];
  icon: "flame" | "waves" | "activity" | "wind" | "mountain";
}

export interface RescueStat {
  label: string;
  value: string;
  hint: string;
  trend?: "up" | "down" | "stable";
}
