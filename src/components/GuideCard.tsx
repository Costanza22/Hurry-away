import { Activity, Flame, Mountain, Wind, Waves } from "lucide-react";
import type { GuideTopic } from "@/lib/types";

const icons = {
  flame: Flame,
  waves: Waves,
  activity: Activity,
  wind: Wind,
  mountain: Mountain,
} as const;

export function GuideCard({ topic }: Readonly<{ topic: GuideTopic }>) {
  const Icon = icons[topic.icon];
  return (
    <article className="min-w-0 max-w-full border-0 bg-transparent p-4 sm:p-5">
      <div className="flex gap-3">
        <Icon className="u-accent mt-0.5 size-4 shrink-0 opacity-80" aria-hidden />
        <div className="min-w-0">
          <h3 className="text-[15px] font-medium u-text">{topic.title}</h3>
          <p className="mt-1 text-[13px] leading-relaxed u-muted">{topic.description}</p>
          <ul className="mt-3 space-y-2 border-t u-border pt-3 text-[13px] leading-relaxed u-muted">
            {topic.steps.map((step, i) => (
              <li key={i} className="flex gap-2">
                <span className="w-5 shrink-0 text-[11px] tabular-nums u-accent opacity-50">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
