import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../t/en.json";
import mk from "../t/mk.json";
import al from "../t/al.json"

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    mk: { translation: mk },
    al: { translation: al } // added
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
