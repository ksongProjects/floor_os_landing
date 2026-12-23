import { contactFormHref } from "@/site";

/** Rows as they read on the real Floor status page of the demo plant. */
const STUCK = [
  {
    tone: "danger",
    state: "Zone blocked",
    where: "Bay 5",
    why: "Overhead hoist out of service",
    next: "Free the zone when it can be used again.",
    holds: "Holds up 4 units",
  },
  {
    tone: "danger",
    state: "Unit blocked",
    where: "Unit 104320-2-04",
    why: "Flange set not received",
    next: "Chase the supplier.",
    holds: "Holds up 43 units",
  },
  {
    tone: "warn",
    state: "Nobody on it",
    where: "5 units in Receiving",
    why: "Ready for work, but nobody has started",
    next: "Needs: Material handler.",
    holds: "Waiting 2 h 52 min",
  },
] as const;

export function Hero() {
  return (
    <section className="screen hero" id="top">
      <div className="wrap">
        <div>
          <p className="eyebrow">Live shop floor operating system</p>
          <h1 className="hero-title">Find what is holding up your floor, and fix it today.</h1>
          <p className="lead">
            FloorOS shows what is stuck, why, and who can act, while there is still time to do
            something about it. For manufacturers, from one floor to many plants.
          </p>
          <div className="actions">
            <a className="btn primary" href={contactFormHref}>
              Book a walkthrough
            </a>
            <a className="btn ghost" href="#how">
              See how it works
            </a>
          </div>
          <p className="hero-note">
            No new hardware. A browser, printed QR codes and your crew&apos;s phones.
          </p>
        </div>
        <figure className="stuck">
          <figcaption className="stuck-head">
            <strong>Stuck now</strong>
            <span>Fab Hall A · demo plant</span>
          </figcaption>
          <ul>
            {STUCK.map((row) => (
              <li key={row.where}>
                <div className="stuck-top">
                  <span className={`chip ${row.tone}`}>{row.state}</span>
                  <span className="stuck-holds">{row.holds}</span>
                </div>
                <strong>{row.where}</strong>
                <p>{row.why}</p>
                <p className="stuck-next">
                  <span aria-hidden="true">→ </span>
                  {row.next}
                </p>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </section>
  );
}
