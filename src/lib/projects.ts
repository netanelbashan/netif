/** A long page capture. `ratio` is its height divided by its width. */
export type Shot = { src: string; ratio: number };

export type Project = {
  name: string;
  /** Compact label for navigation. */
  short: string;
  type: string;
  text: string;
  nameEn: string;
  shortEn: string;
  typeEn: string;
  textEn: string;
  url: string;
  desktop: Shot;
  mobile: Shot;
  /** Backdrop and text colours taken from the project's own site. */
  world: string;
  ink: string;
};

const shot = (file: string, width: number, height: number): Shot => ({
  src: `/images/work/${file}.webp`,
  ratio: height / width,
});

export const projects: Project[] = [
  {
    name: "Spirit of Jerusalem",
    short: "Spirit of Jerusalem",
    type: "אתר לחפצי זיכרון ותכשיטים",
    text: "חנות והזמנות אישיות לסטודיו ששומר זרי כלה, זכוכית חופה ורגעים משפחתיים בתוך שרף.",
    nameEn: "Spirit of Jerusalem",
    shortEn: "Spirit of Jerusalem",
    typeEn: "Keepsakes & jewelry website",
    textEn:
      "A boutique and custom orders for a studio that preserves bouquets, chuppah glass and family moments in resin.",
    url: "https://spirit-of-jerusalem.lovable.app",
    desktop: shot("spirit-of-jerusalem-desktop", 1280, 2667),
    mobile: shot("spirit-of-jerusalem-mobile", 440, 2617),
    world: "#ead9bf",
    ink: "#1b2c44",
  },
  {
    name: "נייחא — צימרים בכפר ורדים",
    short: "נייחא",
    type: "אתר תדמית לצימרים",
    text: "ארבעה צימרי בוטיק בגליל, עם אווירה שמרגישים עוד לפני שמגיעים ופנייה ישירה לתיאום חופשה.",
    nameEn: "Nayha — Kfar Vradim Cabins",
    shortEn: "Nayha",
    typeEn: "Vacation cabins website",
    textEn:
      "Four boutique cabins in the Galilee: an atmosphere you feel before you arrive, and a direct line to book.",
    url: "https://nayha.lovable.app/",
    desktop: shot("nayha-desktop", 1280, 2996),
    mobile: shot("nayha-mobile", 440, 2076),
    world: "#b9d2df",
    ink: "#17353f",
  },
];

/** Screen proportions (height / width) shared by the device frames and the styles. */
export const DESKTOP_RATIO = 10 / 16;
export const MOBILE_RATIO = 2;

/** How far a capture can travel inside its screen, as a percentage of its own height. */
export const panDistance = (shot: Shot, screenRatio: number) =>
  Math.max(0, (1 - screenRatio / shot.ratio) * 100);

export const displayUrl = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
