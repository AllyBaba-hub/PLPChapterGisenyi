/**
 * Central brand constants for plpchaptergisenyi.
 * Logo + favicon: PLP dove mark. Website credit: QX³ (Building Smarter Solutions).
 */
export const BRAND = {
  chapterName: "PLP Chapter Gisenyi",
  parentOrganization: "Peace and Love Proclaimers",
  tagline: "Peace and Love Proclaimers · Gisenyi, Rubavu District",
  mark: {
    src: "/brand/plp-mark.svg",
    width: 119,
    height: 95,
    alt: "Peace and Love Proclaimers dove logo",
  },
  /** Full original artwork, kept untouched for print or archival use. */
  originalLogoSrc: "/brand/plp-logo-original.svg",
  developer: {
    name: "QX³",
    tagline: "Building Smarter Solutions",
    imageSrc: "/brand/qx3-credit.webp",
    imageWidth: 640,
    imageHeight: 441,
    alt: "QX³ logo with the tagline Building Smarter Solutions",
    /** Set to the company website to make the footer credit a link; null renders it as plain credit. */
    url: null as string | null,
  },
} as const;

/**
 * Full PLP lockup (dove + "Peace and Love Proclaimers / Youth For Change") as a crisp PNG for large displays.
 * The traced SVG versions render the lettering illegibly, so large placements use this raster instead.
 */
export const BRAND_LOCKUP = {
  src: "/brand/plp-logo.png",
  width: 225,
  height: 225,
  alt: "Peace and Love Proclaimers logo with a dove and the words Youth For Change",
} as const;
