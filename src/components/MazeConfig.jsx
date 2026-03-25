import React from "react";
import useMazeStore from "../store/useMazeStore";
import { useTranslation } from "react-i18next";

const MazeConfig = () => {
  const { algorithm, setAlgorithm, heuristic, setHeuristic, status } =
    useMazeStore();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("he");

  const isDisabled = status === "loading";

  return (
    <div
      style={{
        ...styles.container,
        direction: isRtl ? "rtl" : "ltr",
        textAlign: isRtl ? "right" : "left",
      }}
    >
      <h3 style={styles.title}>{t("search_settings")}</h3>

      <div style={styles.fieldGroup}>
        <label style={styles.label}>{t("select_algo")}</label>
        <select
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value)}
          disabled={isDisabled}
          style={styles.select}
        >
          <option value="dijkstra">A* (Dijkstra Enhanced)</option>
          <option value="bfs">BFS ({isRtl ? "בקרוב" : "Coming Soon"})</option>
          <option value="dfs">DFS ({isRtl ? "בקרוב" : "Coming Soon"})</option>
        </select>
      </div>

      <div style={styles.fieldGroup}>
        <label style={styles.label}>{t("select_heuristic")}</label>
        <select
          value={heuristic}
          onChange={(e) => setHeuristic(e.target.value)}
          disabled={isDisabled}
          style={styles.select}
        >
          {/* החזרתי את כל האופציות שביקשת */}
          <option value="manhattan">
            {isRtl ? "מרחק מנהטן" : "Manhattan Distance"}
          </option>
          <option value="euclidean">
            {isRtl ? "מרחק אוקלידי" : "Euclidean Distance"}
          </option>
          <option value="chebyshev">
            {isRtl ? "מרחק צ'בישב" : "Chebyshev Distance"}
          </option>
          <option value="octile">
            {isRtl ? "מרחק אוקטיל" : "Octile Distance"}
          </option>
        </select>
      </div>

      {isDisabled && <p style={styles.loadingText}>{t("calculating")}</p>}
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#f1f5f9",
    borderRadius: "12px",
    margin: "20px 0",
    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
  },
  title: { margin: "0 0 15px 0", fontSize: "1.1rem", color: "#1e293b" },
  fieldGroup: { marginBottom: "15px" },
  label: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold",
    color: "#475569",
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    backgroundColor: "white",
    fontSize: "1rem",
    cursor: "pointer",
  },
  loadingText: { color: "#3b82f6", fontSize: "0.9rem", marginTop: "10px" },
};

export default MazeConfig;
