import { profile } from "@/content/profile";
import { Container } from "./primitives";

/** Thin text-only credibility row that sits directly under the hero. */
export function TrustRow() {
  const { trust } = profile;
  if (!trust.items.length) return null;

  return (
    <div className="border-y border-line/10 py-5">
      <Container className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="eyebrow">{trust.label}</span>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {trust.items.map((item, i) => (
            <li key={item.label} className="flex items-center gap-5">
              {i > 0 && (
                <span className="text-dim/50" aria-hidden>
                  ·
                </span>
              )}
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                className="font-mono text-nano uppercase tracking-code text-dim transition-colors duration-300 hover:text-fg"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
