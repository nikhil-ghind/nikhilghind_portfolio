import { profile } from "@/content/profile";
import { Container } from "./primitives";

export function Footer() {
  const { name } = profile;

  return (
    <footer className="border-t border-line/10 pb-32 pt-16 sm:pb-16">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">{name}</p>
          <p className="eyebrow">&copy; {new Date().getFullYear()}</p>
        </div>
      </Container>
    </footer>
  );
}
