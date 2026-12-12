"use client";

import { ArrowRight, Expand } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ProductScreenshot, ScreenshotDialog, type ProductScreen } from "@/components/marketing/product-screenshot";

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
  screens: (ProductScreen & { anchor?: string })[];
};

const productAreas: ProductArea[] = [
  {
    id: "club",
    label: "Club & Teams",
    eyebrow: "Club and team operations",
    title: "Know who’s coming on Saturday.",
    description: "Still waiting on four families? Send a reminder just to them, straight from the coach’s home screen.",
    outcomes: [
      "Check attendance at practice",
      "Share court numbers and warmup times",
      "Enter scores from the sideline",
    ],
    screens: [
      {
        label: "RSVPs",
        src: "/product/lakeview/coach-rsvps.jpg",
        alt: "The coach can remind the four families who haven’t responded for Saturday’s game against Storm.",
        kind: "mobile",
      },
      {
        label: "Check-in",
        anchor: "tour-check-in",
        src: "/product/lakeview/coach-check-in.jpg",
        alt: "The coach checks players in by jersey number. Five of twelve players have arrived for practice.",
        kind: "mobile",
      },
      {
        label: "Final score",
        anchor: "tour-score",
        src: "/product/lakeview/coach-score.jpg",
        alt: "Lady Hawks beat Storm 42–37. The coach can open the box score or share the result.",
        kind: "mobile",
      },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    eyebrow: "Dues and Stripe billing",
    title: "See who’s paid at a glance.",
    description:
      "Set up recurring dues for the season. Families pay by card or bank account, and staff can check payments right on the roster.",
    outcomes: [
      "Prompt families to set up payment",
      "Show monthly totals and outstanding balances",
      "Keep a payment history for each household",
    ],
    screens: [
      {
        label: "Director",
        src: "/product/lakeview/director-billing.jpg",
        alt: "The director sees December dues collected, two unpaid balances of $135 and an option to send reminders.",
        kind: "desktop",
        height: 992,
      },
      {
        label: "Parent",
        anchor: "tour-parent-billing",
        src: "/product/lakeview/parent-billing.jpg",
        alt: "The Carter family’s two $135 monthly plans are current. The next bank payment is $270 on January 1.",
        kind: "mobile",
      },
    ],
  },
  {
    id: "families",
    label: "Families",
    eyebrow: "Family experience",
    title: "One schedule for the whole family.",
    description:
      "Give parents one calendar for every player and a clear next step when a payment or RSVP is due.",
    outcomes: [
      "Check the next game from the home screen",
      "Sync practices and clinics to a phone calendar",
      "Read team messages without ads",
    ],
    link: {
      href: "#families",
      label: "See how families share game day",
    },
    screens: [
      {
        label: "Schedule",
        src: "/product/lakeview/parent-schedule.jpg",
        alt: "Ava and Eli’s games in one family schedule, with player filters, calendar sync and a link to share the weekend.",
        kind: "mobile",
      },
      {
        label: "RSVP",
        anchor: "tour-rsvp",
        src: "/product/lakeview/parent-rsvp.jpg",
        alt: "A parent can answer whether Ava can make Saturday’s 10 AM game against Storm at North Fieldhouse.",
        kind: "mobile",
      },
    ],
  },
  {
    id: "programs",
    label: "Programs",
    eyebrow: "Clinics and training",
    title: "Open registration in one place.",
    description:
      "Publish tryouts, camps, and skills clinics with eligibility rules, capacity limits, member pricing, and attached waivers.",
    outcomes: [
      "Show who’s eligible and how many spots remain",
      "Reuse saved household details at checkout",
      "Add confirmed sessions to the family schedule",
    ],
    screens: [
      {
        label: "Training for Ava",
        src: "/product/lakeview/parent-training.jpg",
        alt: "Ava’s training options include a finishing clinic with three spots left at the $25 member price and an included ball handling session.",
        kind: "mobile",
      },
    ],
  },
  {
    id: "facility",
    label: "Facility & Courts",
    eyebrow: "Optional facility operations",
    title: "Fill open courts between practices.",
    description:
      "Manage court rentals alongside team practices and clinics. See which courts are open and let visitors book online.",
    outcomes: [
      "Accept rental payments through Stripe",
      "Set rates and block time for teams",
      "Track weekly court utilization",
    ],
    screens: [
      {
        label: "Dashboard",
        src: "/product/fullcourthq-admin-dashboard.png",
        alt: "FullCourtHQ admin dashboard showing court status, upcoming bookings, and facility utilization",
        kind: "desktop",
        height: 720,
      },
      {
        label: "Court calendar",
        anchor: "tour-court-calendar",
        src: "/product/fullcourthq-calendar-desktop.png",
        alt: "FullCourtHQ public facility calendar showing courts and open time slots",
        kind: "desktop",
        height: 720,
      },
    ],
  },
];

// Native fragment links keep the tour usable on first load, repeat visits and back/forward.
function tabId(area: ProductArea) {
  return area.id === "billing" ? "billing" : `tour-tab-${area.id}`;
}

export function ProductTour() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeArea = productAreas[activeIndex];

  useEffect(() => {
    function followLink() {
      const hash = window.location.hash.slice(1);
      const index = hash === "product-tour" ? 0 : productAreas.findIndex(
        (area) => tabId(area) === hash || area.screens.some((screen) => screen.anchor === hash),
      );
      if (index === -1) return;
      setActiveIndex(index);
      const screen = productAreas[index].screens.findIndex((item) => item.anchor === hash);
      setScreenIndex(Math.max(0, screen));
    }

    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  function selectTab(index: number, moveFocus = false, screen = 0) {
    setActiveIndex(index);
    setScreenIndex(screen);
    const area = productAreas[index];
    const anchor = area.screens[screen].anchor ?? tabId(area);
    window.history.replaceState(window.history.state, "", `#${anchor}`);
    if (moveFocus) tabRefs.current[index]?.focus();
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
    <section className="tour" id="product-tour" aria-labelledby="tour-heading">
      <div className="site-shell">
        <header className="tour__head">
          <h2 id="tour-heading">Explore the product.</h2>
          <p>Real app screens with sample data</p>
        </header>
        <div className="tour__tabs" role="tablist" aria-label="FullCourtHQ product areas">
          {productAreas.map((area, index) => (
            <button
              className="tour__tab"
              id={tabId(area)}
              key={area.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              onClick={() => selectTab(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              type="button"
              role="tab"
              aria-controls="tour-panel"
              aria-selected={index === activeIndex}
              tabIndex={index === activeIndex ? 0 : -1}
            >
              {area.screens.map(({ anchor }) => anchor && (
                <span className="tour__anchor" key={anchor} id={anchor} aria-hidden="true" />
              ))}
              {area.label}
            </button>
          ))}
        </div>
        <div className="tour__panel" id="tour-panel" role="tabpanel" aria-labelledby={tabId(activeArea)} tabIndex={0}>
          <div className="tour__copy" key={activeArea.id}>
            <p className="kicker">{activeArea.eyebrow}</p>
            <h3>{activeArea.title}</h3>
            <p>{activeArea.description}</p>
            <ul>
              {activeArea.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
            <a className="text-link" href={activeArea.link?.href ?? "#demo"}>
              {activeArea.link?.label ?? "Request a walkthrough"} <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <ScreenGallery
            screens={activeArea.screens}
            index={screenIndex}
            onSelect={(index) => selectTab(activeIndex, false, index)}
          />
        </div>
      </div>
    </section>
  );
}

type ScreenGalleryProps = {
  screens: ProductArea["screens"];
  index: number;
  onSelect: (index: number) => void;
};

function ScreenGallery({ screens, index, onSelect }: ScreenGalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const screen = screens[index];

  return (
    <div className="tour__gallery">
      <div className="tour__controls">
        {screens.length > 1 ? (
          <div role="group" aria-label="Product screenshots">
            {screens.map((item, i) => (
              <button key={item.src} type="button" aria-pressed={index === i} onClick={() => onSelect(i)}>
                {item.label}
              </button>
            ))}
          </div>
        ) : <span>{screen.label}</span>}
        <button
          className="tour__zoom"
          type="button"
          aria-haspopup="dialog"
          aria-label={`Enlarge ${screen.label} screenshot`}
          onClick={() => dialog.current?.showModal()}
        >
          <Expand size={17} aria-hidden="true" /> <span>Enlarge</span>
        </button>
      </div>
      <button
        type="button"
        className="tour__image"
        key={screen.src}
        aria-haspopup="dialog"
        aria-label={`Open larger image. ${screen.alt}`}
        onClick={() => dialog.current?.showModal()}
      >
        <ProductScreenshot screen={screen} />
      </button>
      <ScreenshotDialog ref={dialog} screen={screen} />
    </div>
  );
}
