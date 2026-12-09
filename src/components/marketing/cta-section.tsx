import { Check } from "lucide-react";
import { DemoRequestForm } from "@/components/marketing/demo-request-form";

const expectations = [
  "Built around your teams, dues, and season—not a canned slide deck",
  "Clear pricing for your club, without per-seat surprises",
  "A smooth rollout plan before your next registration opens",
];

export function CTASection() {
  return (
    <section className="cta" id="demo" aria-labelledby="demo-heading">
      <div className="site-shell cta__grid">
        <div className="cta__copy">
          <p className="kicker" data-reveal>
            Book a walkthrough
          </p>
          <h2 id="demo-heading" data-reveal>
            See it running for your club.
          </h2>
          <p data-reveal>
            Tell us how your teams and billing run today. We’ll show you how FullCourtHQ collects dues on time, keeps
            coaches and parents in sync, and gives families an ad-free app carrying your brand.
          </p>
          <ul data-reveal>
            {expectations.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" size={16} strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="cta__card" data-reveal>
          <h3>Request a walkthrough</h3>
          <DemoRequestForm />
        </div>
      </div>
    </section>
  );
}
