import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/lib/i18n";

const questions = [
  {
    he: "איך מתחילים?",
    en: "How do we get started?",
    answerHe:
      "מתחילים בשיחת ייעוץ ראשונית ללא עלות, שבה נכיר את העסק, נבין את המטרות ונחשוב יחד על הפתרון המתאים.",
    answerEn:
      "We start with a free, no-obligation consultation to learn about your business, understand your goals and explore the right solution.",
  },
  {
    he: "כמה זמן לוקח לבנות אתר?",
    en: "How long does a website take?",
    answerHe:
      "לוח הזמנים תלוי בהיקף האתר ובחומרים הנדרשים. נגדיר יחד שלבים ולוחות זמנים ברורים כבר בתחילת התהליך.",
    answerEn:
      "Timing depends on the scope of the site and the content involved. We agree on clear milestones and a timeline together at the start.",
  },
  {
    he: "האם האתר יתאים גם לטלפון?",
    en: "Will my website work on mobile?",
    answerHe:
      "כן. כל אתר נבנה כך שייראה ויעבוד היטב בטלפונים, בטאבלטים ובמחשבים — עם דגש על טעינה מהירה וחוויית שימוש נוחה.",
    answerEn:
      "Yes. Every site is designed to look and work well on phones, tablets and desktops, with fast loading and a comfortable user experience.",
  },
];

export function Faq() {
  const { t } = useLang();

  return (
    <section className="faq-section">
      <div className="section-shell faq-layout">
        <Reveal className="faq-intro">
          <span className="section-eyebrow">{t("שאלות נפוצות", "A few answers")}</span>
          <h2>{t("טוב לדעת לפני שמתחילים", "A little clarity before we begin")}</h2>
          <p>
            {t(
              "לא מצאתם את התשובה שחיפשתם? נשמח לשמוע מכם.",
              "Still have a question? We’re always happy to talk.",
            )}
          </p>
        </Reveal>
        <Reveal className="faq-accordion-wrap" delay={100}>
          <Accordion type="single" collapsible className="faq-accordion">
            {questions.map((question, index) => (
              <AccordionItem value={`question-${index}`} key={question.en}>
                <AccordionTrigger className="faq-trigger">
                  {t(question.he, question.en)}
                </AccordionTrigger>
                <AccordionContent className="faq-answer">
                  {t(question.answerHe, question.answerEn)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
