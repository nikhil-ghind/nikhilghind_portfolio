import Image from "next/image";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/**
 * Portrait, treated as a plate in a technical document rather than a social
 * avatar: hairline frame, corner marks, a pinned location label, and a spec
 * block underneath.
 *
 * Held in greyscale to sit inside the monochrome system, and restored to full
 * colour on hover — the one place on the page where colour is the reward.
 */
export function Portrait({
  className,
  sizes = "(min-width: 768px) 300px, 100vw",
}: {
  className?: string;
  sizes?: string;
}) {
  const { photo, name, role, location } = profile;
  if (!photo) return null;

  return (
    <figure className={cn("structural-border group/portrait bg-base", className)}>
      <span className="crosshair ch-tl" aria-hidden />
      <span className="crosshair ch-tr" aria-hidden />
      <span className="crosshair ch-bl" aria-hidden />
      <span className="crosshair ch-br" aria-hidden />
      <span className="tech-label -top-2 left-4">{location}</span>

      <div className="overflow-hidden p-1.5 pt-4">
        <div className="relative overflow-hidden">
          <Image
            src={photo}
            alt={`${name}, ${role}`}
            width={651}
            height={791}
            sizes={sizes}
            className="h-auto w-full grayscale contrast-[1.08] transition-all duration-700 ease-standard group-hover/portrait:grayscale-0 group-hover/portrait:contrast-100"
          />
          {/* keeps the plate seated in the page's near-black ground */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/45 to-transparent transition-opacity duration-700 group-hover/portrait:opacity-0"
            aria-hidden
          />
        </div>
      </div>

      <figcaption className="border-t border-line/10 p-4">
        <dl className="flex flex-col gap-1.5">
          {[
            ["Name", name],
            ["Role", role],
            ["Based", location],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-3">
              <dt className="eyebrow w-12 shrink-0">{k}</dt>
              <dd className="font-mono text-nano text-fg">{v}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}
