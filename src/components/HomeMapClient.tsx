"use client";

import dynamic from "next/dynamic";
import type { AreaAlert } from "@/lib/types";

const ScCycloneMap = dynamic(() => import("@/components/ScCycloneMap").then((m) => m.ScCycloneMap), {
  ssr: false,
  loading: () => (
    <div className="flex h-[clamp(300px,52vh,580px)] w-full max-w-full min-w-0 items-center justify-center bg-neutral-100 text-[13px] text-neutral-500">
      Carregando mapa…
    </div>
  ),
});

export function HomeMapClient({ items }: Readonly<{ items: AreaAlert[] }>) {
  return <ScCycloneMap items={items} />;
}
