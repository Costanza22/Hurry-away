import type { AreaAlert } from "@/lib/types";

/** SW e NE de Santa Catarina (graus decimais). */
export const SC_BOUNDS_SW: [number, number] = [-29.95, -53.95];
export const SC_BOUNDS_NE: [number, number] = [-25.92, -48.2];

/**
 * Trilha ilustrativa no Atlântico → costa (não é previsão operacional).
 * Serve só para leitura espacial de “aproximação típica” de extratropical.
 */
export const EXTRATROPICAL_TRACK: [number, number][] = [
  [-32, -53.5],
  [-31.2, -52.6],
  [-30.4, -51.6],
  [-29.6, -50.7],
  [-28.7, -49.9],
  [-27.8, -49.1],
  [-27, -48.45],
];

export type CycloneMapMarker = {
  id: string;
  lat: number;
  lng: number;
  title: string;
  subtitle: string;
};

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replaceAll(/[\u0300-\u036f]/g, "");
}

const SPOTS: { re: RegExp; lat: number; lng: number; label: string }[] = [
  { re: /joinville/, lat: -26.304, lng: -48.846, label: "Joinville" },
  { re: /jaragu[aá] do sul|jaragu[aá]/, lat: -26.485, lng: -49.066, label: "Jaraguá do Sul" },
  { re: /itaja[ií]|vale do itaja[ií]|navegantes/, lat: -26.908, lng: -48.662, label: "Vale / Itajaí" },
  { re: /blumenau/, lat: -26.919, lng: -49.066, label: "Blumenau" },
  { re: /balne[aá]rio cambori[uú]|cambori[uú]/, lat: -26.992, lng: -48.635, label: "Camboriú" },
  { re: /florian[oó]polis|grande florian[oó]polis/, lat: -27.595, lng: -48.548, label: "Grande Florianópolis" },
  { re: /s[aã]o francisco do sul|araquari|garuva|itapo[aá]/, lat: -26.242, lng: -48.638, label: "Litoral Norte" },
  { re: /mafra|canoinhas|s[aã]o bento do sul/, lat: -26.112, lng: -49.805, label: "Planalto Norte" },
  { re: /litoral norte/, lat: -26.35, lng: -48.92, label: "Litoral Norte" },
  { re: /planalto norte/, lat: -26.25, lng: -50.45, label: "Planalto Norte" },
  { re: /chapec[oó]|oeste/, lat: -27.096, lng: -52.618, label: "Oeste SC" },
];

/** Centro aproximado do estado (fallback). */
const SC_CENTER = { lat: -27.35, lng: -50.55 };

export function alertsToMapMarkers(items: AreaAlert[]): CycloneMapMarker[] {
  return items.map((a, i) => {
    const blob = norm(`${a.region} ${a.title} ${a.summary}`);
    for (const s of SPOTS) {
      if (s.re.test(blob)) {
        return {
          id: a.id,
          lat: s.lat + (i % 5) * 0.012,
          lng: s.lng + (i % 4) * 0.01,
          title: a.title,
          subtitle: `${s.label} · ${a.severity}`,
        };
      }
    }
    return {
      id: a.id,
      lat: SC_CENTER.lat + (i % 5) * 0.018,
      lng: SC_CENTER.lng + (i % 4) * 0.014,
      title: a.title,
      subtitle: `Santa Catarina · ${a.severity}`,
    };
  });
}
