import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl, PageId } from "../data/atelierData";

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "collections", label: "Collections" },
  { id: "bespoke", label: "Bespoke Services" },
  { id: "academy", label: "Fashion Academy" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#161513]/10 bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:h-[76px]">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleSelect("home");
            }}
            className="whitespace-nowrap shrink-0 font-display text-xl font-bold tracking-[0.08em] text-[#161513] uppercase transition-opacity hover:opacity-80 sm:text-2xl"
          >
            ADEQUATE COUTURE
          </a>

          {/* Zone 2: Clean single-line typography navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-[#161513]"
                      : "text-[#5A534A] hover:text-[#161513]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B58D46] transition-transform duration-200 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl(
                "Hello Adequate Couture, I would like to book a bespoke consultation."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded bg-[#161513] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors duration-200 hover:bg-[#2E2A25]"
            >
              Book Fitting
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#161513]/15 text-[#161513] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#161513] px-6 py-7 text-[#FAF7F2] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#FAF7F2]/15 pb-4">
              <span className="font-display text-xl font-bold tracking-[0.08em] uppercase">
                ADEQUATE COUTURE
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#FAF7F2]/20 text-[#FAF7F2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex items-baseline justify-between border-b border-[#FAF7F2]/10 py-3.5 text-left font-display text-2xl transition-colors ${
                      active ? "text-[#B58D46]" : "text-[#FAF7F2]/90"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#B58D46] tabular-nums">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-[#CFC7BA]">
              4 Onikoko Road, Panseke, Abeokuta · +234 806 688 6053
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hello Adequate Couture, I would like to book a bespoke consultation."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center rounded bg-[#B58D46] px-6 text-xs font-semibold tracking-wider text-[#161513] uppercase"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
