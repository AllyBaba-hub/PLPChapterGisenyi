import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND.chapterName,
    short_name: "PLP Gisenyi",
    description: `${BRAND.parentOrganization}, ${BRAND.tagline}`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1e76bd",
    icons: [
      { src: "/icon-192.png", sizes: "225x225", type: "image/png" },
      { src: "/icon-512.png", sizes: "225x225", type: "image/png" },
    ],
  };
}
