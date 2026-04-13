"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { AreaAlert } from "@/lib/types";
import { EXTRATROPICAL_TRACK, SC_BOUNDS_NE, SC_BOUNDS_SW, alertsToMapMarkers } from "@/lib/alert-map-geometry";

function fixLeafletDefaultIcons() {
  const icon = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
  const icon2x = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
  const shadow = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({ iconUrl: icon, iconRetinaUrl: icon2x, shadowUrl: shadow });
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function ScCycloneMap({ items }: Readonly<{ items: AreaAlert[] }>) {
  const elRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) {
      return;
    }

    fixLeafletDefaultIcons();

    const map = L.map(el, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    const bounds = L.latLngBounds(SC_BOUNDS_SW, SC_BOUNDS_NE);
    map.fitBounds(bounds, { padding: [12, 12], maxZoom: 8 });

    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      maxZoom: 20,
      subdomains: "abcd",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    }).addTo(map);

    const ac = new AbortController();
    let disposed = false;
    const ufStyle = (uf: string): L.PathOptions => {
      if (uf === "42") {
        return { color: "#991b1b", weight: 2.6, fillColor: "#fca5a5", fillOpacity: 0.45 };
      }
      if (uf === "41") {
        return { color: "#1d4ed8", weight: 1.9, fillColor: "#93c5fd", fillOpacity: 0.3 };
      }
      return { color: "#b45309", weight: 1.9, fillColor: "#fcd34d", fillOpacity: 0.3 };
    };
    const ufOrder = ["41", "43", "42"] as const;
    void (async () => {
      for (const uf of ufOrder) {
        if (disposed || ac.signal.aborted) return;
        try {
          const url = `https://servicodados.ibge.gov.br/api/v3/malhas/estados/${uf}?formato=application/vnd.geo+json&qualidade=minima`;
          const res = await fetch(url, { signal: ac.signal });
          if (!res.ok) continue;
          const gj: unknown = await res.json();
          if (disposed || ac.signal.aborted) return;
          L.geoJSON(gj as Parameters<typeof L.geoJSON>[0], {
            style: () => ufStyle(uf),
            interactive: false,
          }).addTo(map);
        } catch {
          /* rede ou abort */
        }
      }
    })();

    L.polyline(EXTRATROPICAL_TRACK as L.LatLngExpression[], {
      color: "#c41230",
      weight: 3,
      dashArray: "10 7",
      opacity: 0.88,
    })
      .addTo(map)
      .bindTooltip("Trilha ilustrativa de aproximação típica (não é rota oficial).", { sticky: true });

    for (const m of alertsToMapMarkers(items)) {
      L.marker([m.lat, m.lng])
        .addTo(map)
        .bindPopup(
          `<div style="font:13px system-ui,-apple-system,sans-serif;max-width:240px"><strong style="color:#171717">${escapeHtml(m.title)}</strong><br/><span style="color:#525252;font-size:12px">${escapeHtml(m.subtitle)}</span></div>`,
        );
    }

    const bump = () => {
      map.invalidateSize();
      globalThis.requestAnimationFrame(() => map.invalidateSize());
    };

    map.whenReady(bump);
    const t = globalThis.requestAnimationFrame(bump);

    const onResize = () => bump();
    globalThis.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      ac.abort();
      globalThis.removeEventListener("resize", onResize);
      globalThis.cancelAnimationFrame(t);
      map.remove();
    };
  }, [items]);

  return (
    <section
      ref={elRef}
      className="ha-map-host z-0 w-full max-w-full min-w-0"
      aria-label="Mapa de Santa Catarina com marcadores dos boletins"
    />
  );
}
