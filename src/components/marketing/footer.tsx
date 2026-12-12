import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLockup } from "@/components/marketing/brand-lockup";
import { contactEmail } from "@/lib/contact";

const footerGroups = [
  {
    title: "Platform",
    links: [
      ["Dues & billing", "/#billing"],
      ["Teams & coaches", "/#teams"],
      ["For families", "/#families"],
      ["Product tour", "/#product-tour"],
      ["Share the weekend", "/share-the-weekend"],
      ["Email updates", "/updates"],
    ],
  },
  {
    title: "Trust",
    links: [
      ["Security", "/security"],
      ["Privacy", "/privacy"],
      ["Community standards", "/community-standards"],
      ["Support", "/support"],
      ["Accessibility", "/accessibility"],
      ["Terms", "/terms"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer" id="company">
      <div className="site-shell footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label="FullCourtHQ home">
            <BrandLockup />
          </Link>
          <p>Run your club. Paid on time. Happy families.</p>
          <a className="footer-email" href={`mailto:${contactEmail}`}>
            {contactEmail}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p>{group.title}</p>
              {group.links.map(([label, href]) => (
                href.startsWith("/#") ? (
                  <a href={href} key={href}>{label}</a>
                ) : (
                  <Link href={href} key={href}>{label}</Link>
                )
              ))}
            </div>
          ))}
          <div>
            <p>Get started</p>
            <Link href="/#demo">Request a walkthrough</Link>
            <a href={`mailto:${contactEmail}`}>Contact the team</a>
          </div>
        </nav>
      </div>
      <div className="site-shell footer-bottom">
        <p>© 2026 FullCourtHQ. All rights reserved.</p>
        <p>Built for the clubs, coaches, and directors who keep youth sports moving.</p>
      </div>
    </footer>
  );
}
