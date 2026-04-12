import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation("common");

  return (
    <footer className="w-full py-8 bg-slate-950 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-slate-600 text-sm font-mono">
          © {new Date().getFullYear()} Bruno Nunes Teixeira.{" "}
          {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
