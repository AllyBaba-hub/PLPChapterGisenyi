export function SiteFooter() {
import { DEVELOPER_CREDIT, SITE_CONTACT } from "@/lib/site";
import { InstagramIcon } from "@/components/ContactStrip";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-base font-semibold text-foreground">PLP Chapter Gisenyi</p>
          <p className="mt-2 text-sm text-muted-foreground">
            A decentralized district chapter of Peace and Love Proclaimers serving Gisenyi, Rubavu District, Rwanda.
          </p>
        </div>

        <nav aria-label="Footer" className="text-sm">
          <p className="font-semibold text-foreground">Explore</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li><Link className="hover:text-primary" href="/about">About</Link></li>
            <li><Link className="hover:text-primary" href="/events">Events</Link></li>
            <li><Link className="hover:text-primary" href="/news">News</Link></li>
            <li><Link className="hover:text-primary" href="/gallery">Gallery</Link></li>
            <li><Link className="hover:text-primary" href="/join">Join us</Link></li>
            <li><Link className="hover:text-primary" href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <address className="text-sm not-italic">
          <p className="font-semibold text-foreground">Contact</p>
          <ul className="mt-2 space-y-2 text-muted-foreground">
            <li>
              <a className="hover:text-primary" href={SITE_CONTACT.phoneHref}>
                {SITE_CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 hover:text-primary"
                href={SITE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon className="h-4 w-4" />
                {SITE_CONTACT.instagramHandle}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 pt-4 text-center text-xs text-muted-foreground">
          © {year} PLP Chapter Gisenyi. All rights reserved.
        </p>
        <p className="mx-auto max-w-6xl px-4 pb-5 pt-1 text-center text-xs text-muted-foreground">
          {DEVELOPER_CREDIT.label}{" "}
          {DEVELOPER_CREDIT.name &&
            (DEVELOPER_CREDIT.url ? (
              <a
                href={DEVELOPER_CREDIT.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                {DEVELOPER_CREDIT.name}
              </a>
            ) : (
              <span className="font-medium text-foreground">{DEVELOPER_CREDIT.name}</span>
            ))}
        </p>
      </div>
    </footer>
  );
}
export default SiteFooter;
