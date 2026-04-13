"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { HurryAwayLogo } from "@/components/HurryAwayLogo";

const navLinks = [
  { href: "#mapa", label: "Mapa" },
  { href: "#alertas", label: "Boletins" },
  { href: "#orientacoes", label: "Orientações" },
  { href: "#sos", label: "SOS" },
  { href: "#painel", label: "Painel" },
] as const;

const refLinks = [
  { href: "https://www.gov.br/inmet/pt-br", label: "INMET" },
  { href: "https://www.defesacivil.sc.gov.br/", label: "Defesa Civil SC" },
] as const;

function HurryAwayWordmark() {
  return (
    <Link
      href="/"
      className="flex min-w-0 shrink-0 items-center gap-2 no-underline"
      title="Hurry Away — início"
    >
      <HurryAwayLogo className="size-8 shrink-0" gradientId="ha-grad-wordmark" />
      <span className="truncate text-[15px] font-bold leading-tight tracking-tight text-neutral-900">
        Hurry Away
      </span>
    </Link>
  );
}

export function GovHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) {
      return;
    }
    const apply = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      document.documentElement.style.setProperty("--gov-header-h", `${h}px`);
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.removeProperty("--gov-header-h");
    };
  }, []);

  useEffect(() => {
    const mq = globalThis.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      globalThis.requestAnimationFrame(() => globalThis.dispatchEvent(new Event("resize")));
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const linkSection =
    "rounded px-2.5 py-1.5 text-[12px] font-medium text-neutral-600 no-underline transition hover:bg-neutral-100 hover:text-[#c41230]";
  const linkUtility =
    "whitespace-nowrap text-[12px] font-medium text-neutral-600 no-underline transition hover:text-[#c41230]";

  return (
    <>
      <header
        ref={headerRef}
        className="gov-header-root fixed inset-x-0 top-0 z-50 border-b border-neutral-200 bg-white shadow-sm"
      >
        <div className="ha-page-gutter flex items-center gap-2 py-2.5 sm:gap-3 sm:py-3">
          <HurryAwayWordmark />

          <nav
            className="mx-2 hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex"
            aria-label="Seções"
          >
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={linkSection}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex-1 lg:hidden" aria-hidden />

          <nav
            className="hidden shrink-0 items-center gap-x-2 border-l border-neutral-200 pl-4 lg:flex"
            aria-label="Projeto e fontes externas"
          >
            <Link href="/sobre" className={linkUtility}>
              Sobre
            </Link>
            <span className="select-none text-neutral-300" aria-hidden>
              ·
            </span>
            {refLinks.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkUtility}
              >
                {r.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="flex shrink-0 items-center justify-center rounded p-2 text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
            aria-label="Busca (demonstração)"
          >
            <Search className="size-5" strokeWidth={1.75} aria-hidden />
          </button>

          <button
            type="button"
            className="gov-hamburger flex shrink-0 items-center justify-center rounded border border-transparent p-1.5 text-[#b91c1c] transition hover:bg-neutral-50 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="gov-mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <>
                <X className="size-6 text-neutral-700" strokeWidth={2} aria-hidden />
                <span className="sr-only">Fechar menu</span>
              </>
            ) : (
              <>
                <Menu className="size-6" strokeWidth={2} aria-hidden />
                <span className="sr-only">Abrir menu</span>
              </>
            )}
          </button>
        </div>

        <div className="border-t border-neutral-200 bg-[#ececec]">
          <div className="ha-page-gutter py-2 sm:py-2.5">
            <p className="m-0 text-[11px] leading-snug text-neutral-600 sm:text-[12px]">
              <span className="text-[#c41230]" aria-hidden>
                ⌂
              </span>{" "}
              <Link href="/" className="font-medium text-[#c41230] no-underline hover:underline">
                Início
              </Link>
              <span className="text-neutral-400"> / </span>
              <span>Norte de SC</span>
              <span className="text-neutral-400"> / </span>
              <span className="text-neutral-700">Monitor</span>
            </p>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <nav
          id="gov-mobile-nav"
          className="fixed inset-x-0 z-[60] max-h-[min(70dvh,calc(100dvh-var(--gov-header-h)))] overflow-y-auto border-b border-neutral-200 bg-white shadow-lg lg:hidden"
          style={{ top: "var(--gov-header-h)" }}
          aria-label="Seções do site"
        >
          <div className="ha-page-gutter flex flex-col divide-y divide-neutral-100 py-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-3 text-[14px] font-medium text-neutral-800 no-underline hover:text-[#c41230]"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <Link
              href="/sobre"
              className="py-3 text-[14px] font-medium text-neutral-800 no-underline hover:text-[#c41230]"
              onClick={() => setMenuOpen(false)}
            >
              Sobre
            </Link>
            {refLinks.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-[14px] font-medium text-neutral-800 no-underline hover:text-[#c41230]"
                onClick={() => setMenuOpen(false)}
              >
                {r.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}

      {menuOpen ? (
        <button
          type="button"
          className="fixed inset-x-0 bottom-0 z-[55] bg-black/20 lg:hidden"
          style={{ top: "var(--gov-header-h)" }}
          aria-label="Fechar menu"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
        />
      ) : null}
    </>
  );
}

export function GovAccessibilityFab() {
  return (
    <a
      href="#conteudo-principal"
      className="fixed right-0 top-1/2 z-[70] flex -translate-y-1/2 items-center rounded-l-md bg-[#0f62fe] px-1.5 py-3 text-[10px] font-semibold uppercase leading-tight tracking-wide text-white shadow-md no-underline"
      title="Ir ao conteúdo principal"
    >
      <span className="max-w-[2.5rem] text-center">Acesso</span>
    </a>
  );
}
