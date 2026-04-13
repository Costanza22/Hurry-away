export function formatRelativePt(dateIso: string): string {
  const t = new Date(dateIso).getTime();
  if (Number.isNaN(t)) return "Data desconhecida";
  const diffMs = Date.now() - t;
  const sec = Math.max(0, Math.floor(diffMs / 1000));
  if (sec < 60) return "Agora há pouco";
  const min = Math.floor(sec / 60);
  if (min < 60) return `Há ${min} min`;
  const h = Math.floor(min / 60);
  if (h < 48) return `Há ${h} h`;
  const d = Math.floor(h / 24);
  return `Há ${d} dia(s)`;
}
