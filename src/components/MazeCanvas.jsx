import React, { useRef, useEffect } from "react";
import useMazeStore from "../store/useMazeStore";

const MazeCanvas = ({ width, height }) => {
  const canvasRef = useRef(null);
  const lastRenderedIndex = useRef(0);
  
  // שליפת הנתונים ישירות בתוך הקומפוננטה המבודדת
  const visitedNodes = useMazeStore((state) => state.visitedNodes);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // אם המערך התאפס (חיפוש חדש)
    if (visitedNodes.length === 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      lastRenderedIndex.current = 0;
      return;
    }

    // ציור הנקודות החדשות בלבד
    ctx.fillStyle = "rgba(34, 197, 94, 0.4)";
    for (let i = lastRenderedIndex.current; i < visitedNodes.length; i++) {
      const node = visitedNodes[i];
      // ציור מרובע קטן עבור כל צעד בסריקה
      ctx.fillRect(node[0], node[1], 1, 1);
    }
    
    lastRenderedIndex.current = visitedNodes.length;
  }, [visitedNodes]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
};

export default MazeCanvas;