export const SITE = {
  name: "בשן דיגיטל",
  tagline: "הבית של העסק שלך בדיגיטל",
  nameEn: "Bashan Digital",
  taglineEn: "Your business's digital home",
  // Placeholder number – replace with the real WhatsApp number (international format, digits only)
  whatsapp: "972500000000",
  phoneDisplay: "050-000-0000",
  email: "hello@example.co.il",
};

export const whatsappLink = (text = "היי, אשמח לשמוע על בניית אתר לעסק שלי") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
