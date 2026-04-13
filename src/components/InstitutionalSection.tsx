import type { ReactNode } from "react";

/** Painel branco com borda suave (referência visual gov / Defesa Civil). */
export function InstitutionalSection({
  title,
  children,
  className = "",
  id,
}: Readonly<{
  title: string;
  children: ReactNode;
  className?: string;
  id?: string;
}>) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 border border-neutral-200 bg-white shadow-none ${className}`.trim()}
    >
      <h2 className="border-b border-neutral-200 bg-neutral-50 px-4 py-3 text-[15px] font-semibold tracking-tight text-neutral-900 sm:px-5">
        {title}
      </h2>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}
