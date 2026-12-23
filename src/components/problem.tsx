const GAPS = [
  {
    title: "People wait for work",
    detail: "The next job is ready, but nobody told the person who is free.",
  },
  {
    title: "Units pile up at one step",
    detail: "One full or blocked bay holds up everything behind it.",
  },
  {
    title: "Problems go unreported",
    detail: "A cracked clamp gets worked around until it fails inspection.",
  },
  {
    title: "Delays show up too late",
    detail: "The late order is found in the end-of-week numbers, when it cannot be saved.",
  },
];

const GAINS = [
  {
    title: "More output",
    detail: "Fix the step that limits the whole floor first, instead of the loudest one.",
  },
  {
    title: "Fewer calls and walks",
    detail: "Leads stop chasing “where is that unit?” Operators find answers without stopping a lead.",
  },
  {
    title: "Less reporting",
    detail: "Shift reports and status updates are drafted from the work itself. You check and send.",
  },
];

/** Why somebody should read on: the problem, then what solving it is worth. */
export function Problem() {
  return (
    <section className="screen alt compact" id="problem">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">The problem</p>
          <h2>Most lost time is not a breakdown. It is the gap between jobs.</h2>
          <p className="lead">
            Whiteboards and spreadsheets are wrong by mid-shift. So the gaps stay hidden until
            somebody walks the floor and asks.
          </p>
        </div>
        <ul className="gap-grid">
          {GAPS.map((gap) => (
            <li className="reveal" key={gap.title}>
              <h3>{gap.title}</h3>
              <p>{gap.detail}</p>
            </li>
          ))}
        </ul>

        <div className="gains reveal">
          <h3 className="gains-title">Why it is worth fixing</h3>
          <dl>
            {GAINS.map((gain) => (
              <div key={gain.title}>
                <dt>{gain.title}</dt>
                <dd>{gain.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
