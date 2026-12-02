import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "@/components/site/BrandMark";
import { SITE } from "@/lib/site";

const links = [
  { to: "/services", label: "שירותים" },
  { to: "/work", label: "עבודות" },
  { to: "/process", label: "תהליך העבודה" },
  { to: "/contact", label: "צור קשר" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <div className="site-header-inner flex items-center justify-between">
        <Link
          to="/"
          className="site-brand flex items-center font-display font-bold"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="site-brand-mark" />
          {SITE.name}
        </Link>
        <nav aria-label="ניווט ראשי" className="site-nav hidden items-center md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="site-nav-link text-sm"
              activeProps={{ className: "text-ink-foreground font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="button-primary min-h-0 px-5 py-2 text-sm">
            לשיחת ייעוץ
          </Link>
        </nav>
        <button
          className="site-menu-button md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="ניווט ראשי"
          className="site-mobile-nav flex flex-col gap-1 md:hidden"
        >
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="button-primary mt-2">
            לשיחת ייעוץ
          </Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner flex flex-col items-center justify-between gap-4 text-sm md:flex-row">
        <Link
          to="/"
          className="site-footer-brand font-display text-lg font-bold text-ink-foreground"
        >
          <BrandMark className="site-brand-mark" />
          <span className="site-footer-wordmark">
            <span>{SITE.name}</span>
            <span>{SITE.tagline}</span>
          </span>
        </Link>
        <p>
          <a dir="ltr" href={`tel:${SITE.phoneDisplay.replaceAll("-", "")}`}>
            {SITE.phoneDisplay}
          </a>
          {" · "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
        <p>© {new Date().getFullYear()} כל הזכויות שמורות</p>
      </div>
    </footer>
  );
}
