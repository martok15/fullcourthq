import Image from "next/image";
import Link from "next/link";
import { CreditCard, FileCheck2, Smartphone, Users } from "lucide-react";
import type { CSSProperties } from "react";

const systemPillars = [
  {
    icon: CreditCard,
    title: "Stripe Dues & Plans",
    body: "Recurring team fees, memberships, and clinic registration tied directly to every roster.",
    replaces: "Replaces spreadsheets & Venmo",
  },
  {
    icon: Users,
    title: "Rosters & RSVPs",
    body: "Practice schedules, tournament venues, attendance checks, score entry, and team chat.",
    replaces: "Replaces group texts & extra chat apps",
  },
  {
    icon: FileCheck2,
    title: "Clinics & Waivers",
    body: "Open training registration with saved household info, member pricing, and signed waivers.",
    replaces: "Replaces paper forms & PDFs",
  },
  {
    icon: Smartphone,
    title: "Ad-Free Family App",
    body: "Carries your club’s logo and colors, with Share the weekend links for grandparents.",
    replaces: "Replaces ad-heavy team apps",
  },
];

export function CapabilityMarquee() {
  return (
    <section className="system" aria-labelledby="system-heading">
      <div className="site-shell">
        <header className="system__head">
          <p className="kicker" data-reveal>
            One connected system
          </p>
          <h2 id="system-heading" data-reveal>
            Replace five scattered apps with one club home.
          </h2>
          <p data-reveal>
            Whether you rent school gyms, share local facilities, or travel every weekend, your schedules, rosters,
            dues, and families stay connected in one place.
          </p>
        </header>

        <ul className="system__grid">
          {systemPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <li
                className="system__card"
                key={pillar.title}
                data-reveal
                style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              >
                <span className="system__icon">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <strong>{pillar.title}</strong>
                <p>{pillar.body}</p>
                <span className="system__replaces">{pillar.replaces}</span>
              </li>
            );
          })}
        </ul>

        <div className="system__hub" data-reveal>
          <svg
            className="system__lines"
            viewBox="0 0 760 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M95 0 V18 Q95 28 110 28 H380 V44" stroke="rgba(124,58,237,0.55)" strokeWidth="1.5" />
            <path d="M285 0 V18 Q285 28 300 28 H380" stroke="rgba(124,58,237,0.55)" strokeWidth="1.5" />
            <path d="M475 0 V18 Q475 28 460 28 H380" stroke="rgba(124,58,237,0.55)" strokeWidth="1.5" />
            <path d="M665 0 V18 Q665 28 650 28 H380" stroke="rgba(124,58,237,0.55)" strokeWidth="1.5" />
          </svg>
          <div className="system__badge">
            <Image src="/brand/fullcourthq-rounded-icon.png" alt="" width={48} height={48} sizes="24px" />
            <span>One schedule · One household record · Your club’s brand</span>
          </div>
          <p className="system__facility-note">
            Manage your own gym or courts too? Built-in court booking and facility scheduling are ready when you are.
            <Link href="#product-tour">See facility tools →</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
