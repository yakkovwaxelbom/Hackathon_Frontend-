import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
const resources = {
  en: {
    translation: {
      "title": "Maze Solver",
      "drop_zone": "Drag & drop your maze image here",
      "or_click": "or click to select a file",
      "replace_hint": "You can drag a new image here to replace the current one",
      "search_settings": "Search Settings",
      "select_algo": "Select Algorithm:",
      "select_heuristic": "Select Heuristic:",
      "solve_btn": "Solve Maze",
      "status_loading": "Solving...",
      "success_title": "Solution Found!",
      "path_length": "Path Length",
      "pixels": "pixels",
      "clear_btn": "Clear Solution",
      "error_title": "Error!",
      "try_again": "Try Again",
      "validation_error": "Please upload an image and select points.",
      "no_path_error": "No path was returned from the server.",
      "error_general": "An error occurred",
      "connection_error": "Connection error to the server."
    }
  },
  he: {
    translation: {
      "title": "פותר מבוכים",
      "drop_zone": "גרור ושחרר את תמונת המבוך כאן",
      "or_click": "או לחץ כדי לבחור קובץ",
      "replace_hint": "ניתן לגרור תמונה חדשה כדי להחליף את הקיימת",
      "search_settings": "הגדרות חיפוש",
      "select_algo": "בחר אלגוריתם:",
      "select_heuristic": "בחר היוריסטיקה:",
      "solve_btn": "פתור מבוך",
      "status_loading": "מחשב מסלול...",
      "success_title": "נמצא פתרון!",
      "path_length": "אורך מסלול",
      "pixels": "פיקסלים",
      "clear_btn": "נקה פתרון",
      "error_title": "שגיאה!",
      "try_again": "נסה שוב",
      "validation_error": "אנא העלה תמונה וסמן נקודות.",
      "no_path_error": "לא נמצא מסלול בשרת.",
      "error_general": "אירעה שגיאה",
      "connection_error": "שגיאת חיבור לשרת."
    }
  }
};

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources,
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;