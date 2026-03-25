import React from "react";
import useMazeStore from "../store/useMazeStore";
import { useTranslation } from "react-i18next";

const StatusPanel = () => {
  // שליפת הנתונים והפונקציות מהסטור
  const { status, solutionPath, errorMessage, clearSolution } = useMazeStore();
  const { t } = useTranslation();

  // אם האפליקציה במצב התחלתי או בטעינה, לא מציגים פאנל סטטוס למטה
  // (האנימציה של הסריקה כבר מופיעה על המבוך עצמו)
  if (status === "idle" || status === "loading") return null;

  return (
    <div style={styles.container}>
      
      {/* 1. מצב הצלחה (Success) */}
      {status === "success" && (
        <div style={styles.successBox}>
          <h3 style={styles.successTitle}>{t("success_title")}</h3>
          <p>
            {t("path_length")}: <strong>{solutionPath.length}</strong>{" "}
            {t("pixels")}.
          </p>
          {/* כפתור לניקוי הפתרון והשארת התמונה */}
          <button onClick={clearSolution} style={styles.resetButton}>
            {t("clear_btn")}
          </button>
        </div>
      )}

      {/* 2. מצב שגיאה (Error) */}
      {status === "error" && (
        <div style={styles.errorBox}>
          <h3 style={styles.errorTitle}>{t("error_title")}</h3>
          <p>{errorMessage || t("error_general")}</p>
          {/* כפתור לניסיון חוזר המאפשר לסמן נקודות מחדש */}
          <button onClick={clearSolution} style={styles.retryButton}>
            {t("try_again")}
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    marginTop: "25px",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    maxWidth: "500px",
    margin: "25px auto",
  },
  successBox: {
    backgroundColor: "#f0fdf4",
    border: "1px solid #bbf7d0",
    padding: "15px",
    borderRadius: "10px",
  },
  successTitle: { color: "#166534", margin: "0 0 10px 0" },
  errorBox: {
    backgroundColor: "#fef2f2",
    border: "1px solid #fecaca",
    padding: "15px",
    borderRadius: "10px",
  },
  errorTitle: { color: "#991b1b", margin: "0 0 10px 0" },
  resetButton: {
    marginTop: "10px",
    padding: "8px 16px",
    backgroundColor: "#166534",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  retryButton: {
    marginTop: "10px",
    padding: "8px 16px",
    backgroundColor: "#991b1b",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default StatusPanel;