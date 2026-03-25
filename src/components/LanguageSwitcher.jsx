import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    // בודק אם השפה הנוכחית היא אנגלית
    const isEnglish = i18n.language.startsWith('en');
    const newLang = isEnglish ? 'he' : 'en';
    
    i18n.changeLanguage(newLang);
    
    // שינוי כיוון האתר (RTL לעברית, LTR לאנגלית)
    document.body.dir = newLang === 'he' ? 'rtl' : 'ltr';
  };

  return (
    <div style={styles.container}>
      <button onClick={toggleLanguage} style={styles.button}>
        {/* תיקון הלוגיקה: אם אנחנו באנגלית, נציע "עברית". אם אנחנו בעברית, נציע "English" */}
        {i18n.language.startsWith('en') ? 'עברית' : 'English'}
      </button>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed', // גורם לכפתור לצוף ולא לזוז עם הגלילה
    top: '20px',       // מרחק מהקצה העליון
    left: '20px',      // מרחק מהקצה השמאלי
    zIndex: 9999,      // מוודא שהכפתור תמיד יהיה מעל המבוך ושאר האלמנטים
  },
  button: {
    padding: '8px 16px',
    cursor: 'pointer',
    backgroundColor: '#ffffff',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    transition: 'all 0.2s ease',
  }
};

export default LanguageSwitcher;