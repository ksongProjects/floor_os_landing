import { contactFormHref, SITE } from "@/site";
import { AppQr } from "./app-qr";
import { Brand } from "./brand";

function AndroidDownloadBadge() {
  return (
    <svg viewBox="0 0 220 48" width="210" height="45" aria-hidden="true">
      <rect width="220" height="48" rx="4" fill="#0b0e12" stroke="#303742" strokeWidth="1.2" />
      <g transform="translate(15 11)">
        <path
          d="M5.2 6.8 3.6 4.1a.6.6 0 0 1 1-.6l1.7 2.8a9.8 9.8 0 0 1 7.4 0l1.7-2.8a.6.6 0 1 1 1 .6l-1.6 2.7A8.8 8.8 0 0 1 19 14H1a8.8 8.8 0 0 1 4.2-7.2Z"
          fill="#34D399"
        />
        <circle cx="6.8" cy="10.8" r="1.1" fill="#0b0e12" />
        <circle cx="13.2" cy="10.8" r="1.1" fill="#0b0e12" />
        <rect x="2.5" y="15.5" width="15" height="9" rx="2.5" fill="#34D399" />
      </g>
      <text
        x="48"
        y="18"
        fill="#c2cad4"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.06em"
        fontFamily="system-ui, sans-serif"
      >
        ANDROID APK · FLOOROS PRO
      </text>
      <text
        x="48"
        y="34"
        fill="#ffffff"
        fontSize="14"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        Download for Android
      </text>
    </svg>
  );
}

export function Cta() {
  return (
    <section className="screen compact hero cta" id="get-started">
      <div className="wrap">
        <p className="eyebrow">Get started</p>
        <h2>Live on your first floor in a day.</h2>
        <p className="lead">
          Tour a live demo plant first. Then pilot one floor for 30 days, with direct founder
          support. We agree what to measure, then compare week one with week four.
        </p>
        <div className="actions">
          <a className="btn primary" href={contactFormHref}>
            Book a walkthrough
          </a>
          <a className="btn ghost" href={SITE.signInUrl}>
            Sign in to {SITE.name}
          </a>
        </div>
        <a className="status-link" href={SITE.statusUrl} target="_blank" rel="noopener noreferrer">
          Server status
        </a>
        <div
          style={{
            marginTop: 28,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
          aria-label="Download FloorOS Pro mobile app"
        >
          <div
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: 12,
              padding: "8px 12px",
              borderRadius: "var(--radius-lg)",
              background: "rgb(255 255 255 / 0.05)",
              border: "1px solid rgb(255 255 255 / 0.14)",
            }}
          >
            <a
              href={SITE.androidAppUrl}
              aria-label="Download FloorOS Pro Android APK"
              style={{ display: "inline-flex", lineHeight: 0 }}
            >
              <AndroidDownloadBadge />
            </a>
            <AppQr label="QR code to download FloorOS Pro Android APK" />
          </div>
          <p className="hero-note" style={{ marginTop: 0 }}>
            Android app available now. iOS coming soon; the web app works in any phone browser.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Brand />
        <nav aria-label="Footer">
          <a href="#how">How it works</a>
          <a href="#use-cases">Screens</a>
          <a href="#roles">Features</a>
          <a href="#platform">Security</a>
          <a href={SITE.platformUrl}>Sign in</a>
          <a href={contactFormHref}>Contact</a>
        </nav>
        <span>
          © {new Date().getFullYear()} {SITE.name}
        </span>
      </div>
    </footer>
  );
}
