import { DemoRequestForm } from "@/components/marketing/demo-request-form";

export function CTASection() {
  return (
    <section className="cta" id="demo" aria-labelledby="demo-heading">
      <div className="site-shell cta__grid">
        <div className="cta__copy">
          <p className="kicker">Pricing &amp; setup</p>
          <h2 id="demo-heading">See it running for your club.</h2>
          <p>We’ll walk through the tools you choose and plan your rollout together.</p>
          <p>
            Your quote depends on the teams and programs you run, how you collect payments and how much help
            you need with setup.
          </p>
        </div>
        <div className="cta__card">
          <h3>Request a walkthrough</h3>
          <p>We’ll email you to arrange a time. You’ll get a quote after the walkthrough.</p>
          <DemoRequestForm />
        </div>
      </div>
    </section>
  );
}
