import Link from "next/link";
import { ArrowUpRight, BadgeCheck, CreditCard, LockKeyhole, ShieldCheck } from "lucide-react";
import type { CSSProperties } from "react";

import { contactEmail } from "@/lib/contact";

const trustItems = [
  {
    icon: LockKeyhole,
    title: "Role-aware access",
    body: "Directors, coaches, trainers, and parents each see only the teams and work that belong to them.",
  },
  {
    icon: CreditCard,
    title: "Payments on Stripe",
    body: "Card and bank details are handled by Stripe’s payment infrastructure, never stored by us.",
  },
  {
    icon: ShieldCheck,
    title: "Waivers with a record",
    body: "Required waivers attach to registration and team access, with signed acceptance kept for staff.",
  },
  {
    icon: BadgeCheck,
    title: "Your club, separated",
    body: "Your logo, colors, configuration, and family data stay completely separate from other clubs.",
  },
];

const faqs = [
  {
    question: "Do we need to own or manage our own courts to use FullCourtHQ?",
    answer:
      "No. You can schedule practices at rented gyms and games at tournament venues. Add court booking if you start managing a facility.",
  },
  {
    question: "Who is FullCourtHQ built for?",
    answer:
      "Youth sports clubs, travel teams, training academies and multi-court facilities.",
  },
  {
    question: "How is FullCourtHQ priced?",
    answer:
      "We quote each club based on its teams, programs, billing and setup needs. We’ll explain what’s included and give you a price after the walkthrough.",
  },
  {
    question: "Do families see ads?",
    answer:
      "No. FullCourtHQ apps never display third-party advertising, and we never sell personal information or use family activity for targeted ads.",
  },
  {
    question: "Can it carry our club’s brand?",
    answer:
      "Yes. Your club’s logo and colors appear across registration pages and the parent and coach portals, and organization-specific domains are supported as part of setup.",
  },
  {
    question: "Does FullCourtHQ replace our payment processor?",
    answer:
      "FullCourtHQ works directly with Stripe. FullCourtHQ manages your dues plans, checkout, and roster-linked payment status, while Stripe processes card and ACH payments securely.",
  },
  {
    question: "How does getting started work?",
    answer:
      "Request a walkthrough and we’ll email you to find a time. We’ll cover your club’s workflows, pricing and a rollout plan for your next season.",
  },
];

export function TrustSection() {
  return (
    <section className="trust" id="trust" aria-labelledby="trust-heading">
      <div className="site-shell">
        <div className="trust__head">
          <h2 id="trust-heading" data-reveal>
            Built to be trusted with families’ information.
          </h2>
          <nav className="trust__links" aria-label="Trust and policy pages" data-reveal>
            <Link href="/security">Security</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/accessibility">Accessibility</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
        <ul className="trust__grid">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.title} data-reveal style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}>
                <Icon aria-hidden="true" size={20} />
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-heading">
      <div className="site-shell faq__layout">
        <div className="faq__intro">
          <p className="kicker" data-reveal>
            FAQ
          </p>
          <h2 id="faq-heading" data-reveal>
            Questions clubs ask us.
          </h2>
          <p data-reveal>
            Something else on your mind?{" "}
            <a className="text-link" href={`mailto:${contactEmail}`}>
              Email the team <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </p>
        </div>
        <div className="faq__list" data-reveal>
          {faqs.map((item) => (
            <details key={item.question} name="faq">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
