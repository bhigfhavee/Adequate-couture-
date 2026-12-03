import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../data/atelierData";

export function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppUrl(
        "Hello Adequate Couture, I would like to make an enquiry."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Adequate Couture on WhatsApp"
      className="fixed right-5 bottom-5 z-30 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#1F7A4D] px-4 text-xs font-semibold tracking-wider text-white uppercase shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#18633E]"
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
