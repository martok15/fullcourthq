import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { ClubPreview } from "@/components/marketing/club-preview";
import { HeroStage } from "@/components/marketing/hero-stage";

function Arena() {
  return (
    <div className="arena" aria-hidden="true">
      <div className="arena__stands" />
      <div className="arena__lights" />
      <div className="arena__floor">
        <svg viewBox="0 0 1440 740" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="4">
          <defs>
            <g id="arena-key">
              <path d="M106 265H356V475H106" fill="#311854" fillOpacity=".8" />
              <path pathLength="1" d="M106 84H211A296 296 0 0 1 211 656H106" />
              <path d="M356 291a79 79 0 0 0 0 158" strokeDasharray="12 12" />
              <path pathLength="1" d="M356 291a79 79 0 0 1 0 158" />
              <path d="M161 318h14a52 52 0 1 1 0 104h-14M196 250v15m40-15v15m40-15v15m40-15v15m-120 210v15m40-15v15m40-15v15m40-15v15" />
            </g>
          </defs>
          <rect pathLength="1" x="106" y="44" width="1228" height="652" />
          <use href="#arena-key" />
          <use href="#arena-key" transform="translate(1440) scale(-1 1)" />
          <path pathLength="1" d="M720 44V696" />
          <circle pathLength="1" cx="720" cy="370" r="79" />
          <circle pathLength="1" cx="720" cy="370" r="27" />
        </svg>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <HeroStage>
      <Arena />
      <div className="site-shell hero__inner">
        <div className="hero__copy">
          <p className="kicker">Youth sports club software</p>
          <h1 id="hero-title">
            Run your club.
            <span>Paid on time.</span>
          </h1>
          <p className="hero__lede">
            Collect dues, manage rosters and share schedules in your club’s own ad-free app.
          </p>
          <div className="hero__actions">
            <a href="#demo" className="btn btn--gold btn--lg">
              Request a walkthrough <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a href="#product-tour" className="btn btn--glass btn--lg">
              See the product <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
          <ul className="hero__proof" aria-label="Payment options">
            <li><Check aria-hidden="true" size={15} /> Card &amp; ACH via Stripe</li>
            <li><Check aria-hidden="true" size={15} /> Recurring dues</li>
          </ul>
        </div>
        <ClubPreview />
      </div>
    </HeroStage>
  );
}
