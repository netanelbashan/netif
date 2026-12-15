import { createFileRoute } from "@tanstack/react-router";
import { Building2, MousePointerClick, Palette, ShoppingBag, Check } from "lucide-react";
import { m } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Marquee } from "@/components/site/Marquee";
import { PageHero } from "@/components/site/PageHero";
import { Parallax } from "@/components/site/Parallax";
import { Stats } from "@/components/site/Stats";
import { TiltCard } from "@/components/site/TiltCard";
import { CtaBand } from "@/components/site/CtaBand";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "השירותים שלנו – בשן דיגיטל" },
      {
        name: "description",
        content:
          "אתרי תדמית לעסקים, דפי נחיתה ממירים, תיקי עבודות וחנויות אונליין — בעיצוב מותאם אישית.",
      },
      { property: "og:title", content: "השירותים שלנו – בשן דיגיטל" },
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
    titleEn: "Business websites",
    textEn:
      "A complete site that shows your business at its best and builds trust from the first moment.",
    itemsEn: ["Services and about pages", "Inquiry form and WhatsApp", "Google SEO foundations"],
  },
  {
    icon: MousePointerClick,
    title: "דפי נחיתה",
    text: "עמוד ממוקד שנועד להפוך תנועה מקמפיינים ללידים.",
    items: ["מסר חד וקריאה לפעולה", "טעינה מהירה במיוחד", "מוכן לקמפיינים ממומנים"],
    titleEn: "Landing pages",
    textEn: "A focused page built to turn campaign traffic into leads.",
    itemsEn: ["Sharp message and call to action", "Extra-fast loading", "Ready for paid campaigns"],
  },
  {
    icon: Palette,
    title: "תיקי עבודות",
    text: "במה מרשימה לעבודות של אנשי מקצוע ויוצרים.",
    items: ["גלריות מעוצבות", "דגש על חוויה ויזואלית", "קל לעדכון"],
    titleEn: "Portfolios",
    textEn: "An impressive stage for the work of professionals and creators.",
    itemsEn: ["Designed galleries", "Focus on visual experience", "Easy to update"],
  },
  {
    icon: ShoppingBag,
    title: "חנויות אונליין",
    text: "חנות נוחה שמוכרת בשבילכם גם כשאתם ישנים.",
    items: ["ניהול מוצרים והזמנות", "סליקה מאובטחת", "חוויית קנייה נוחה מהנייד"],
    titleEn: "Online stores",
    textEn: "A friendly store that sells for you even while you sleep.",
    itemsEn: ["Product and order management", "Secure payments", "Smooth mobile shopping"],
  },
];

function Services() {
  const { t, lang } = useLang();
  const reduceMotion = useReducedMotion();
  return (
    <>
      <PageHero
        eyebrow={t("שירותים", "Services")}
        title={t("מה אנחנו בונים בשבילכם", "What we build for you")}
        text={t(
          "פתרון מותאם לכל סוג עסק ולכל מטרה.",
          "A tailored solution for every kind of business and goal.",
        )}
        glyph="◆"
      />
      <section className="page-content page-content-parallax">
        <Parallax speed={0.3} className="section-orb section-orb-rose" />
        <div className="page-content-inner service-grid">
          {services.map((service, index) => (
            <m.div
              key={service.title}
              className="service-cell"
              initial={reduceMotion ? false : { opacity: 0, y: 60, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <Parallax speed={index % 2 === 0 ? 0.03 : -0.05}>
                <TiltCard>
                  <article className="service-item">
                    <div className="service-topline">
                      <span className="service-symbol">
                        <service.icon className="h-5 w-5" />
                      </span>
                      <span className="service-number">0{index + 1}</span>
                    </div>
                    <h2>{t(service.title, service.titleEn)}</h2>
                    <p>{t(service.text, service.textEn)}</p>
                    <ul className="service-points">
                      {(lang === "en" ? service.itemsEn : service.items).map((item) => (
                        <li key={item} className="service-point">
                          <Check className="h-4 w-4" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </Parallax>
            </m.div>
          ))}
        </div>
      </section>
      <Marquee />
      <Stats />
      <CtaBand />
    </>
  );
}
