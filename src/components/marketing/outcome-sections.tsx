"use client";

import { ArrowRight, CalendarDays, Clock3, Link2, RotateCcw } from "lucide-react";
import { useState } from "react";

const views = [
  { name: "Coach", detail: "Team schedule", icon: Clock3 },
  { name: "Parent", detail: "Family calendar", icon: CalendarDays },
  { name: "Grandparent", detail: "Shared weekend link", icon: Link2 },
];

export function ClubOutcomesSection() {
  const [changed, setChanged] = useState(false);
  const Action = changed ? RotateCcw : ArrowRight;

  return (
    <section className="game" id="teams" aria-labelledby="game-heading">
      <div className="site-shell game__grid">
        <div>
          <p className="kicker">Teams &amp; coaches</p>
          <h2 id="game-heading">Tipoff just moved.</h2>
          <p>
            Change the game time on the team schedule. Parents see the update in their app, and the link
            they sent to grandparents stays current.
          </p>
          <button type="button" className="btn btn--gold" onClick={() => setChanged(!changed)} aria-controls="team-schedules">
            {changed ? "Reset example" : "Move tipoff to 10 AM"}
            <Action aria-hidden="true" size={16} />
          </button>
          <span className="game__status" role="status">
            {changed ? "All three schedules now show 10 AM." : "All three schedules show 9 AM."}
          </span>
        </div>
        <div className="game__board" id="team-schedules" data-reveal>
          <div className="game__heading">
            <strong>Lady Hawks 10U vs. Storm</strong>
            <span className="sample-tag sample-tag--dark">Sample</span>
          </div>
          <p>Saturday · North Fieldhouse · Court 2</p>
          <ol data-updated={changed}>
            {views.map(({ name, detail, icon: Icon }) => (
              <li key={name}>
                <Icon aria-hidden="true" size={20} />
                <div><strong>{name}</strong><span>{detail}</span></div>
                <b key={String(changed)}>{changed ? "10:00 AM" : "9:00 AM"}</b>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
