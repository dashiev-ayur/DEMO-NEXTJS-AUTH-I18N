import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import ruTranslation from "./ru/translation.json";
import enTranslation from "./en/translation.json";

const resources = {
  ru: {
    main: ruTranslation,
  },
  en: {
    main: enTranslation,
  },
};

i18n.use(initReactI18next).init({
  resources,
  fallbackLng: "ru",
  defaultNS: "main",
  ns: ["main"],
  interpolation: {
    escapeValue: false,
  },
  detection: {
    order: ["localStorage", "navigator"],
    caches: ["localStorage"],
    lookupLocalStorage: "i18nextLng",
  },
});

export default i18n;
