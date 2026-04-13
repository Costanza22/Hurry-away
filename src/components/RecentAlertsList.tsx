import type { AlertsPayload } from "@/lib/load-alerts";
import { sortAlertsBySeverity } from "@/lib/group-alerts";

function sourceLine(payload: AlertsPayload): string {
  if (payload.fromDefesaCivilSc) return "Fonte: API pública WordPress — Defesa Civil de Santa Catarina.";
  if (payload.usedLocalFallback) return "Fonte: exemplos locais (API indisponível ou sem itens no filtro).";
  return "Fonte: dados locais";
}

export function RecentAlertsList({ payload }: Readonly<{ payload: AlertsPayload }>) {
  const sorted = sortAlertsBySeverity(payload.items);

  if (sorted.length === 0) {
    return (
      <p className="m-0 text-[13px] leading-relaxed text-neutral-600">
        Nenhum item no filtro. Quando a API da Defesa Civil retornar posts de meteorologia para SC, eles aparecerão aqui
        e no mapa.
      </p>
    );
  }

  return (
    <div className="min-w-0">
      <p className="mb-5 text-[11px] leading-snug text-neutral-500">{sourceLine(payload)}</p>
      <ul className="m-0 list-none space-y-0 p-0">
        {sorted.map((a) => (
          <li key={a.id} className="border-b border-neutral-200 py-4 first:pt-0 last:border-b-0 last:pb-0">
            <div className="flex gap-3">
              <span
                className="mt-1.5 size-2.5 shrink-0 rounded-full border-2 border-[#dd5a72] bg-transparent"
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                {a.href ? (
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] font-semibold leading-snug text-neutral-900 no-underline transition hover:text-[#c41230]"
                  >
                    {a.title}
                  </a>
                ) : (
                  <span className="text-[14px] font-semibold leading-snug text-neutral-900">{a.title}</span>
                )}
                <p className="mt-1.5 text-[12px] leading-snug text-neutral-500">
                  {a.updatedAt}
                  <span className="text-neutral-300"> · </span>
                  {a.region}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
