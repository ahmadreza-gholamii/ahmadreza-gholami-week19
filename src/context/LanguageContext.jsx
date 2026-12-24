import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { translations } from "../i18n/translate";

/* eslint-disable react/prop-types */
const LanguageContext = createContext(null);
const LANGUAGE_KEY = "language";

function getInitialLanguage() {
  const savedLanguage =
    localStorage.getItem(LANGUAGE_KEY) ??
    localStorage.getItem("inventory-language");
  return savedLanguage === "en" ? "en" : "fa";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US"),
    [language],
  );
  const formatNumber = useCallback(
    (value) => {
      const number = Number(value);
      return numberFormatter.format(Number.isFinite(number) ? number : 0);
    },
    [numberFormatter],
  );
  const t = useCallback(
    (key, values = {}) => {
      const message =
        translations[language][key] ?? translations.en[key] ?? key;
      return message.replace(/\{(\w+)\}/g, (_match, name) => {
        const value = values[name];
        return typeof value === "number"
          ? formatNumber(value)
          : String(value ?? "");
      });
    },
    [formatNumber, language],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.body.dir = language === "fa" ? "rtl" : "ltr";
    document.title = t("meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"));
    localStorage.setItem(LANGUAGE_KEY, language);
    localStorage.setItem("inventory-language", language);
  }, [language, t]);

  const value = useMemo(
    () => ({ language, setLanguage, t, formatNumber }),
    [formatNumber, language, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
