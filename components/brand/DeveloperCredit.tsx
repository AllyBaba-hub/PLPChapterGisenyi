import Image from "next/image";
import { BRAND } from "@/lib/brand";

type DeveloperCreditProps = {
  className?: string;
};

export default function DeveloperCredit({ className = "" }: DeveloperCreditProps) {
  const { developer } = BRAND;

  const badge = (
    <span
      className="block overflow-hidden rounded-[var(--radius)] border border-border bg-[#030712] shadow-sm"
      style={{ width: 132 }}
    >
      <Image
        src={developer.imageSrc}
        alt={developer.alt}
        width={developer.imageWidth}
        height={developer.imageHeight}
        loading="lazy"
        unoptimized
        className="h-auto w-full"
      />
    </span>
  );

  return (
    <div className={`flex flex-col items-center gap-2 sm:items-end ${className}`}>
      <p className="text-xs font-medium text-muted-foreground">
        Website designed &amp; developed by
      </p>
      {developer.url ? (
        <a
          href={developer.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${developer.name} – ${developer.tagline} (opens in a new tab)`}
          className="rounded-[var(--radius)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {badge}
        </a>
      ) : (
        badge
      )}
    </div>
  );
}
