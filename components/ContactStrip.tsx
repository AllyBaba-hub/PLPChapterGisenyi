import { PARENT_SITE_URL } from "@/lib/seo";
import { SITE_CONTACT } from "@/lib/site";

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function PhoneIcon() {
  return (
    <svg {...iconProps} className="h-5 w-5">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...iconProps} className="h-5 w-5">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg {...iconProps} className="h-5 w-5">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg {...iconProps} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const primaryLink =
  "inline-flex items-center gap-2 rounded-[var(--radius)] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const outlineLink =
  "inline-flex items-center gap-2 rounded-[var(--radius)] border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function ContactStrip() {
  return (
    <section aria-labelledby="contact-strip-heading" className="border-y border-border bg-secondary">
      <div className="container flex flex-col items-center gap-6 py-8 text-center lg:flex-row lg:justify-between lg:text-left">
        <div>
          <h2 id="contact-strip-heading" className="text-lg font-semibold text-foreground sm:text-lg">
            Get in touch with PLP Chapter Gisenyi
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Call or email us, follow our activities on Instagram, or visit the main Peace and Love Proclaimers website.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={SITE_CONTACT.phoneHref} className={primaryLink}>
            <PhoneIcon />
            {SITE_CONTACT.phoneDisplay}
          </a>
          <a href={SITE_CONTACT.emailHref} className={outlineLink}>
            <MailIcon />
            {SITE_CONTACT.email}
          </a>
          <a
            href={SITE_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer me"
            className={outlineLink}
          >
            <InstagramIcon />
            {SITE_CONTACT.instagramHandle}
          </a>
          <a href={PARENT_SITE_URL} target="_blank" rel="noopener noreferrer" className={outlineLink}>
            <GlobeIcon />
            plpyouth.org
          </a>
        </div>
      </div>
    </section>
  );
}
