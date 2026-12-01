import { createFileRoute } from "@tanstack/react-router";
import { Building2, MousePointerClick, Palette, ShoppingBag, Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "שירותים – אתרי תדמית, דפי נחיתה וחנויות | סטודיו נובה" },
      {
        name: "description",
        content:
          "אתרי תדמית לעסקים, דפי נחיתה ממירים, תיקי עבודות וחנויות אונליין — בעיצוב מותאם אישית.",
      },
      { property: "og:title", content: "שירותים – אתרי תדמית, דפי נחיתה וחנויות | סטודיו נובה" },
      {
        property: "og:description",
        content:
          "אתרי תדמית לעסקים, דפי נחיתה ממירים, תיקי עבודות וחנויות אונליין — בעיצוב מותאם אישית.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: Building2,
    title: "אתרי תדמית לעסקים",
    text: "אתר מלא שמציג את העסק במיטבו ובונה אמון מהרגע הראשון.",
    items: ["עמודי שירותים ואודות", "טופס פניות ווואטסאפ", "בסיס לקידום בגוגל"],
  },
  {
    icon: MousePointerClick,
    title: "דפי נחיתה",
    text: "עמוד ממוקד שנועד להפוך תנועה מקמפיינים ללידים.",
    items: ["מסר חד וקריאה לפעולה", "טעינה מהירה במיוחד", "מוכן לקמפיינים ממומנים"],
  },
  {
    icon: Palette,
    title: "תיקי עבודות",
    text: "במה מרשימה לעבודות של אנשי מקצוע ויוצרים.",
    items: ["גלריות מעוצבות", "דגש על חוויה ויזואלית", "קל לעדכון"],
  },
  {
    icon: ShoppingBag,
    title: "חנויות אונליין",
    text: "חנות נוחה שמוכרת בשבילכם גם כשאתם ישנים.",
    items: ["ניהול מוצרים והזמנות", "סליקה מאובטחת", "חוויית קנייה נוחה מהנייד"],
  },
];

function Services() {
  return (
    <>
      <section className="page-intro">
        <Reveal className="page-heading">
          <span className="section-eyebrow">שירותים</span>
          <h1>מה אנחנו בונים בשבילכם</h1>
          <p>פתרון מותאם לכל סוג עסק ולכל מטרה.</p>
        </Reveal>
      </section>
      <section className="page-content">
        <div className="page-content-inner service-grid">
          {services.map((service, index) => (
            <Reveal key={service.title}>
              <article className="service-item">
                <div className="service-topline">
                  <span className="service-symbol">
                    <service.icon className="h-5 w-5" />
                  </span>
                  <span className="service-number">0{index + 1}</span>
                </div>
                <h2>{service.title}</h2>
                <p>{service.text}</p>
                <ul className="service-points">
                  {service.items.map((item) => (
                    <li key={item}>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
