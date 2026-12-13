"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLockup } from "@/components/marketing/brand-lockup";

const navItems = [
  { label: "Product", href: "#product-tour" },
  { label: "Billing", href: "#billing" },
  { label: "Teams", href: "#teams" },
  { label: "Families", href: "#families" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const homePath = usePathname() === "/" ? "" : "/";
  const demoHref = `${homePath}#demo`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const dismissOutside = (event: Event) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 961px)");
    const close = () => setOpen(false);

    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("focusin", dismissOutside, true);
    window.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("focusin", dismissOutside, true);
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header ref={headerRef} className="site-header" data-scrolled={scrolled || open}>
      <div className="site-header__pill">
        <div className="site-header__bar">
          <Link className="site-header__brand" href="/" aria-label="FullCourtHQ home" onClick={closeMenu}>
            <BrandLockup />
          </Link>

          <nav className="site-header__nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.href} href={homePath + item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a className="btn btn--gold btn--sm site-header__cta" href={demoHref}>
              Request a walkthrough
              <ArrowRight aria-hidden="true" size={15} />
            </a>
            <button
              ref={menuButtonRef}
              className="site-header__menu-button"
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-controls="mobile-navigation"
              aria-expanded={open}
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            </button>
          </div>
        </div>

        <div className="site-header__mobile" data-open={open} aria-hidden={!open} inert={open ? undefined : true}>
          <nav id="mobile-navigation" className="site-header__mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.href} href={homePath + item.href} onClick={closeMenu} tabIndex={open ? 0 : -1}>
                {item.label}
              </a>
            ))}
            <a className="btn btn--gold" href={demoHref} onClick={closeMenu} tabIndex={open ? 0 : -1}>
              Request a walkthrough
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
