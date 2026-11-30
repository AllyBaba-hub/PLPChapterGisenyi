export const SITE_CONTACT = {
  phoneDisplay: "+250 788 342 020",
  phoneHref: "tel:+250788342020",
  email: "plpgisenyichapter@gmail.com",
  emailHref: "mailto:plpgisenyichapter@gmail.com",
  instagramUrl: "https://www.instagram.com/plp_chapter_rubavu/",
  instagramHandle: "@plp_chapter_rubavu",
} as const;

export const JOIN_LABEL = "Join us";

export const DEVELOPER_CREDIT = {
  label: "Website designed & developed by",
  name: process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "",
  url: process.env.NEXT_PUBLIC_DEVELOPER_URL ?? "",
} as const;
