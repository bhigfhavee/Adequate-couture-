import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  PageId,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "../data/atelierData";

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const navLinks: { id: PageId; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "collections", label: "Collections" },
    { id: "bespoke", label: "Bespoke Services" },
    { id: "academy", label: "Fashion Academy" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <footer className="border-t-2 border-[#B58D46] bg-[#161513] text-[#CFC7BA]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[#FAF7F2]/12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-display text-2xl font-bold tracking-[0.08em] text-[#FAF7F2] uppercase">
              ADEQUATE COUTURE
            </div>
            <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-[#B58D46] uppercase">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#CFC7BA]">
              Bespoke Nigerian fashion house, Ready-to-Wear atelier, and
              Professional Fashion Training Academy in Panseke, Abeokuta.
            </p>
            <p className="mt-4 font-mono text-xs text-[#B58D46] tabular-nums">
              {BUSINESS_INFO.rating} ★ · {BUSINESS_INFO.reviewCount} Verified
              Reviews
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="transition-colors hover:text-[#FAF7F2]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
              Atelier Hours (WAT)
            </h2>
            <ul className="mt-4 space-y-2 text-sm tabular-nums">
              {BUSINESS_INFO.hours.map((slot) => (
                <li key={slot.days} className="flex flex-col">
                  <span className="text-[#FAF7F2]/90">{slot.days}</span>
                  <span className="font-mono text-xs text-[#CFC7BA]">
                    {slot.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
              Atelier &amp; Concierge
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="leading-relaxed">{BUSINESS_INFO.address}</li>
              <li>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="font-mono tabular-nums text-[#FAF7F2] transition-colors hover:text-[#B58D46]"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Adequate Couture, I would like to make an enquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#B58D46]"
                >
                  WhatsApp Concierge
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#B58D46]"
                >
                  Instagram &amp; Threads (@adequatecouture2024)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-[#CFC7BA]/80 sm:flex-row sm:items-center">
          <span>&copy; {year} ADEQUATE COUTURE. All rights reserved.</span>
          <span>
            Agbada · Kaftan · Casuals · Shirts · Gowns · Fashion Training
          </span>
        </div>
      </div>
    </footer>
  );
}
