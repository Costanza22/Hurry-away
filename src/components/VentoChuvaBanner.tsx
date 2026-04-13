const TEKA_POST =
  "https://mensagensegifsdateka.blogspot.com/2018/10/vento-e-chuva.html";

/** ID do ficheiro no Blogger (tamanho = segmento sNNN na URL). */
const BANNER_GIF_BASE =
  "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYcqeTWMytgZh6rkOLoXNfDOaaGVmATXWpmFrKMhB4VbfVS0wX50ilrYSZOvxg00vkkvvHpjdqtoj-LVMmY4yNlvwRjsT1u4Cs0y5TKd6HhymvfTtndv2VOxn6Ut7myjYmfcsLh_tRbu0";

const gifAt = (size: "s400" | "s640" | "s800" | "s1600") =>
  `${BANNER_GIF_BASE}/${size}/Vento_chuva_MSGT_09.gif`;

/**
 * Faixa decorativa entre o texto de fonte dos boletins e o <details> da API.
 * Crédito ao blog da autora, conforme orientação no próprio site.
 * Em mobile: largura “bleed” (cancela padding do artigo), GIF mais leve via srcSet.
 */
export function VentoChuvaBanner() {
  return (
    <figure className="mt-5 -mx-4 w-[calc(100%+2rem)] max-w-none overflow-hidden border-y border-neutral-200 bg-neutral-100/90 [-webkit-tap-highlight-color:transparent] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:-mx-10 lg:w-[calc(100%+5rem)] lg:rounded-sm lg:border lg:border-neutral-200 lg:shadow-sm">
      <a
        href={TEKA_POST}
        target="_blank"
        rel="noopener noreferrer"
        className="block min-h-[44px] touch-manipulation outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c41230]"
        title="Abrir post “Vento e chuva” no blog Mensagens e GIFs da Teka"
      >
        {/* GIF animado: <img> nativo + srcSet (mobile usa versão menor). */}
        <img
          src={gifAt("s800")}
          srcSet={`${gifAt("s400")} 400w, ${gifAt("s640")} 640w, ${gifAt("s800")} 800w, ${gifAt("s1600")} 1600w`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 896px"
          alt="Ilustração decorativa: vento forte e temporal na orla."
          width={1600}
          height={900}
          className="mx-auto block h-32 w-full object-cover object-center min-[400px]:h-36 sm:h-44 md:h-48 lg:h-52"
          loading="lazy"
          decoding="async"
        />
      </a>
      <figcaption className="border-t border-neutral-200 bg-white px-2 py-2.5 text-center text-[10px] leading-snug text-neutral-600 sm:px-3 sm:text-[11px] sm:leading-relaxed">
        <span className="block sm:inline">Ilustração:</span>{" "}
        <a
          href={TEKA_POST}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block min-h-[44px] min-w-0 max-w-full break-words py-1.5 font-medium text-[#c41230] underline-offset-2 sm:inline sm:min-h-0 sm:py-0 hover:underline"
        >
          Mensagens e GIFs da Teka — Vento e chuva
        </a>
        <span className="mt-0.5 block text-neutral-500 sm:mt-0 sm:inline">
          {". "}
          Recurso externo; créditos conforme o blog.
        </span>
      </figcaption>
    </figure>
  );
}
