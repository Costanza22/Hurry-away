import Link from "next/link";
import { HomeMapClient } from "@/components/HomeMapClient";
import { RecentAlertsList } from "@/components/RecentAlertsList";
import { InstitutionalSection } from "@/components/InstitutionalSection";
import { GuideCard } from "@/components/GuideCard";
import { StatCard } from "@/components/StatCard";
import { SosForm } from "@/components/SosForm";
import { VentoChuvaBanner } from "@/components/VentoChuvaBanner";
import { getAlertsPayload, getDefesaCivilScWpPostsApiBase } from "@/lib/load-alerts";
import { guides, rescueStats } from "@/data/mock";

function formatLongDatePt(d: Date): string {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(d);
}

/** Mapa em largura total da coluna (cancela o padding horizontal do artigo). */
function MapBleed({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="-mx-4 w-[calc(100%+2rem)] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:-mx-10 lg:w-[calc(100%+5rem)]">
      {children}
    </div>
  );
}

export default async function HomePage() {
  const payload = await getAlertsPayload();
  const today = formatLongDatePt(new Date());
  const dcWpApi = getDefesaCivilScWpPostsApiBase();

  return (
    <div className="w-full min-w-0 bg-white/90 backdrop-blur-sm">
      <div className="grid w-full min-w-0 grid-cols-1 gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(260px,22vw)] lg:items-stretch">
        <article className="min-w-0 border-neutral-200 px-4 py-8 sm:px-6 lg:border-r lg:border-neutral-200 lg:px-10 lg:py-10">
          <header>
            <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
              Norte de Santa Catarina · {today}
            </p>
            <h1 className="mt-3 text-[1.35rem] font-bold leading-tight tracking-tight text-neutral-900 sm:text-[1.65rem] lg:text-[1.85rem]">
              Ciclone extratropical, vento sul forte, ressaca e chuva volumosa
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">
              Fenômenos frequentes na costa Sul: mar agitado, erosão em trechos da orla, chuva concentrada no litoral e
              no Vale, rajadas de vento associadas à frente do sistema. O mapa mostra Santa Catarina com trilha
              ilustrativa no Atlântico; os pontos no mapa são estimativas a partir do texto dos boletins, não posição
              oficial de alerta.
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-neutral-600">
              <span
                className={`inline-block size-2 shrink-0 rounded-full ${payload.fromDefesaCivilSc ? "u-dot-on" : "u-dot-off"}`}
                aria-hidden
              />
              {payload.fromDefesaCivilSc ? (
                <>
                  Boletins listados a partir da{" "}
                  <strong className="font-semibold text-neutral-800">API pública WordPress</strong> do site da{" "}
                  <strong className="font-semibold text-neutral-800">Defesa Civil de Santa Catarina</strong>{" "}
                  (somente leitura). O Hurry Away filtra por meteorologia e por menções ao estado ou ao Norte de SC.
                </>
              ) : (
                <>
                  A API pública da Defesa Civil de SC não retornou itens utilizáveis agora; exibimos{" "}
                  <strong className="font-semibold text-neutral-800">exemplos locais</strong> para o mapa e a lista.
                </>
              )}
            </p>
            <VentoChuvaBanner />
            <details className="mt-5 w-full rounded-sm border border-neutral-200 bg-neutral-50/95 px-3 py-2 text-[13px] text-neutral-600">
              <summary className="cursor-pointer font-medium text-neutral-800 outline-none marker:text-[#c41230]">
                Endereço da API (WordPress REST)
              </summary>
              <p className="mt-2 pl-0.5">
                <code className="rounded bg-white px-1 py-0.5 text-[11px] text-neutral-800">{dcWpApi}</code> com{" "}
                <code className="text-[11px]">per_page=20</code> e{" "}
                <code className="text-[11px]">_fields=id,date,link,title,excerpt</code>. Mais detalhes em{" "}
                <Link href="/sobre" className="u-footlink text-[13px]">
                  Sobre
                </Link>
                .
              </p>
            </details>
          </header>

          <div id="mapa" className="scroll-mt-[calc(var(--gov-header-h)+0.5rem)] mt-10 border-t border-neutral-200 pt-10">
            <h2 className="text-[1.1rem] font-bold tracking-tight text-neutral-900">Mapa</h2>
            <p className="mt-2 max-w-prose text-[12px] leading-snug text-neutral-500">
              Leaflet, tiles Carto/OSM, contornos de estados (IBGE). Linha tracejada: aproximação didática, não é
              previsão operacional nem rota oficial.
            </p>
            <div className="mt-4">
              <MapBleed>
                <div className="ha-map-shell border-x-0 border-neutral-300">
                  <HomeMapClient items={payload.items} />
                </div>
              </MapBleed>
            </div>
          </div>

          <div
            id="orientacoes"
            className="scroll-mt-[calc(var(--gov-header-h)+0.5rem)] mt-12 border-t border-neutral-200 pt-10"
          >
            <h2 className="text-[1.1rem] font-bold tracking-tight text-neutral-900">Orientações</h2>
            <div className="mt-4 space-y-0 divide-y divide-neutral-200 border border-neutral-200 bg-white">
              {guides.map((g) => (
                <GuideCard key={g.id} topic={g} />
              ))}
            </div>
          </div>

          <div id="sos" className="scroll-mt-[calc(var(--gov-header-h)+0.5rem)] mt-12 border-t border-neutral-200 pt-10">
            <InstitutionalSection title="SOS (demonstração)">
              <p className="m-0 text-sm text-[#c41230]">
                <strong>Emergência:</strong> ligue <strong>199</strong> (Defesa Civil) ou <strong>193</strong>{" "}
                (Corpo de Bombeiros). O formulário abaixo não envia dados a nenhum serviço.
              </p>
              <div className="mt-4 min-w-0 max-w-full">
                <SosForm />
              </div>
            </InstitutionalSection>
          </div>

          <div id="painel" className="scroll-mt-[calc(var(--gov-header-h)+0.5rem)] mt-12 border-t border-neutral-200 pt-10">
            <InstitutionalSection title="Painel (dados de exemplo)">
              <p className="mb-4 text-[13px] leading-relaxed text-neutral-600">
                Números fictícios apenas para layout; não use para decisão operacional.
              </p>
              <div className="grid min-w-0 grid-cols-1 gap-0 divide-y divide-neutral-200 border border-neutral-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:divide-neutral-200">
                {rescueStats.map((s) => (
                  <StatCard key={s.label} stat={s} />
                ))}
              </div>
            </InstitutionalSection>
          </div>
        </article>

        <aside
          id="alertas"
          className="min-w-0 scroll-mt-[calc(var(--gov-header-h)+0.5rem)] border-neutral-200 px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
        >
          <div className="lg:sticky lg:top-[calc(var(--gov-header-h)+1rem)]">
            <h2 className="m-0 text-[1.1rem] font-bold leading-tight text-neutral-900">Boletins recentes</h2>
            <div className="gov-sidebar-rule mt-2" aria-hidden />
            <div className="mt-5 min-w-0">
              <RecentAlertsList payload={payload} />
            </div>
          </div>
        </aside>
      </div>

      <footer className="w-full border-t border-neutral-300 bg-white/90 px-4 py-8 text-center text-[12px] text-neutral-600 sm:px-6 lg:px-10">
        <p className="m-0 max-w-3xl mx-auto">
          <strong className="font-semibold text-neutral-800">Hurry Away</strong> — projeto independente. Conteúdo de
          boletins, quando exibido, provém da API pública do site da Defesa Civil de Santa Catarina, conforme acima.
        </p>
        <p className="mt-3">
          <Link href="/sobre" className="u-footlink font-medium">
            Sobre e limitações
          </Link>
          <span className="mx-2 text-neutral-300">·</span>
          <a href="https://www.defesacivil.sc.gov.br" target="_blank" rel="noopener noreferrer" className="u-footlink font-medium">
            Defesa Civil SC
          </a>
          <span className="mx-2 text-neutral-300">·</span>
          <a href="https://www.inmet.gov.br" target="_blank" rel="noopener noreferrer" className="u-footlink font-medium">
            INMET
          </a>
        </p>
      </footer>
    </div>
  );
}
