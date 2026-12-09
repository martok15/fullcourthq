import {
  BellRing,
  CalendarCheck2,
  CreditCard,
  MessageSquare,
  Repeat2,
  ShieldCheck,
  TableProperties,
  Users,
} from "lucide-react";

const billingPoints = [
  {
    icon: Repeat2,
    title: "Recurring dues & plans",
    body: "Set season schedules once; families see their monthly total clearly.",
  },
  {
    icon: CreditCard,
    title: "Card & ACH via Stripe",
    body: "Payments run through Stripe so card details never sit in a spreadsheet.",
  },
  {
    icon: TableProperties,
    title: "Next to the roster",
    body: "Directors see who’s paid right alongside teams and registrations.",
  },
  {
    icon: BellRing,
    title: "Action up top",
    body: "When a family needs to set up payment, it’s the first card in their app.",
  },
];

const teamPoints = [
  {
    icon: Users,
    title: "Coach-ready portals",
    body: "Quick access to rosters, game results, and score entry on game day.",
  },
  {
    icon: CalendarCheck2,
    title: "Instant RSVPs",
    body: "Track Yes, Maybe, and Out responses for every practice and tournament.",
  },
  {
    icon: MessageSquare,
    title: "Ad-free team chat",
    body: "Keep announcements and unread messages inside your club’s own app.",
  },
  {
    icon: ShieldCheck,
    title: "Signed waivers attached",
    body: "Collect required waivers during registration with a clean staff record.",
  },
];

// Sample rows for the billing preview (not customer data).
const duesRows = [
  { household: "Rivera household", plan: "12U Girls · Monthly", amount: "$135", paid: true },
  { household: "Okafor household", plan: "14U Boys · Monthly", amount: "$150", paid: true },
  { household: "Chen household", plan: "Skills clinic", amount: "$90", paid: true },
  { household: "Patel household", plan: "Family membership", amount: "$270", paid: false },
];

export function ClubOutcomesSection() {
  return (
    <section className="outcomes" id="billing" aria-labelledby="outcomes-heading">
      <div className="site-shell">
        <header className="outcomes__head">
          <p className="kicker" data-reveal>
            Built for club operations
          </p>
          <h2 id="outcomes-heading" data-reveal>
            Less chasing. Cleaner weekends.
          </h2>
          <p data-reveal>
            Give directors real visibility over dues and waivers, and give coaches and parents one calm place for every
            practice, gym address, and roster update.
          </p>
        </header>

        <div className="outcomes__grid">
          <article className="outcome-card outcome-card--billing" data-reveal>
            <div className="outcome-card__copy">
              <p className="kicker">Dues &amp; billing</p>
              <h3>Stop chasing dues.</h3>
              <p>
                Team fees, memberships, and clinic registrations live right beside your rosters. Families pay by saved
                card or bank account, and staff stop reconciling spreadsheets.
              </p>
              <ul className="outcome-card__points">
                {billingPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <li key={point.title}>
                      <Icon aria-hidden="true" size={17} />
                      <div>
                        <strong>{point.title}</strong>
                        <span>{point.body}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="dues-panel" aria-hidden="true">
              <div className="dues-panel__head">
                <div>
                  <p>March season dues</p>
                  <strong>Lakeshore Hoops</strong>
                </div>
                <span className="sample-tag sample-tag--dark">Sample data</span>
              </div>
              <div className="dues-panel__bar">
                <i />
              </div>
              <ul>
                {duesRows.map((row) => (
                  <li key={row.household}>
                    <span className="dues-panel__avatar">{row.household[0]}</span>
                    <div>
                      <strong>{row.household}</strong>
                      <small>{row.plan}</small>
                    </div>
                    <b>{row.amount}</b>
                    <span className={`status-badge ${row.paid ? "status-badge--paid" : "status-badge--pending"}`}>
                      {row.paid ? "Paid" : "Setup needed"}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="dues-panel__foot">
                <span>Synced with rosters &amp; household billing</span>
                <span className="dues-panel__stripe">
                  <CreditCard size={13} />
                  Stripe Card &amp; ACH
                </span>
              </div>
            </div>
          </article>

          <article className="outcome-card outcome-card--teams" id="teams" data-reveal>
            <div className="outcome-card__copy">
              <p className="kicker">Teams &amp; coaches</p>
              <h3>Keep coaches and parents in sync.</h3>
              <p>
                Practices at rented school gyms and weekend tournaments across town stay crystal clear. Coaches see
                attendance and enter scores; families sync everything straight to their phone calendar.
              </p>
              <ul className="outcome-card__points">
                {teamPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <li key={point.title}>
                      <Icon aria-hidden="true" size={17} />
                      <div>
                        <strong>{point.title}</strong>
                        <span>{point.body}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="sync-panel" aria-hidden="true">
              <div className="sync-card">
                <span className="sync-card__tag">Weekend game · RSVP</span>
                <strong>12U Girls vs. North Stars</strong>
                <p className="sync-card__meta">
                  Sat, 9:00 AM – 10:30 AM
                  <br />
                  North Fieldhouse · Court 2
                </p>
                <div className="sync-rsvps">
                  <span className="rsvp-yes">11 Yes</span>
                  <span className="rsvp-maybe">1 Maybe</span>
                  <span className="rsvp-out">0 Out</span>
                </div>
              </div>

              <div className="sync-card">
                <span className="sync-card__tag">Team chat · Ad-free</span>
                <ul className="sync-chat">
                  <li>
                    <b>
                      Coach Miller <span>8:12 AM</span>
                    </b>
                    <p>Wear purple jerseys for Saturday’s 9:00 AM tip on Court 2. Warmups start at 8:30.</p>
                  </li>
                  <li>
                    <b>
                      Rivera household <span>8:15 AM</span>
                    </b>
                    <p>Got it — shared the weekend link with grandparents too!</p>
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
