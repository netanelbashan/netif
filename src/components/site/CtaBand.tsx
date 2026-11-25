import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBand() {
  return (
    <section className="px-5 py-24">
      <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-hero p-10 text-center text-ink-foreground shadow-elegant md:p-16">
        <div className="absolute inset-0 grid-lines opacity-50" />
        <div className="relative">
          <h2 className="text-3xl font-bold md:text-5xl">מוכנים לאתר שעובד בשבילכם?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-muted">שיחת ייעוץ ראשונה ללא עלות וללא התחייבות. נבין יחד מה העסק שלכם צריך.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-1">
            בואו נדבר <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
