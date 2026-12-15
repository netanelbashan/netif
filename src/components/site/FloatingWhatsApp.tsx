import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";

/** A WhatsApp shortcut that appears once the visitor has scrolled past the hero. */
export function FloatingWhatsApp() {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    const next = value > 520;
    if (next !== visible) setVisible(next);
  });

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          key="floating-whatsapp"
          className="floating-whatsapp"
          href={whatsappLink(
            t(
              "היי, הגעתי מהאתר ואשמח לשמוע על בניית אתר לעסק שלי",
              "Hi, I came from your website and I’d love to hear about building a site for my business",
            ),
          )}
          target="_blank"
          rel="noreferrer"
          aria-label={t("שליחת הודעת וואטסאפ", "Send a WhatsApp message")}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.6, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 24 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
        >
          <span className="floating-whatsapp-pulse" aria-hidden="true" />
          <MessageCircle aria-hidden="true" />
          <span className="floating-whatsapp-label">
            {t("דברו איתנו בוואטסאפ", "Chat on WhatsApp")}
          </span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
