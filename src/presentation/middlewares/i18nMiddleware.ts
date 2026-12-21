import i18n from "../../config/i18n.js"; // Import the i18n instance from the configuration file
import {handle} from "i18next-http-middleware"; // Import the i18next-http-middleware package to handle language detection and translation
const i18nMiddleware = handle(i18n); // Create a middleware function that uses i18next-http-middleware to handle language detection and translation
export default i18nMiddleware;