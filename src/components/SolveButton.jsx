import React from "react";
import useMazeStore from "../store/useMazeStore";
import { useTranslation } from "react-i18next";

const SolveButton = () => {

  const { t, i18n } = useTranslation();
  const API_URL = import.meta.env.VITE_API_URL
  // console.log("Connecting to backend at:", API_URL); // בדיק ה חשובה!

  const {
    image, algorithm, heuristic, posStart, posEnd,
    setStatus, setSolution, setError, clearError,
    status, addVisitedNode, clearVisitedNodes,
  } = useMazeStore();

  const handleSolve = async () => {
    if (!image || !posStart || !posEnd) {
      alert(t("validation_error"));
      return;
    }

    setStatus("loading");
    clearError?.(); 
    clearVisitedNodes();

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    const formData = new FormData();
    formData.append("img_file", image, "normalized_maze.jpg");
    const queryParams = new URLSearchParams({
      pos_start: `${posStart.x},${posStart.y}`,
      pos_end: `${posEnd.x},${posEnd.y}`,
      heuristic,
      algorithm,
      output: "stream",
    }).toString();

    try {
      const response = await fetch(`${API_URL}?${queryParams}`, {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      if (!response.ok) throw new Error("Server error");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop();

        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const event = JSON.parse(line);
            
            // התאמה מול ה-Builders של הפייתון
            if (event.type === "node") {
              // addVisitedNode(event.position);
              window.dispatchEvent(new CustomEvent('maze-node-visited', { 
              detail: event.position // נניח שזה [x, y]
      }));
            } else if (event.type === "solution") {
              setSolution(event.path);
              setStatus("success");
            } else if (event.type === "error") {
              setError(event.message);
              setStatus("error");
              return;
            }
          } catch (e) { console.error("Parse error", e); }
        }
      }
    } catch (err) {
      clearTimeout(timeoutId);
      setError(err.name === "AbortError" ? "Timeout" : err.message);
      setStatus("error");
    }
  };

  const isReady = image && posStart && posEnd && status !== "loading";

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <button
        onClick={handleSolve}
        disabled={!isReady}
        style={{
          padding: "12px 32px",
          backgroundColor: isReady ? "#2563eb" : "#94a3b8",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: isReady ? "pointer" : "not-allowed",
          fontWeight: "bold"
        }}
      >
        {status === "loading" ? t("status_loading") : t("solve_btn")}
      </button>
    </div>
  );
};

export default SolveButton;