import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAchievements } from "../achievements";

export function Header() {
  const { t, i18n } = useTranslation("common");
  const { unlock } = useAchievements();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { id: "about", label: t("nav.about") },
    { id: "skills", label: t("nav.skills") },
    { id: "experience", label: t("nav.experience") },
    { id: "education", label: t("nav.education") },
    { id: "contact", label: t("nav.contact") },
  ];

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === "en-US" ? "pt-BR" : "en-US");
    unlock("POLYGLOT");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#hero"
          onClick={scrollTo("hero")}
          className="text-cyan-400 font-bold text-xl tracking-tight hover:text-cyan-300 transition-colors font-mono"
        >
          BNT<span className="text-slate-400">.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={scrollTo(link.id)}
              className="text-slate-400 hover:text-cyan-400 text-sm px-3 py-2 rounded-md transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleLang}
            className="ml-3 flex items-center gap-1.5 text-xs font-mono bg-slate-800/80 hover:bg-slate-700 text-cyan-400 px-3 py-1.5 rounded-full transition-colors duration-200 border border-slate-700 hover:border-cyan-400/50"
          >
            <span className="text-sm leading-none">
              {i18n.language === "en-US" ? "🇺🇸" : "🇧🇷"}
            </span>
            {i18n.language === "en-US" ? "EN-US" : "PT-BR"}
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-slate-400 hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={scrollTo(link.id)}
              className="text-slate-300 hover:text-cyan-400 py-2.5 text-sm transition-colors border-b border-slate-800/50 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              toggleLang();
              setMenuOpen(false);
            }}
            className="mt-2 flex items-center gap-1.5 text-left text-xs font-mono text-cyan-400 hover:text-cyan-300 py-2 transition-colors"
          >
            <span className="text-sm leading-none">
              {i18n.language === "en-US" ? "🇺🇸" : "🇧🇷"}
            </span>
            {i18n.language === "en-US" ? "EN-US" : "PT-BR"}
          </button>
        </div>
      )}
    </header>
  );
}
