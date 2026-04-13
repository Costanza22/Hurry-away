/**
 * Logotipo em espiral tipo ciclone (marca Hurry Away).
 * `gradientId` evita colisão quando há mais de um SVG no DOM.
 */
export function HurryAwayLogo({
  className = "",
  gradientId = "ha-cyclone-grad",
}: Readonly<{ className?: string; gradientId?: string }>) {
  const g = `#${gradientId}`;
  return (
    <svg className={className} viewBox="0 0 44 44" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e02424" />
          <stop offset="55%" stopColor="#b01028" />
          <stop offset="100%" stopColor="#7c0d22" />
        </linearGradient>
      </defs>
      <path
        fill="none"
        stroke={`url(${g})`}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22 9c6.5 0 11 4.2 11 9.8 0 3.8-2.2 7.2-5.6 8.9-2.8 1.3-6.1 1.1-8.4-.6-1.8-1.4-2.7-3.5-2.4-5.6.3-2.4 2.4-4.1 4.9-4.1 2.2 0 3.9 1.6 4.1 3.6.2 1.7-.9 3.3-2.7 3.9-1.4.4-2.9 0-3.7-1.2"
      />
      <circle cx={22} cy={22} r={3.2} fill={`url(${g})`} />
    </svg>
  );
}
