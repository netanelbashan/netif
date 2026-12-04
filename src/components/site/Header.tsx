import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "@/components/site/BrandMark";
import { SITE } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { LanguageToggle } from "@/components/site/LanguageToggle";

const links = [
  { to: "/services", he: "שירותים", en: "Services" },
  { to: "/work", he: "עבודות", en: "Work" },
  { to: "/process", he: "תהליך העבודה", en: "Process" },
  { to: "/contact", he: "צור קשר", en: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <div className="site-header-inner flex items-center justify-between">
        <Link
          to="/"
          className="site-brand flex items-center font-display font-bold"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="site-brand-mark" />
          {t(SITE.name, SITE.nameEn)}
        </Link>
        <nav
          aria-label={t("ניווט ראשי", "Main navigation")}
          className="site-nav hidden items-center md:flex"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="site-nav-link text-sm"
              activeProps={{ className: "text-ink-foreground font-semibold" }}
            >
              {t(l.he, l.en)}
            </Link>
          ))}
          <LanguageToggle />
          <Link to="/contact" className="button-primary min-h-0 px-5 py-2 text-sm">
            {t("לשיחת ייעוץ", "Free consultation")}
          </Link>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <button
            className="site-menu-button md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? t("סגירת תפריט", "Close menu") : t("פתיחת תפריט", "Open menu")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label={t("ניווט ראשי", "Main navigation")}
          className="site-mobile-nav flex flex-col gap-1 md:hidden"
        >
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {t(l.he, l.en)}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="button-primary mt-2">
            {t("לשיחת ייעוץ", "Free consultation")}
          </Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="site-footer-inner flex flex-col items-center justify-between gap-4 text-sm md:flex-row">
        <Link
          to="/"
          className="site-footer-brand font-display text-lg font-bold text-ink-foreground"
        >
          <BrandMark className="site-brand-mark" />
          <span className="site-footer-wordmark">
            <span>{t(SITE.name, SITE.nameEn)}</span>
            <span>{t(SITE.tagline, SITE.taglineEn)}</span>
          </span>
        </Link>
        <p>
          <a dir="ltr" href={`tel:${SITE.phoneDisplay.replaceAll("-", "")}`}>
            {SITE.phoneDisplay}
          </a>
          {" · "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
        <p>
          © {new Date().getFullYear()} {t("כל הזכויות שמורות", "All rights reserved")}
        </p>
      </div>
    </footer>
  );
}
