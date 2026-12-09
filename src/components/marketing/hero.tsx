import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CircleCheck,
  CreditCard,
  FileCheck2,
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { CSSProperties } from "react";

const proofPoints = ["Card & ACH through Stripe", "Zero ads for families", "Carries your club’s brand"];

const liveFeedItems = [
  {
    icon: CircleCheck,
    tone: "emerald",
    title: "Payment received",
    detail: "Rivera household · 12U Girls",
    meta: "$135",
  },
  {
    icon: CalendarDays,
    tone: "gold",
    title: "Weekend RSVPs in",
    detail: "12U Girls · Sat 9:00 AM",
    meta: "11/12 Yes",
  },
  {
    icon: ShieldCheck,
    tone: "violet",
    title: "Waiver signed",
    detail: "Okafor household · Spring",
    meta: "Recorded",
  },
];

const sidebarItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Teams", icon: Users },
  { label: "Billing", icon: CreditCard },
  { label: "Schedule", icon: CalendarDays },
  { label: "Messages", icon: MessageSquare },
  { label: "Waivers", icon: FileCheck2 },
];

// Sample illustration metrics for the hero preview (not customer data).
const sampleKpis = [
  { label: "Dues Collected", value: "96%", accent: "#2e8b73" },
  { label: "Active Teams", value: "14", accent: "#6a2cc1" },
  { label: "Weekend Games", value: "22", accent: "#f5c63d" },
  { label: "Signed Waivers", value: "168/168", accent: "#2e8b73" },
];

const sampleTeams = [
  { team: "12U Girls Select", status: "12/12 Paid", total: "$1,620", badge: "Paid" },
  { team: "14U Boys Elite", status: "11/12 Paid", total: "Auto-pay", badge: "Paid" },
  { team: "16U Varsity Gold", status: "10/10 Paid", total: "$1,850", badge: "Paid" },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true" />
      <svg
        className="hero__court-svg"
        viewBox="0 0 1440 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="48" y="36" width="1344" height="688" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        <line x1="720" y1="36" x2="720" y2="724" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        <circle cx="720" cy="380" r="108" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        <circle cx="720" cy="380" r="36" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />
        <rect x="48" y="256" width="236" height="248" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        <path d="M284 282 A98 98 0 0 1 284 478" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        <path
          d="M284 282 A98 98 0 0 0 284 478"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1.2"
          strokeDasharray="8 8"
        />
        <path d="M48 110 H168 A284 284 0 0 1 168 650 H48" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        <rect x="1156" y="256" width="236" height="248" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        <path d="M1156 282 A98 98 0 0 0 1156 478" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        <path
          d="M1156 282 A98 98 0 0 1 1156 478"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1.2"
          strokeDasharray="8 8"
        />
        <path d="M1392 110 H1272 A284 284 0 0 0 1272 650 H1392" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
      </svg>

      <div className="site-shell hero__inner">
        <div className="hero__copy">
          <Link className="hero__announce" href="#families">
            <span className="hero__announce-dot" aria-hidden="true" />
            <span className="hero__announce-tag">New</span>
            <span>Share the weekend with grandparents — no app required</span>
            <ArrowRight aria-hidden="true" size={14} />
          </Link>

          <h1 id="hero-title">
            Run your club.
            <span>Paid on time.</span>
          </h1>

          <p className="hero__lede">
            Dues, rosters, practices, team messaging, and clinics in one command center — with an ad-free app carrying
            your club’s brand.
          </p>

          <div className="hero__actions">
            <Link href="#demo" className="btn btn--gold btn--lg">
              Book a walkthrough
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link href="#product-tour" className="btn btn--glass btn--lg">
              See the product
            </Link>
          </div>

          <ul className="hero__proof" aria-label="Highlights">
            {proofPoints.map((point) => (
              <li key={point}>
                <Check aria-hidden="true" size={15} strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-command">
          <div className="hero-pulse" aria-hidden="true">
            <div className="hero-pulse__head">
              <span className="hero-pulse__live">
                <i />
                Live club pulse
              </span>
              <span className="sample-tag sample-tag--dark">Sample</span>
            </div>

            <ul className="hero-pulse__list">
              {liveFeedItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className={`hero-pulse__item hero-pulse__item--${item.tone}`}>
                    <span className="hero-pulse__icon">
                      <Icon size={15} />
                    </span>
                    <div className="hero-pulse__text">
                      <strong>{item.title}</strong>
                      <span>{item.detail}</span>
                    </div>
                    <b>{item.meta}</b>
                  </li>
                );
              })}
            </ul>

            <div className="hero-pulse__foot">
              <strong>Your club’s logo &amp; colors</strong>
              <span>Ad-free portals for coaches &amp; parents</span>
            </div>
          </div>

          <div className="hero-browser" aria-hidden="true">
            <div className="hero-browser__bar">
              <span className="hero-browser__dot hero-browser__dot--r" />
              <span className="hero-browser__dot hero-browser__dot--y" />
              <span className="hero-browser__dot hero-browser__dot--g" />
              <p className="hero-browser__url">app.fullcourthq.com</p>
            </div>

            <div className="club-dash">
              <div className="club-dash__sidebar">
                <div className="club-dash__brand">
                  <Image src="/brand/fullcourthq-rounded-icon.png" alt="" width={40} height={40} sizes="20px" />
                  <span>
                    FullCourt<b>HQ</b>
                  </span>
                </div>
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`club-dash__nav-item${item.active ? " club-dash__nav-item--active" : ""}`}
                    >
                      <Icon size={13} />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="club-dash__main">
                <div className="club-dash__header">
                  <strong>Club Operations</strong>
                  <div className="club-dash__header-right">
                    <span className="sample-tag">Sample club</span>
                    <span className="club-dash__cta">+ Collect Dues</span>
                  </div>
                </div>

                <div className="club-dash__kpis">
                  {sampleKpis.map((kpi) => (
                    <div className="club-dash__kpi" key={kpi.label} style={{ "--accent": kpi.accent } as CSSProperties}>
                      <span>{kpi.label}</span>
                      <strong>{kpi.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="club-dash__table">
                  <div className="club-dash__table-head">
                    <strong>Spring Season · Team Dues &amp; Rosters</strong>
                    <span>Stripe Card &amp; ACH</span>
                  </div>
                  <ul className="club-dash__rows">
                    {sampleTeams.map((row) => (
                      <li key={row.team}>
                        <strong>{row.team}</strong>
                        <span>{row.status}</span>
                        <b>{row.total}</b>
                        <span className="pill-paid">{row.badge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-phone-card" aria-hidden="true">
            <div className="hero-phone">
              <div className="hero-phone__notch" />
              <p className="hero-phone__eyebrow">Club Parent App</p>
              <p className="hero-phone__title">Parent &amp; Coach</p>
              <div className="hero-phone__game">
                <strong>Next Game · Sat 9:00 AM</strong>
                <span>North Fieldhouse · Court 2</span>
                <span className="hero-phone__status">
                  <Check size={12} strokeWidth={3} />
                  Dues paid · Auto-pay active
                </span>
                <span className="hero-phone__btn">Share the weekend</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
