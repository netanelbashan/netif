import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useState } from "react";
import { BrandMark } from "@/components/site/BrandMark";
import { SITE } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { LanguageToggle } from "@/components/site/LanguageToggle";
import { Magnetic } from "@/components/site/Magnetic";

const links = [
  { to: "/services", he: "שירותים", en: "Services" },
  { to: "/work", he: "עבודות", en: "Work" },
  { to: "/process", he: "תהליך העבודה", en: "Process" },
  { to: "/contact", he: "צור קשר", en: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Compact once the page moves; tuck away while reading down, return on the way up.
  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 24);
    setHidden(!open && current > 480 && current > previous + 4);
    if (current < previous - 4) setHidden(false);
  });

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-50"
      data-scrolled={scrolled || undefined}
      data-hidden={hidden || undefined}
    >
      <div className="site-header-inner flex items-center justify-between">
        <Link
          to="/"
          className="site-brand flex items-center"
          aria-label={t(SITE.name, SITE.nameEn)}
          onClick={() => setOpen(false)}
        >
          <BrandMark className="site-brand-mark" />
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
          <Magnetic>
            <Link to="/contact" className="button-primary min-h-0 px-5 py-2 text-sm">
              {t("לשיחת ייעוץ", "Free consultation")}
            </Link>
          </Magnetic>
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
      <AnimatePresence initial={false}>
        {open && (
          <m.nav
            id="mobile-navigation"
            aria-label={t("ניווט ראשי", "Main navigation")}
            className="site-mobile-nav flex flex-col gap-1 md:hidden"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? {} : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {links.map((l, index) => (
              <m.div
                key={l.to}
                initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: reduceMotion ? 0 : index * 0.035 }}
              >
                <Link to={l.to} onClick={() => setOpen(false)}>
                  {t(l.he, l.en)}
                </Link>
              </m.div>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="button-primary mt-2">
              {t("לשיחת ייעוץ", "Free consultation")}
            </Link>
          </m.nav>
        )}
      </AnimatePresence>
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
