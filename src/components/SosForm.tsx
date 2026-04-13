"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const situationTypes = [
  "Preso em edificação",
  "Ilhado por água",
  "Ferido / necessidade médica",
  "Falta de suprimentos",
  "Outro",
] as const;

export function SosForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    globalThis.setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  }

  if (sent) {
    return (
      <div className="u-card-strong p-6 text-center">
        <CheckCircle2 className="u-accent mx-auto size-10" style={{ opacity: 0.75 }} aria-hidden />
        <p className="mt-3 text-[15px] font-medium u-text">Registrado</p>
        <p className="mt-2 text-[13px] leading-relaxed u-muted">Versão de demonstração — sem envio real.</p>
        <button type="button" onClick={() => setSent(false)} className="u-btn-ghost">
          Novo relato
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="u-card min-w-0 max-w-full space-y-4 p-4">
      <div>
        <label htmlFor="situation" className="text-[11px] uppercase tracking-wide u-muted">
          Situação
        </label>
        <select id="situation" name="situation" required className="u-field" defaultValue="">
          <option value="" disabled>
            Selecione
          </option>
          {situationTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="people" className="text-[11px] uppercase tracking-wide u-muted">
            Pessoas
          </label>
          <input id="people" name="people" type="number" min={1} max={99} required placeholder="3" className="u-field" />
        </div>
        <div>
          <label htmlFor="phone" className="text-[11px] uppercase tracking-wide u-muted">
            Contato
          </label>
          <input id="phone" name="phone" type="tel" inputMode="tel" placeholder="Opcional" className="u-field" />
        </div>
      </div>
      <div>
        <label htmlFor="details" className="text-[11px] uppercase tracking-wide u-muted">
          Local e detalhes
        </label>
        <textarea
          id="details"
          name="details"
          required
          rows={4}
          placeholder="Endereço, referência, risco…"
          className="u-field block max-w-full resize-y"
        />
      </div>
      <p className="text-[11px] u-muted">Emergência real: 199 ou 193.</p>
      <button type="submit" disabled={loading} className="u-btn-sos justify-center text-center [&>svg]:shrink-0">
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Enviando
          </>
        ) : (
          "Enviar pedido"
        )}
      </button>
    </form>
  );
}
