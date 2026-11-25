import { createFileRoute } from "@tanstack/react-router";
import { Building2, MousePointerClick, Palette, ShoppingBag, Check } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "שירותים – אתרי תדמית, דפי נחיתה וחנויות | סטודיו נובה" },
      { name: "description", content: "אתרי תדמית לעסקים, דפי נחיתה ממירים, תיקי עבודות וחנויות אונליין — בעיצוב מותאם אישית." },
      { property: "og:title", content: "שירותים – אתרי תדמית, דפי נחיתה וחנויות | סטודיו נובה" },
      { property: "og:description", content: "אתרי תדמית לעסקים, דפי נחיתה ממירים, תיקי עבודות וחנויות אונליין — בעיצוב מותאם אישית." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const services = [
  { icon: Building2, title: "אתרי תדמית לעסקים", text: "אתר מלא שמציג את העסק במיטבו ובונה אמון מהרגע הראשון.", items: ["עמודי שירותים ואודות", "טופס פניות ווואטסאפ", "בסיס לקידום בגוגל"] },
  { icon: MousePointerClick, title: "דפי נחיתה", text: "עמוד ממוקד שנועד להפוך תנועה מקמפיינים ללידים.", items: ["מסר חד וקריאה לפעולה", "טעינה מהירה במיוחד", "מוכן לקמפיינים ממומנים"] },
  { icon: Palette, title: "תיקי עבודות", text: "במה מרשימה לעבודות של אנשי מקצוע ויוצרים.", items: ["גלריות מעוצבות", "דגש על חוויה ויזואלית", "קל לעדכון"] },
  { icon: ShoppingBag, title: "חנויות אונליין", text: "חנות נוחה שמוכרת בשבילכם גם כשאתם ישנים.", items: ["ניהול מוצרים והזמנות", "סליקה מאובטחת", "חוויית קנייה נוחה מהנייד"] },
];

function Services() {
  return (
    <div className="pt-32">
      <section className="px-5 pb-8">
        <SectionTitle eyebrow="שירותים" title="מה אנחנו בונים בשבילכם" text="פתרון מותאם לכל סוג עסק ולכל מטרה." />
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="h-full rounded-3xl border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow"><s.icon className="h-7 w-7" /></div>
                <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
                <ul className="mt-6 space-y-2">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{it}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
