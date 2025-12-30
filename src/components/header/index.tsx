import { useTranslation } from "react-i18next";

export function Header() {
  const { t } = useTranslation("common");

  return (
    <header className="w-full justify-center flex py-5 bg-white text-gray-800">
      <div className="flex gap-4 text-md bg-gray-100 px-4 py-2 rounded-full">
        <a
          href="/"
          className="hover:bg-gray-200 px-4 py-2 rounded-full transition ease-in-out duration-300"
        >
          {t("header.home")}
        </a>
        <a
          href="/"
          className="hover:bg-gray-200 px-4 py-2 rounded-full transition ease-in-out duration-300"
        >
          {t("header.about")}
        </a>
        <a
          href="/"
          className="hover:bg-gray-200 px-4 py-2 rounded-full transition ease-in-out duration-300"
        >
          {t("header.contact")}
        </a>
      </div>
    </header>
  );
}
