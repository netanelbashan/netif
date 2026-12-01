import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBand() {
  return (
    <section className="cta-section">
      <Reveal className="cta-panel">
        <div>
          <h2>מוכנים לאתר שעובד בשבילכם?</h2>
          <p>שיחת ייעוץ ראשונה ללא עלות וללא התחייבות. נבין יחד מה העסק שלכם צריך.</p>
          <Link to="/contact" className="button-primary">
            בואו נדבר <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
