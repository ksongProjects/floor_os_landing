type Suite = {
  tag: string;
  title: string;
  sub: string;
  major: { title: string; detail: string }[];
  groups: { category: string; items: string[] }[];
};

const SUITES: Suite[] = [
  {
    tag: "C-Level & Directors",
    title: "Executive",
    sub: "Every site on one live map, with the numbers and the bottleneck.",
    major: [
      {
        title: "Command center",
        detail: "All plants on one map. Click a site for live numbers and what needs attention.",
      },
      {
        title: "Company and line view",
        detail: "Units per department and per stage, from supply to shipping, across sites.",
      },
      {
        title: "Bottlenecks with proof",
        detail: "The step that limits output, why, and before / after results of each fix.",
      },
      {
        title: "Status email, SSO and API",
        detail: "AI-drafted updates from live figures, single sign-on, API keys and webhooks.",
      },
    ],
    groups: [
      {
        category: "Command center and company",
        items: [
          "Every site on one map with state, headcount and attention count",
          "Site details: output, on-pace share, active stations, current bottleneck",
          "Company view: units per department, each site on its own clock",
          "Line view: units per stage and state across floors and sites",
          "AI-drafted status email, sent from your Google or Microsoft mailbox",
        ],
      },
      {
        category: "Reports",
        items: [
          "Summary of every floor, with an AI weekly brief a manager approves first",
          "Alerts for unusual days, sent to the people who follow them",
          "Delivery, finance, inventory and people & quality reports",
          "Your own charts, or ask for one in plain words",
          "Bottleneck report with checked causes and suggested fixes",
          "Before / after tracking for each improvement",
          "Shift reports about 15 minutes after shift end",
          "Meeting sheets and CSV export of every report",
        ],
      },
      {
        category: "Security and integration",
        items: [
          "Invite people by email; they use a password, Google or Microsoft",
          "Company SSO with Microsoft Entra ID, Okta and Google (OIDC and SAML 2.0)",
          "Roles per site and floor, audit log, nightly backups",
          "API keys and signed webhooks for your ERP or warehouse system",
          "AI off until enabled, with a monthly budget cap",
        ],
      },
    ],
  },
  {
    tag: "Managers, Planners & Leads",
    title: "Manager",
    sub: "Plan the work, watch it move, and act before it is late.",
    major: [
      {
        title: "Floor status and Board",
        detail: "What is stuck, why, who can act, and how many units it holds up.",
      },
      {
        title: "Workflows",
        detail: "When something happens, send a job to a team or its next free person.",
      },
      {
        title: "Planning, lines and inventory",
        detail: "Late risk before work starts, line stages, and short parts from your ERP.",
      },
      {
        title: "Ask AI that prepares the next step",
        detail: "Ask about any plant, order or shift. It drafts the job or move; you approve it.",
      },
    ],
    groups: [
      {
        category: "Live floor",
        items: [
          "Floor status: one row per problem, the most blocking first",
          "Held floor space: which finished units have not moved, for how long, and why",
          "Zones with their room, what is worked in them and what waits outside",
          "Present mode for a wall screen",
          "Board with pace bars, delayed stations first",
          "Zones and stations set up in two lists, with printable QR codes",
        ],
      },
      {
        category: "Orders, lines and supply",
        items: [
          "Planning queue with readiness, start dates and late risk",
          "Release an order to a floor or a line",
          "Orders, line items, units and step-by-step tasks",
          "Tests that pass or fail, with rework only after a fail",
          "Order import from CSV with a preview before saving",
          "Line view per floor, with Supply as the first stage",
          "Inventory mirror by CSV or API: short parts flag the units they hold up",
          "Inbound supplier lines: expected, received, kitted, late",
        ],
      },
      {
        category: "Ask AI and knowledge",
        items: [
          "Answers across plants, orders, people, stock and reports, with sources",
          "Prepares jobs, messages and moves as cards you approve or dismiss",
          "Remembers standing facts about your company once you approve them",
          "Knowledge base with a safety-first review queue",
          "AI suggestions for the floor that a person accepts or dismisses",
        ],
      },
      {
        category: "Automate and people",
        items: [
          "Workflow builder with dry-run, run history and a kill switch",
          "Who is here by department and team, shifts, training sign-off with expiry",
          "Inbox: send jobs and notices to a person, team, role or floor",
        ],
      },
    ],
  },
  {
    tag: "Floor Workers & Trades Operators",
    title: "Pro",
    sub: "The Android app for the floor: scan, work and speak, even offline. Ask when connected.",
    major: [
      {
        title: "Scan or tap to start",
        detail: "Scan a station or zone QR, or press a button, to start a task or finish a move.",
      },
      {
        title: "Hold-to-talk voice notes",
        detail: "Speak mid-task. The transcript reaches the web in seconds.",
      },
      {
        title: "Watch-outs and Ask AI",
        detail: "Safety and quality reminders at task start, answers with sources.",
      },
      {
        title: "Offline queue",
        detail: "Keep working without Wi-Fi. Your work syncs once, back in range.",
      },
    ],
    groups: [
      {
        category: "Station work",
        items: [
          "QR scanner for stations, machines and zones",
          "Timer with pace against expected time",
          "Piece counter with undo, pause, resume and end work",
          "Passed or Failed on a test step, with what failed",
          "Report a problem on the step you are on",
          "Job steps with drawings and photo capture",
          "Move-job queue for material handlers",
          "No phone? My work in the web app does the same with buttons",
        ],
      },
      {
        category: "Voice, knowledge and AI",
        items: [
          "Voice notes on any task, also offline",
          "Things to watch out for when work starts",
          "Ask AI from SOPs, voice notes and the live floor, with sources",
          "Articles you have opened on the phone, also offline",
        ],
      },
      {
        category: "Shifts and lead tools",
        items: [
          "Clock in and out, My shifts, My training",
          "Inbox with push notifications, and a bell on Home",
          "For managers: floors at a glance, what is stuck now, Who is here",
          "Company totals, departments, sites and people for leadership",
          "Sign in with a password, Google, Microsoft or your company SSO",
        ],
      },
    ],
  },
];

export function Roles() {
  return (
    <section className="screen compact" id="roles">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Three suites · One live model</p>
          <h2>Built for the boardroom, the plant office and the bays.</h2>
          <p className="lead">
            What each role gets. Expand a suite for the full list.
          </p>
        </div>
        <div className="roles">
          {SUITES.map((s) => {
            const total = s.major.length + s.groups.reduce((sum, g) => sum + g.items.length, 0);
            return (
              <article className="role suite-card reveal" key={s.title}>
                <div>
                  <span className="tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.sub}</p>
                </div>

                <div className="major-list" aria-label={`${s.title} major features`}>
                  <div className="major-head">★ Highlights</div>
                  {s.major.map((m) => (
                    <div className="major-item" key={m.title}>
                      <strong>{m.title}</strong>
                      <span>{m.detail}</span>
                    </div>
                  ))}
                </div>

                <details className="suite-expand">
                  <summary>
                    <span>Full list ({total} features)</span>
                    <span className="expand-icon" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="suite-groups">
                    {s.groups.map((g) => (
                      <div className="suite-group" key={g.category}>
                        <h4>{g.category}</h4>
                        <ul>
                          {g.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
