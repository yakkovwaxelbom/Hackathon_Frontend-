import ImageUploader from "./components/ImageUploader";
import MazeConfig from "./components/MazeConfig";
// import MazeViewer from "./components/MazeViewer";
import SolveButton from "./components/SolveButton";
import StatusPanel from "./components/StatusPanel";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { useTranslation } from 'react-i18next';
import "./App.css";

function App() {
  const { t, i18n } = useTranslation();
  
  // בדיקה האם השפה הנוכחית היא עברית
  const isRtl = i18n.language.startsWith('he');

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        // השינוי הקריטי: הגדרת כיוון ויישור טקסט לפי השפה
        direction: isRtl ? 'rtl' : 'ltr',
        textAlign: isRtl ? 'right' : 'left',
      }}
    >
      <LanguageSwitcher />
      
      {/* תרגום הכותרת הראשית */}
      <h1>{t('title')}</h1>
      
      <ImageUploader />
      <MazeConfig />
      {/* <MazeViewer /> */}
      <SolveButton />
      <StatusPanel />
    </div>
  );
}

export default App;