import { contact, copyright, industries } from "@/lib/site-content";

import { LogoPlate } from "./LogoPlate";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#works" },
  { label: "Contact Us", href: "#contact" },
];

// The four industries the original footer lists.
const footerIndustries = ["Pharma", "Food Industry", "Electrical & Electronics", "Glass Industry"];

const heading = "eyebrow";
const link =
  "text-sm tracking-wide text-muted-foreground uppercase transition-colors hover:text-champagne focus-visible:outline-2 focus-visible:outline-champagne";

export function Footer() {
  return (
    <footer className="relative border-t border-champagne/15 bg-ink">
      <div className="gold-rule absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
        <div>
          <LogoPlate className="h-24" />
        </div>
        <nav aria-label="Quick Links">
          <h2 className={heading}>Quick Links</h2>
          <ul className="mt-6 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Industries">
          <h2 className={heading}>Industries</h2>
          <ul className="mt-6 space-y-3">
            {industries
              .filter((i) => footerIndustries.includes(i.name))
              .map((i) => (
                <li key={i.name}>
                  <a href={i.href} target="_blank" rel="noreferrer" className={link}>
                    {i.name}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
        <div>
          <h2 className={heading}>Contact Info</h2>
          <address className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground not-italic">
            <p>{contact.address}</p>
            <p>
              <a href={contact.phoneHref} className="transition-colors hover:text-champagne">
                {contact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-champagne">
                {contact.email}
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-champagne/10">
        <p className="mx-auto max-w-7xl px-6 py-6 text-center text-xs tracking-wider text-muted-foreground sm:px-10">
          {copyright}
        </p>
      </div>
    </footer>
  );
}
