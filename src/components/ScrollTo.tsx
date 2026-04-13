"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

const allowed = new Set(["mapa", "alertas", "orientacoes", "sos", "painel"]);

export function ScrollTo() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const to = searchParams.get("to");
    if (!to || !allowed.has(to)) return;
    const el = document.getElementById(to);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [searchParams]);

  return null;
}
