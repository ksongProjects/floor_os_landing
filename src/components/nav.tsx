import { contactFormHref, SITE } from "@/site";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#use-cases", label: "Screens" },
  { href: "#roles", label: "Features" },
  { href: "#platform", label: "Security" },
];

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <Brand />
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          <ThemeToggle />
          <a className="btn ghost small" href={SITE.signInUrl}>
            Sign in
          </a>
          <a className="btn primary small contact-link" href={contactFormHref}>
            Book a walkthrough
          </a>
        </div>
      </div>
    </header>
  );
}
