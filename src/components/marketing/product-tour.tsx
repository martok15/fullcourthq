"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

type ProductArea = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  outcomes: string[];
  link?: {
    href: string;
    label: string;
  };
  screens: Array<{
    src: string;
    alt: string;
    kind: "desktop" | "mobile";
  }>;
};

const productAreas: ProductArea[] = [
  {
    id: "club",
    label: "Club & Teams",
    eyebrow: "Club and team operations",
    title: "Keep coaches, teams, and parents in sync.",
    description:
      "Bring practices, weekend tournament schedules, rosters, RSVPs, messages, and score entry into role-aware portals branded for your club.",
    outcomes: [
      "Give coaches quick access to rosters, attendance, and score entry",
      "Collect family availability for every practice and weekend game",
      "Keep ad-free team communication connected to each household",
    ],
    screens: [
      {
        src: "/product/rdc-coach-results.png",
        alt: "White-labeled coach portal showing an upcoming game, roster access, score entry, and availability responses",
        kind: "mobile",
      },
      {
        src: "/product/rdc-parent-messages.png",
        alt: "White-labeled parent portal showing a team message thread and unread filtering",
        kind: "mobile",
      },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    eyebrow: "Dues and Stripe billing",
    title: "Make payment status unmistakable.",
    description:
      "Bring team dues, memberships, clinic fees, and household billing history into one clear Stripe flow for families and club staff.",
    outcomes: [
      "Surface payment setup at the top when a household needs to act",
      "Show balances and monthly recurring totals in plain language",
      "Keep dues, rosters, and registrations in the same record",
    ],
    screens: [
      {
        src: "/product/rdc-parent-billing.png",
        alt: "White-labeled parent billing portal showing payment status, recurring total, and household billing summary",
        kind: "mobile",
      },
    ],
  },
  {
    id: "families",
    label: "Families",
    eyebrow: "Family experience",
    title: "Give every household a calm home base.",
    description:
      "Families see what needs attention, check every kid’s schedule in one feed, sync to their phone calendar, and share the weekend with grandparents.",
    outcomes: [
      "Put the next important action and upcoming game right at the top",
      "Combine multiple players, teams, and clinics into one synced calendar",
      "Zero third-party ads or pop-ups competing for parents’ attention",
    ],
    link: {
      href: "#families",
      label: "See Share the weekend for families",
    },
    screens: [
      {
        src: "/product/rdc-parent-dashboard.png",
        alt: "White-labeled parent portal home showing payment setup and the household's next game",
        kind: "mobile",
      },
      {
        src: "/product/rdc-parent-calendar.png",
        alt: "White-labeled family schedule showing team events, training, filters, and calendar sync",
        kind: "mobile",
      },
    ],
  },
  {
    id: "programs",
    label: "Programs",
    eyebrow: "Clinics and training",
    title: "Make clinic registration effortless.",
    description:
      "Publish tryouts, camps, and skills clinics with eligibility rules, capacity limits, member pricing, and attached waivers.",
    outcomes: [
      "Show player fit, open spots, and member pricing up front",
      "Reuse saved household details so parents check out in seconds",
      "Drop registered sessions straight onto the family’s schedule",
    ],
    screens: [
      {
        src: "/product/rdc-training-detail.png",
        alt: "White-labeled mobile training page showing a clinic, player eligibility, session availability, and member pricing",
        kind: "mobile",
      },
    ],
  },
  {
    id: "facility",
    label: "Facility & Courts",
    eyebrow: "Optional facility operations",
    title: "Ready when you manage courts too.",
    description:
      "If your club operates its own gym—or grows into one later—FullCourtHQ adds court calendars, online rental checkout, and utilization tracking on the same schedule.",
    outcomes: [
      "Publish open court hours with online Stripe rental checkout",
      "Manage rates, blocked time, and staff schedules from one view",
      "Track weekly court utilization alongside club practices and clinics",
    ],
    screens: [
      {
        src: "/product/fullcourthq-admin-dashboard.png",
        alt: "FullCourtHQ admin dashboard showing court status, upcoming bookings, and facility utilization",
        kind: "desktop",
      },
      {
        src: "/product/fullcourthq-calendar-desktop.png",
        alt: "FullCourtHQ public facility calendar showing courts and open time slots",
        kind: "desktop",
      },
    ],
  },
];

export function ProductTour() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeArea = productAreas[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function selectTab(index: number, moveFocus = false) {
    setAutoAdvance(false);
    setActiveIndex(index);
    if (moveFocus) {
      tabRefs.current[index]?.focus();
    }
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % productAreas.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + productAreas.length) % productAreas.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = productAreas.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    selectTab(nextIndex, true);
  }

  return (
    <section className="tour" id="product-tour" aria-labelledby="tour-heading" ref={sectionRef}>
      <div className="site-shell">
        <header className="section-head">
          <p className="kicker" data-reveal>
            The product
          </p>
          <h2 id="tour-heading" data-reveal>
            Everything your club runs on, in one place.
          </h2>
          <p data-reveal>
            Teams, dues, clinics, families—and optional court scheduling—all share the same records. Every screen below
            is the real product, shown with a white-labeled demo club.
          </p>
        </header>

        <div
          className="tour__frame"
          data-reveal
          data-autoplay={autoAdvance && inView && !held ? "running" : autoAdvance ? "paused" : "off"}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
          }}
        >
          <div className="tour__tabs-wrap">
            <div className="tour__tabs" role="tablist" aria-label="FullCourtHQ product areas">
              {productAreas.map((area, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    className="tour__tab"
                    id={`tour-tab-${area.id}`}
                    key={area.id}
                    onClick={() => selectTab(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    role="tab"
                    type="button"
                    aria-controls={`tour-panel-${area.id}`}
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                  >
                    {area.label}
                    {isActive && autoAdvance ? (
                      <span
                        className="tour__progress"
                        aria-hidden="true"
                        onAnimationEnd={() => setActiveIndex((index + 1) % productAreas.length)}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="tour__panel"
            id={`tour-panel-${activeArea.id}`}
            key={activeArea.id}
            role="tabpanel"
            aria-labelledby={`tour-tab-${activeArea.id}`}
            tabIndex={0}
          >
            <div className="tour__copy">
              <p className="tour__eyebrow">{activeArea.eyebrow}</p>
              <h3>{activeArea.title}</h3>
              <p>{activeArea.description}</p>

              <ul aria-label={`${activeArea.label} capabilities`}>
                {activeArea.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>

              {activeArea.link ? (
                <Link className="text-link" href={activeArea.link.href}>
                  {activeArea.link.label}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              ) : null}

              <p className="tour__caption">Real product capture · shown with a club-branded demo workspace</p>
            </div>

            <div
              className={`tour__gallery tour__gallery--${activeArea.screens[0].kind}-${activeArea.screens.length}`}
              aria-label={`${activeArea.label} product screens`}
            >
              {activeArea.screens.map((screen) => (
                <figure className={`tour__screen tour__screen--${screen.kind}`} key={screen.src}>
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={screen.kind === "desktop" ? 1280 : 780}
                    height={screen.kind === "desktop" ? 720 : 1688}
                    sizes={
                      screen.kind === "desktop"
                        ? "(max-width: 720px) 92vw, 620px"
                        : "(max-width: 720px) 44vw, 260px"
                    }
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
