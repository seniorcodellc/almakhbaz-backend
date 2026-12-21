import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
import {handle,LanguageDetector} from 'i18next-http-middleware';
import path from "path";
import { fileURLToPath } from "node:url";

const moduleDirectory = path.dirname(fileURLToPath(import.meta.url));
i18next
.use(Backend)
.use(LanguageDetector)
.init({
  fallbackLng: 'ar',
  preload: ['ar', 'en'], // Preload all languages
  ns: ["common", "errors"], // Namespaces used in the application
  backend: {
    // Points to src/infrastructure/locales
    loadPath: path.join(moduleDirectory, "../locales/{{lng}}/{{ns}}.json"), // Path to your translation files
  },
  defaultNS: "common", // Default namespace to use if not specified
  detection: {
    order: ["header"],
    lookupHeader: "accept-language",
    caches: false,
  }, 
  interpolation: {
    escapeValue: false,
  },
});
export default i18next;