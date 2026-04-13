import Link from "next/link";
import { getDefesaCivilScWpPostsApiBase } from "@/lib/load-alerts";

export const metadata = {
  title: "Sobre",
  description:
    "Hurry Away: origem dos dados na API WordPress pública da Defesa Civil de SC, mapa e limitações do monitor.",
};

export default function SobrePage() {
  const api = getDefesaCivilScWpPostsApiBase();

  return (
    <div className="gov-container max-w-2xl pb-20 pt-8 sm:pt-10">
      <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">Hurry Away</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900">Sobre</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">
        Este site reúne mapa, lista de textos públicos e orientações de apoio para acompanhar{" "}
        <strong>tempo severo no Norte de Santa Catarina</strong>, com foco em cenários ligados a{" "}
        <strong>ciclone extratropical</strong> (vento sul, mar agitado, chuva). Não substitui boletins oficiais nem
        canais de emergência.
      </p>
      <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">
        Os itens da lista são obtidos, quando possível, pela{" "}
        <strong>API REST pública WordPress</strong> publicada no domínio da <strong>Defesa Civil de Santa Catarina</strong>.
        A aplicação filtra posts por tema (meteorologia) e por menções ao estado ou à região Norte. Se a API não
        responder ou nenhum post passar no filtro, são mostrados dados de exemplo locais.
      </p>

      <h2 className="mt-10 text-lg font-bold text-neutral-900">Endpoint utilizado</h2>
      <pre className="mt-3 overflow-x-auto rounded border border-neutral-200 bg-neutral-50 p-4 text-[12px] leading-relaxed text-neutral-800">
        {`${api}?per_page=20&_fields=id,date,link,title,excerpt`}
      </pre>

      <h2 className="mt-10 text-lg font-bold text-neutral-900">Mapa</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
        Leaflet; camada de base Carto Voyager (dados OpenStreetMap); contornos de PR, SC e RS via serviço de malhas do
        IBGE. Marcadores padrão do Leaflet (CDN unpkg). A polilinha tracejada no Atlântico é ilustrativa.
      </p>

      <h2 className="mt-10 text-lg font-bold text-neutral-900">Interface</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
        Ícones do cabeçalho: Lucide. Ícones das orientações: SVG próprios. Favicon: <code className="text-[13px]">/icon.svg</code>.
      </p>

      <p className="mt-10">
        <Link href="/" className="u-footlink text-[15px] font-medium">
          Voltar à página inicial
        </Link>
      </p>
    </div>
  );
}
