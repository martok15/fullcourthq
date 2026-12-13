"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Buttons and passing lanes share the half court's 600 × 450 coordinate system.
const steps = [
  {
    name: "Signup", x: 300, y: 351,
    title: "Ava joins the Lady Hawks.",
    detail: "Her parent registers her for 10U and signs the club waiver in the same step.",
    link: "See programs and registration", href: "#tour-tab-programs",
  },
  {
    name: "Roster", x: 100, y: 252,
    pass: "M254 350 C204 350 190 292 147 269",
    title: "Ava takes jersey number 12.",
    detail: "Ava’s coach can check her in at practice and see who else has arrived.",
    link: "See practice check-in", href: "#tour-check-in",
  },
  {
    name: "Dues", x: 103, y: 81,
    pass: "M86 209 Q42 156 62 99",
    title: "December dues are in.",
    detail: "Ava’s family pays $135. The director sees who’s paid and can remind just the families who still owe.",
    link: "See club billing", href: "#billing",
  },
  {
    name: "Schedule", x: 498, y: 252,
    pass: "M149 90 C212 132 146 277 448 254",
    title: "Saturday’s game is set.",
    detail: "Ava plays Storm on Court 2 at 10 AM. Her parents see it alongside Eli’s 1 PM game.",
    link: "See the family schedule", href: "#tour-tab-families",
  },
  {
    name: "Family app", x: 300, y: 119,
    pass: "M503 207 C560 74 404 54 344 112",
    title: "Ava’s in for Saturday.",
    detail: "Her parent taps “Going” in the app. The coach sees nine players coming and one family left to reply.",
    link: "See the parent RSVP", href: "#tour-rsvp",
  },
];

const last = steps.length - 1;
const stepDuration = 8000;
const visibleFraction = 0.8;

function HalfCourt({ active, playing }: { active: number; playing: boolean }) {
  // Bring the ball in from the sideline when the walkthrough starts.
  const ballPath = steps[active].pass ?? (playing ? "M12 366 C70 423 182 417 273 351" : null);
  return (
    <svg viewBox="0 0 600 450" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <marker id="pass-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M1 1 5 3 1 5" stroke="#261740" strokeWidth="1.25" />
        </marker>
        <marker id="lane-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M1 1 5 3 1 5" stroke="#fff5de" strokeWidth="1.25" />
        </marker>
        <linearGradient id="lane-pass" gradientUnits="userSpaceOnUse" x1="388" x2="389" y1="0" y2="0">
          <stop stopColor="#fff5de" />
          <stop offset="1" stopColor="#261740" />
        </linearGradient>
      </defs>
      <g stroke="#fff5de" strokeWidth="2.5">
        <path d="M212 20h176v189H212Z" fill="#3d2261" />
        <path d="M20 20h560v410H20z" />
        <path d="M48 20V86a252 238 0 0 0 504 0V20M233 430a67 67 0 0 1 134 0" />
        <path d="M234 209a66 66 0 0 0 132 0" />
        <path d="M234 209a66 66 0 0 1 132 0" strokeDasharray="9 9" opacity=".24" />
        <path d="M203 89h9m-9 30h9m-9 30h9m-9 30h9m176-90h9m-9 30h9m-9 30h9m-9 30h9" />
        <path d="M265 46h70" strokeWidth="5" />
        <path d="M300 48v4" stroke="#f5a749" strokeWidth="4" />
        <circle cx="300" cy="60" r="8" stroke="#f5a749" strokeWidth="4" />
      </g>
      <g stroke="#60305b" strokeWidth="5" opacity=".8">
        <path d="M154 177q12 9 23 24m-25-3q14-9 22-22M399 308q12 9 19 23m-21-3q16-12 24-18M402 162q10 12 24 18m-25 2q9-10 20-23" />
      </g>
      {steps.map(({ name, pass }, index) => pass && (
        <g key={name} strokeWidth="4" stroke={index === last ? "url(#lane-pass)" : "#261740"}>
          <path d={pass} strokeDasharray="8 10" markerEnd={index === last ? "url(#lane-arrow)" : "url(#pass-arrow)"} />
          {index <= active && <path className="playbook__pass" d={pass} pathLength="1" />}
        </g>
      ))}
      {ballPath && (
        <g key={active} className="playbook__ball" style={{ offsetPath: `path("${ballPath}")` }} stroke="#321b24" strokeWidth="1.8">
          <circle r="12" fill="#ffa435" />
          <path d="M-12 0h24M0-12v24M-7-9q6 9 0 18M7-9q-6 9 0 18" />
        </g>
      )}
    </svg>
  );
}

export function ClubPlaybook() {
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const [manual, setManual] = useState(false);
  const step = steps[active];
  const playing = canAutoplay && !manual && active < last;

  useEffect(() => {
    const section = sectionRef.current;
    const detail = detailRef.current;
    if (!section || !detail || !("IntersectionObserver" in window)) return;

    const autoplay = window.matchMedia("(min-width: 961px) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    let visible = false;
    const sync = () => setCanAutoplay(visible && !document.hidden && autoplay.matches);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        // The court can appear before the step is far enough onscreen to read.
        if (entry.target === detail) {
          visible = entry.intersectionRatio >= visibleFraction;
        } else if (!entry.isIntersecting && autoplay.matches) {
          // Only restart the automatic tour. Keep a phone visitor's chosen step.
          setActive(0);
          setManual(false);
        }
      }
      sync();
    }, { threshold: [0, visibleFraction] });
    observer.observe(detail);
    observer.observe(section);
    document.addEventListener("visibilitychange", sync);
    autoplay.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      autoplay.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive(active + 1), stepDuration);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  function selectStep(index: number) {
    setManual(true);
    setActive(index);
  }

  return (
    <section ref={sectionRef} id="playbook" className="system" aria-labelledby="system-heading" onFocus={() => setManual(true)}>
      <div className="site-shell system__grid">
        <div className="system__copy">
          <p className="kicker">One connected club</p>
          <h2 id="system-heading">From signup to game day.</h2>
          <p>See how one signup connects the team roster, monthly dues and the family calendar.</p>
        </div>
        <div className="playbook" data-reveal>
          <div className="playbook__court" role="group" aria-label="Choose a step in Ava’s season">
            <HalfCourt active={active} playing={playing} />
            {steps.map(({ name, x, y }, index) => (
              <button
                type="button"
                key={name}
                className="playbook__marker"
                style={{ left: `${x / 600 * 100}%`, top: `${y / 450 * 100}%` }}
                aria-pressed={index === active}
                aria-controls="playbook-detail"
                onClick={() => selectStep(index)}
              >
                <span>{index + 1}</span>
                {name}
              </button>
            ))}
          </div>
          <div className="playbook__controls">
            <svg className="playbook__crest" width="32" height="36" viewBox="0 0 36 40" aria-hidden="true">
              <path d="M2 2H34V26L18 38 2 26Z" fill="#352072" stroke="var(--gold)" strokeWidth="2" />
              <path fill="var(--gold)" d="M7 12h7v3h-2v7h3v-3h2v6H7v-3h1v-7H7ZM19 12h4v5h3v-5h4v13h-4v-5h-3v5h-4Z" />
            </svg>
            <span className="playbook__team"><strong>Lakeview Hawks</strong> Demo club</span>
            <button type="button" aria-label="Previous step" disabled={active === 0} onClick={() => selectStep(active - 1)}>
              <ChevronLeft aria-hidden="true" size={20} />
              <span>Previous</span>
            </button>
            <div className="playbook__progress" aria-hidden="true">
              {steps.map(({ name }, index) => (
                <span key={name} data-filled={index < active || (index === active && !playing)}>
                  {playing && index === active && <span style={{ animationDuration: `${stepDuration}ms` }} />}
                </span>
              ))}
            </div>
            <button type="button" aria-label="Next step" disabled={active === last} onClick={() => selectStep(active + 1)}>
              <span>Next</span>
              <ChevronRight aria-hidden="true" size={20} />
            </button>
          </div>
        </div>
        <div ref={detailRef} id="playbook-detail" className="system__step" aria-live={manual ? "polite" : "off"} aria-atomic="true">
          <div key={step.name}>
            <span>0{active + 1} / 0{steps.length} &nbsp; {step.name}</span>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
            <a href={step.href} className="text-link" onMouseEnter={() => setManual(true)}>
              {step.link} <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="system__facility">
          Manage your own courts?{" "}
          <a href="#tour-tab-facility" className="text-link">
            See facility tools <ArrowRight aria-hidden="true" size={16} />
          </a>
        </p>
      </div>
    </section>
  );
}
