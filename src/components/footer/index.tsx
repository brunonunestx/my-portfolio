import { useTranslation } from "react-i18next";

export function Footer() {
  const { i18n } = useTranslation();
  return (
    <footer className="w-full py-5 bg-gray-800 text-white mt-10">
      <div className="container mx-auto px-4 text-center">
        <button
          className="ml-2 underline"
          onClick={() =>
            i18n.changeLanguage(i18n.language === "en-US" ? "pt-BR" : "en-US")
          }
        >
          {i18n.language === "en-US"
            ? "Mudar para Português"
            : "Switch to English"}
        </button>
      </div>
    </footer>
  );
}
