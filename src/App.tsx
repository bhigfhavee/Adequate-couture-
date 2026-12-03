import { useCallback, useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { PieceModal } from "./components/PieceModal";
import { WhatsAppFab } from "./components/WhatsAppFab";
import {
  CollectionPiece,
  PAGE_TITLES,
  PageId,
} from "./data/atelierData";
import { AboutPage } from "./pages/AboutPage";
import { AcademyPage } from "./pages/AcademyPage";
import { BespokePage } from "./pages/BespokePage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";

const VALID_PAGES: PageId[] = [
  "home",
  "collections",
  "bespoke",
  "academy",
  "about",
  "contact",
];

function parseHashPage(): PageId {
  const raw = window.location.hash.replace("#", "").trim() as PageId;
  return VALID_PAGES.includes(raw) ? raw : "home";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parseHashPage());
  const [inspectedPiece, setInspectedPiece] =
    useState<CollectionPiece | null>(null);
  const [bespokePrefill, setBespokePrefill] = useState<{
    category?: string;
    note?: string;
  }>({});

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState({ page }, "", `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(parseHashPage());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleBookBespokeFromPiece = useCallback(
    (piece: CollectionPiece) => {
      const categoryMap: Record<CollectionPiece["category"], string> = {
        Agbada: "Bespoke Agbada (3-Piece)",
        Kaftan: "Tailored Kaftan",
        Gowns: "Couture Gown / Aso-Ebi",
        "Shirts & Casuals": "Crisp Tailored Shirt",
      };
      setBespokePrefill({
        category: categoryMap[piece.category],
        note: `Interested in bespoke tailoring inspired by "${piece.title}" (${piece.fabric}).`,
      });
      setInspectedPiece(null);
      navigate("bespoke");
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#161513]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-[#161513] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF7F2]"
      >
        Skip to main content
      </a>

      <Header currentPage={currentPage} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {currentPage === "home" && (
          <HomePage
            onNavigate={navigate}
            onInspectPiece={setInspectedPiece}
          />
        )}
        {currentPage === "collections" && (
          <CollectionsPage
            onInspectPiece={setInspectedPiece}
            onNavigate={navigate}
          />
        )}
        {currentPage === "bespoke" && (
          <BespokePage
            initialCategory={bespokePrefill.category}
            initialNote={bespokePrefill.note}
          />
        )}
        {currentPage === "academy" && <AcademyPage />}
        {currentPage === "about" && <AboutPage onNavigate={navigate} />}
        {currentPage === "contact" && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />

      <PieceModal
        piece={inspectedPiece}
        onClose={() => setInspectedPiece(null)}
        onBookBespoke={handleBookBespokeFromPiece}
      />

      <WhatsAppFab />
    </div>
  );
}
