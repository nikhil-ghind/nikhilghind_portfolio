import { profile } from "@/content/profile";
import { Container, Crosshairs } from "./primitives";

export function Footer() {
  const { footer, name } = profile;

  return (
    <footer className="border-t border-line/10 pb-32 pt-16 sm:pb-16">
      <Container>
        {footer.terminal.show && footer.terminal.lines.length > 0 && (
          <div className="structural-border group mb-12 p-5">
            <Crosshairs />
            <span className="tech-label -top-2 left-4">terminal</span>
            <div className="flex flex-col gap-2 pt-2 font-mono text-micro text-dim">
              {footer.terminal.lines.map((line, i) => (
                <p key={i}>
                  <span className="text-dim/60" aria-hidden>
                    ${" "}
                  </span>
                  {line}
                </p>
              ))}
              <p aria-hidden>
                <span className="text-dim/60">$ </span>
                <span className="inline-block h-[1.05em] w-[7px] animate-pulse bg-accent align-[-0.15em]" />
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">{name}</p>
          <p className="eyebrow">&copy; {new Date().getFullYear()}</p>
        </div>
      </Container>
    </footer>
  );
}
