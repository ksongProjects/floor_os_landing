"use client";

import { useState } from "react";
import { Clip } from "./clip";

type ShotTab = {
  id: string;
  label: string;
  crumb: string;
  badge: string;
  badgeTone?: "live" | "ok" | "warn" | "default";
  src: string;
  /** A clip in /clips that plays instead of the picture. */
  clip?: string;
  alt: string;
  /** One line under the tab's label: what this screen shows. */
  hint: string;
};

type ShowcaseBlock = {
  tag: string;
  title: string;
  summary: string;
  tabs: [ShotTab, ...ShotTab[]];
};

const SHOWCASES: ShowcaseBlock[] = [
  {
    tag: "Floor status",
    title: "See what is stuck, why, and who can act",
    summary: "The problem that holds up the most units is near the top.",
    tabs: [
      {
        id: "floor-status",
        label: "Floor status",
        crumb: "Manager · Fab Hall A · Status",
        badge: "What is stuck, and why",
        badgeTone: "warn",
        src: "/screenshots/status.png",
        clip: "status",
        alt: "FloorOS Status page for Fab Hall A: a blocked bay, units waiting for supplier material, units with nobody on them and 34 units waiting for a zone, each with the reason, the next step, the wait and how many units it holds up",
        hint: "One row per problem: where, why, how long, who can act, and how many units it holds up.",
      },
      {
        id: "board",
        label: "Station Board",
        crumb: "Manager · Fab Hall A · Board",
        badge: "Delayed first",
        badgeTone: "warn",
        src: "/screenshots/board.png",
        clip: "board",
        alt: "FloorOS live station Board: who is on each station, with a pace bar, and the stations waiting for someone",
        hint: "One card per station: who, which task, and a pace bar. Trouble sorts to the top.",
      },
      {
        id: "board-big",
        label: "A big floor",
        crumb: "Manager · Mississauga Plant · Skid Line 1 · Board",
        badge: "82 stations",
        badgeTone: "live",
        src: "/screenshots/board-big.png",
        alt: "FloorOS Board of Skid Line 1 with 82 stations: who works where, the task and unit with a pace bar, paused stations first, and the next orders in the queue",
        hint: "82 stations on one floor. Filter by department, team or role to see only yours.",
      },
      {
        id: "ai-suggestions",
        label: "AI Suggestions",
        crumb: "Manager · Fab Hall A · Board · Suggestions",
        badge: "People decide",
        badgeTone: "ok",
        src: "/screenshots/ai-suggestions.png",
        clip: "ai-suggestions",
        alt: "FloorOS Board with AI Suggestions for Fab Hall A: open an idle weld station, send help to a delayed one, move a waiting unit, each with what it is based on",
        hint: "AI reads the live floor every hour, or when asked, and suggests what to do now.",
      },
    ],
  },
  {
    tag: "Bottlenecks",
    title: "Fix the step that limits the whole floor",
    summary: "FloorOS names it, explains it, and measures whether your fix worked.",
    tabs: [
      {
        id: "bottlenecks-ai",
        label: "Causes and fixes",
        crumb: "Reports · Operations · Bottlenecks",
        badge: "Figures checked",
        badgeTone: "ok",
        src: "/screenshots/bottlenecks-ai.png",
        clip: "bottlenecks",
        alt: "FloorOS Bottlenecks report naming the weld bays as the bottleneck, with likely causes and suggested fixes, each with a Start improvement button",
        hint: "Names the step that limits output, explains why and suggests fixes.",
      },
      {
        id: "bottlenecks-improvements",
        label: "Improvements",
        crumb: "Reports · Operations · Bottlenecks",
        badge: "Before vs. after",
        badgeTone: "default",
        src: "/screenshots/bottlenecks-improvements.png",
        alt: "FloorOS stage figures and an improvement in progress: its before figures, the target and a review date",
        hint: "Turn a fix into a tracked improvement, then measure it against the figures before.",
      },
    ],
  },
  {
    tag: "Workflows",
    title: "Close the gaps between jobs automatically",
    summary: "Your rules send the job. Nobody has to notice, call or walk over.",
    tabs: [
      {
        id: "automate-branches",
        label: "Branching workflow",
        crumb: "Manager · Automate · Late task → right help",
        badge: "13 steps",
        badgeTone: "live",
        src: "/screenshots/automate-branches.png",
        clip: "automate-branches",
        alt: "FloorOS workflow with 13 steps: when a task runs late it checks the station and the shift, then assigns a free person, escalates, sends a job or flags the shift report",
        hint: "One late task, six possible outcomes: by station, by shift and by who is free.",
      },
      {
        id: "automate",
        label: "Workflows",
        crumb: "Manager · Automate · Problem → repair job",
        badge: "● Run history",
        badgeTone: "ok",
        src: "/screenshots/automate.png",
        clip: "automate-problem",
        alt: "FloorOS Automate workflow Problem to repair job with its run history",
        hint: "A reported problem becomes a repair job for Maintenance, and a declined job goes to the next free person. Every run is logged.",
      },
    ],
  },
  {
    tag: "Ask AI and knowledge",
    title: "Ask instead of asking around",
    summary: "Your best people's know-how stays on the floor, with sources.",
    tabs: [
      {
        id: "ask-ai",
        label: "Ask AI",
        crumb: "Ask AI · Floor: Fab Hall A",
        badge: "Permission-scoped",
        badgeTone: "ok",
        src: "/screenshots/ask-floor-close.png",
        clip: "ask-floor",
        alt: "FloorOS Ask AI answering what is holding up Fab Hall A right now: units stuck waiting for room, a delayed fit-up task and 11 open jobs, with links to its sources",
        hint: "Answers from the live floor, orders, reports and approved articles, with sources. It can prepare a job for you to approve.",
      },
      {
        id: "voice-note",
        label: "Voice note",
        crumb: "Knowledge · Notes · Weld 1A",
        badge: "Gloves-on capture",
        badgeTone: "live",
        src: "/screenshots/voice-note-summary.png",
        clip: "voice-note-summary",
        alt: "FloorOS voice note from Weld 1A about a cracked fixture clamp, with its AI summary, key points, watch-out tags and transcript",
        hint: "A spoken note becomes a transcript, a summary and watch-out tags.",
      },
      {
        id: "knowledge-review",
        label: "Review queue",
        crumb: "Knowledge · To review",
        badge: "Safety first",
        badgeTone: "warn",
        src: "/screenshots/knowledge-review.png",
        alt: "FloorOS Knowledge Review: an addition to the Weld 1A fixture setup article, with the voice note lines behind it, awaiting approval",
        hint: "AI drafts SOP changes from voice notes. Nothing publishes without approval.",
      },
    ],
  },
  {
    tag: "Planning",
    title: "Know which orders will be late before they start",
    summary: "From the queue to shipping, on one line.",
    tabs: [
      {
        id: "planning-queue",
        label: "Queue",
        crumb: "Planner · Planning · Queue",
        badge: "Late risk first",
        badgeTone: "warn",
        src: "/screenshots/planning-queue.png",
        clip: "planning-release",
        alt: "FloorOS Planning Queue with late orders marked Won't make it, and an order released to the Skid build line, with each step on its stage and floor",
        hint: "Every order not started yet, with its late risk. One click puts it on its line.",
      },
      {
        id: "order-detail",
        label: "Order",
        crumb: "Planner · Planning · Orders · CO 111852",
        badge: "Supplier late",
        badgeTone: "warn",
        src: "/screenshots/order-detail.png",
        alt: "FloorOS order for five skids in two line items: supplier material received, kitted or late, and one unit in rework while another is in test",
        hint: "Several line items in one order: supplier material, kitting, and where each unit is now.",
      },
      {
        id: "line-view",
        label: "Line view",
        crumb: "Command center · Company · Lines",
        badge: "Supply → ship",
        badgeTone: "default",
        src: "/screenshots/line-view.png",
        alt: "FloorOS line view of the Packaged skids line from Supply through Receive, Fabrication, Assembly and Test, with units per stage by state and per floor, and each site below",
        hint: "One line from supply to shipping: units per stage, by state and by floor.",
      },
    ],
  },
  {
    tag: "Command center",
    title: "Every plant on one screen",
    summary: "The same live numbers from the boardroom to the bay.",
    tabs: [
      {
        id: "command-center",
        label: "Command center",
        crumb: "Executive · Command center · Sites map",
        badge: "● Live",
        badgeTone: "live",
        src: "/screenshots/command-center.png",
        clip: "command-center",
        alt: "FloorOS Command center map with five sites in Canada and the US and the Calgary Plant details open: people here, output today, on pace, current bottleneck and needs attention",
        hint: "All sites on one map. Click one for live numbers, the bottleneck and what needs attention.",
      },
      {
        id: "company-live",
        label: "Company view",
        crumb: "Executive · Command center · Company",
        badge: "Updates every 2 s",
        badgeTone: "ok",
        src: "/screenshots/company-live.png",
        alt: "FloorOS Company view with people here, units per department from Planning to Shipping, and the Packaged skids line by stage",
        hint: "People here, units per department in route order, and each line stage by stage.",
      },
    ],
  },
  {
    tag: "Reports and people",
    title: "Reports that write themselves",
    summary: "AI drafts, a person approves.",
    tabs: [
      {
        id: "reports-summary",
        label: "Summary",
        crumb: "Executive · Reports · Summary",
        badge: "Approved by a person",
        badgeTone: "ok",
        src: "/screenshots/reports-summary.png",
        clip: "reports-summary",
        alt: "FloorOS Reports Summary for last week: an AI brief approved by a manager with what changed, why and what to do, the alerts card and the headline figures",
        hint: "Every week AI drafts a brief from your figures. A manager approves it, and unusual days become alerts.",
      },
      {
        id: "reports-my-reports",
        label: "My reports",
        crumb: "Reports · My reports",
        badge: "Ask for a chart",
        badgeTone: "default",
        src: "/screenshots/reports-my-reports.png",
        clip: "reports-ask-chart",
        alt: "FloorOS My reports: a chart asked for in plain words, with the chart settings the AI picked, to check before saving",
        hint: "Build your own charts, or ask for one in plain words. AI picks the settings; it never sees the figures.",
      },
      {
        id: "shift-report",
        label: "Shift reports",
        crumb: "Reports · Operations · Shifts",
        badge: "Written for you",
        badgeTone: "default",
        src: "/screenshots/shift-report.png",
        alt: "FloorOS shift report with pieces, worked hours, reported problems and who worked where",
        hint: "Ready about 15 minutes after each shift: pieces, hours, problems and who worked where.",
      },
      {
        id: "who-is-here",
        label: "Who is here",
        crumb: "Manager · People · Who is here",
        badge: "● Live",
        badgeTone: "live",
        src: "/screenshots/who-is-here.png",
        clip: "who-is-here",
        alt: "FloorOS Who is here page with each department's people by state, and everyone in Fabrication with the task they are on",
        hint: "Pick a department or team to see who is working, on break, busy or free.",
      },
    ],
  },
];

function ShowcaseWindow({ block }: { block: ShowcaseBlock }) {
  const [activeId, setActiveId] = useState(block.tabs[0].id);
  const active = block.tabs.find((t) => t.id === activeId) ?? block.tabs[0];

  return (
    <article className="case-block side reveal">
      <div className="case-head">
        <span className="tag">{block.tag}</span>
        <h3>{block.title}</h3>
        <p className="case-summary">{block.summary}</p>
      </div>

      <div className="shot-tabs" role="tablist" aria-label={`${block.title} views`}>
        {block.tabs.map((tab) => {
          const selected = tab.id === active.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`shot-tab${selected ? " active" : ""}`}
              onClick={() => setActiveId(tab.id)}
            >
              <span className="shot-tab-label">{tab.label}</span>
              <span className="shot-tab-hint">{tab.hint}</span>
            </button>
          );
        })}
      </div>

      <div className="app-window screenshot-window">
        <div className="app-topbar">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="app-crumb">
            <strong>{active.crumb}</strong>
          </div>
          <span className={`chip${active.badgeTone && active.badgeTone !== "default" ? ` ${active.badgeTone}` : ""}`}>
            {active.badge}
          </span>
        </div>

        <div className="shot-frame">
          {active.clip ? (
            <Clip
              key={active.id}
              name={active.clip}
              label={active.alt}
              width={1600}
              height={1000}
              className="shot-img"
            />
          ) : (
            <img
              src={active.src}
              alt={active.alt}
              width={1600}
              height={1000}
              loading="lazy"
              className="shot-img"
            />
          )}
        </div>
      </div>
    </article>
  );
}

export function UseCases() {
  return (
    <section className="screen alt compact" id="use-cases">
      <div className="wrap wide-wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Real product screens</p>
          <h2>See FloorOS running.</h2>
          <p className="lead">
            Real screens and clips, with demo data. Pick a view to change the picture.
          </p>
        </div>

        <div className="cases-stack">
          {SHOWCASES.map((block) => (
            <ShowcaseWindow block={block} key={block.tag} />
          ))}

          <article className="case-block side phone-block reveal">
            <div className="case-head">
              <span className="tag">Pro · Android app</span>
              <h3>Scan, work and speak, even offline</h3>
              <p className="case-summary">For operators, on their own phones.</p>
              <ul className="checks">
                <li>Scan a QR code or press a button to start a task or finish a move.</li>
                <li>Safety reminders and drawings show as work starts.</li>
                <li>Voice notes with gloves on. Ask AI when connected.</li>
                <li>Work, photos and notes wait offline and sync once, back in range.</li>
                <li>No phone? My work in the web app does the same.</li>
              </ul>
            </div>
            <div className="pro-phones">
              <figure>
                <Clip
                  name="phone-work"
                  label="FloorOS Pro on Android: opening the job in progress, with its requirements, timer, pace bar and piece buttons"
                  width={720}
                  height={1616}
                  className="phone-img"
                />
                <figcaption>An operator&apos;s job</figcaption>
              </figure>
              <figure>
                <img
                  src="/screenshots/phone-status.png"
                  alt="FloorOS Pro on Android: a manager's floor with what is stuck now, why, and who can act"
                  width={720}
                  height={1616}
                  loading="lazy"
                  className="phone-img"
                />
                <figcaption>A manager&apos;s floor</figcaption>
              </figure>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
