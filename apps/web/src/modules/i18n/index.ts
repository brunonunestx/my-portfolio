import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import ptBR from "./locales/pt-BR/common.json";
import enUS from "./locales/en-US/common.json";

i18n.use(initReactI18next).init({
  fallbackLng: "pt-BR",
  lng: "pt-BR",
  interpolation: {
    escapeValue: false,
  },
  resources: {
    "pt-BR": { common: ptBR },
    "en-US": { common: enUS },
  },
});

export default i18n;
