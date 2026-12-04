import { useLang } from "@/lib/i18n";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  const next = lang === "he" ? "en" : "he";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      className={`lang-toggle ${className}`}
      aria-label={lang === "he" ? "Switch to English" : "מעבר לעברית"}
      lang={next}
    >
      {lang === "he" ? "EN" : "עב"}
    </button>
  );
}
