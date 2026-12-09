import Link from "next/link";
import { ArrowRight, Ban, CalendarDays, House, Link2 } from "lucide-react";
import type { CSSProperties } from "react";

import { CopyLinkButton } from "@/components/marketing/copy-link-button";
import { ShareWeekendVideo } from "@/components/marketing/share-weekend-video";
import { siteUrl } from "@/lib/site";

const familyPoints = [
  {
    icon: Ban,
    title: "No ads. Ever.",
    body: "FullCourtHQ apps don’t show third-party ads, and we never sell family data.",
  },
  {
    icon: Link2,
    title: "Share the weekend",
    body: "Send grandparents one link with every game, court, and gym address. No app or login required.",
  },
  {
    icon: CalendarDays,
    title: "One household schedule",
    body: "Practices, weekend games, and clinics in one calendar that syncs straight to their phone.",
  },
  {
    icon: House,
    title: "What needs you, up top",
    body: "Next game details, team messages, and payment setup sit right on the home screen.",
  },
];

export function FamiliesSection() {
  return (
    <section className="families" id="families" aria-labelledby="families-heading">
      <div className="site-shell">
        <header className="families__header">
          <p className="kicker" data-reveal>
            For families
          </p>
          <h2 id="families-heading" data-reveal>
            The team app parents actually like.
          </h2>
          <p data-reveal>
            No ads, no clutter, and no third-party upsells. Just the schedule, what needs doing next, and an easy way to
            bring the whole family to game day.
          </p>
        </header>

        <div className="families__grid">
          <ul className="families__points">
            {familyPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <li key={point.title} data-reveal style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}>
                  <span className="icon-chip--dark">
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <div>
                    <strong>{point.title}</strong>
                    <p>{point.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <figure className="families__video" id="share-the-weekend" data-reveal>
            <ShareWeekendVideo sizes="(max-width: 1120px) 92vw, 720px" teaser />
            <figcaption>
              <span className="families__new-pill">New</span>
              Share the weekend · 49-second tour
            </figcaption>
          </figure>
        </div>

        <div className="families__share" data-reveal>
          <p>
            <strong>Running a club?</strong> Send your families the Share the weekend page in your next team message.
          </p>
          <div className="families__share-actions">
            <CopyLinkButton url={`${siteUrl}/share-the-weekend`} label="Link to the Share the weekend page for families" />
            <Link className="text-link" href="/share-the-weekend">
              Open the family page <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
