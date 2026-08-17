import { profile } from "@/content/profile";
import { Container } from "./primitives";

export function Footer() {
  const { footer, name } = profile;

  return (
    <footer className="border-t border-line bg-surface-deep py-14">
      <Container>
        {footer.terminal.show && footer.terminal.lines.length > 0 && (
          <div className="mb-10 rounded-card border border-line bg-surface-inset p-5">
            <p className="mb-3 flex items-center gap-2 font-mono text-nano uppercase tracking-code text-ink-50">
              <span className="h-1.5 w-1.5 rounded-pill bg-signal-pos" aria-hidden />
              terminal
            </p>
            <div className="flex flex-col gap-1.5 font-mono text-micro text-ink-70">
              {footer.terminal.lines.map((line, i) => (
                <p key={i}>
                  <span className="text-ink-40" aria-hidden>
                    ${" "}
                  </span>
                  {line}
                </p>
              ))}
              <p aria-hidden>
                <span className="text-ink-40">$ </span>
                <span className="caret" />
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="font-mono text-nano uppercase tracking-code text-ink-50">
            {name}
          </p>
          <p className="font-mono text-nano tracking-code text-ink-40">
            &copy; {new Date().getFullYear()}
          </p>
        </div>
      </Container>
    </footer>
  );
}
