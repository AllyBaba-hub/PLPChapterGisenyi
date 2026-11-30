import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/brand";

type BrandLogoProps = {
  /** Show the chapter name next to the dove. Defaults to true. */
  showText?: boolean;
  /** Dove height in pixels. Width follows the artwork's aspect ratio. */
  size?: number;
  /** Where the logo links to. Pass null to render without a link. */
  href?: string | null;
  className?: string;
};

export default function BrandLogo({
  showText = true,
  size = 40,
  href = "/",
  className = "",
}: BrandLogoProps) {
  const width = Math.round((BRAND.mark.width / BRAND.mark.height) * size);

  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* Static, pre-optimized SVG: unoptimized avoids spending Vercel image quota. */}
      <Image
        src={BRAND.mark.src}
        alt={showText ? "" : BRAND.mark.alt}
        aria-hidden={showText ? true : undefined}
        width={width}
        height={size}
        priority
        unoptimized
        style={{ height: size, width }}
      />
      {showText ? (
        <span className="flex flex-col leading-tight">
          <span className="text-base font-bold tracking-tight text-foreground">
            {BRAND.chapterName}
          </span>
          <span className="text-xs font-medium text-muted-foreground">
            {BRAND.parentOrganization}
          </span>
        </span>
      ) : null}
    </span>
  );

  if (href === null) return content;

  return (
    <Link
      href={href}
      aria-label={`${BRAND.chapterName} home`}
      className="inline-flex rounded-[var(--radius)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {content}
    </Link>
  );
}
