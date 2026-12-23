const STEPS = [
  {
    title: "Scan to start",
    detail:
      "Operators scan the QR code at a station, or press a button. The floor reports itself as people work, so nobody updates a spreadsheet.",
  },
  {
    title: "See what is stuck, and why",
    detail:
      "Floor status lists each problem once: where, why, for how long, who can act, and how many units it holds up.",
  },
  {
    title: "Send the right person",
    detail:
      "You set the rules. A reported problem becomes a repair job, a late task alerts a lead, and a declined job goes to the next free person.",
  },
];

export function How() {
  return (
    <section className="screen compact" id="how">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">How it works</p>
          <h2>Three steps, on every shift.</h2>
        </div>
        <ol className="how-steps">
          {STEPS.map((step, i) => (
            <li className="reveal" key={step.title}>
              <span className="step-num" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
