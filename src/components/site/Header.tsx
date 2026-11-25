import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-foreground/10 bg-ink/85 text-ink-foreground backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">נ</span>
          {SITE.name}
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm text-ink-muted transition-colors hover:text-ink-foreground" activeProps={{ className: "text-ink-foreground font-semibold" }}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="rounded-full bg-gradient-primary px-5 py-2 text-sm font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
            לשיחת ייעוץ
          </Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="תפריט">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink-foreground/10 px-5 py-4 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-ink-foreground hover:bg-ink-foreground/10">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ink-muted">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm md:flex-row">
        <p className="font-display text-lg font-bold text-ink-foreground">{SITE.name}</p>
        <p>{SITE.phoneDisplay} · {SITE.email}</p>
        <p>© {new Date().getFullYear()} כל הזכויות שמורות</p>
      </div>
    </footer>
  );
}
