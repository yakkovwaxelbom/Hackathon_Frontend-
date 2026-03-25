import React, { useRef } from "react";
import useMazeStore from "../store/useMazeStore";

const MazeViewer = () => {
  const { imagePreview, posStart, posEnd, setPoint, status, solutionPath } =
    useMazeStore();

  const imgRef = useRef(null);

  if (!imagePreview) return null;

  const handleImageClick = (e) => {
    if (status === "loading") return;

    const rect = imgRef.current.getBoundingClientRect();

    const scaleX = imgRef.current.naturalWidth / rect.width;
    const scaleY = imgRef.current.naturalHeight / rect.height;

    const x = Math.round((e.clientX - rect.left) * scaleX);
    const y = Math.round((e.clientY - rect.top) * scaleY);

    setPoint(x, y);
  };

  // =========================
  // remove extra points
  // =========================

  const simplifyPath = (path, step = 3) => {
    if (!path) return [];

    const result = [];

    for (let i = 0; i < path.length; i += step) {
      result.push(path[i]);
    }

    result.push(path[path.length - 1]);

    return result;
  };

  // =========================
  // bezier smoothing
  // =========================

  const buildSmoothPath = (path) => {
    if (!path || path.length < 2) return "";

    let d = `M ${path[0][0]} ${path[0][1]}`;

    for (let i = 1; i < path.length - 1; i++) {
      const x1 = path[i][0];
      const y1 = path[i][1];

      const x2 = path[i + 1][0];
      const y2 = path[i + 1][1];

      const cx = (x1 + x2) / 2;
      const cy = (y1 + y2) / 2;

      d += ` Q ${x1} ${y1} ${cx} ${cy}`;
    }

    return d;
  };

  // =========================
  // build final path
  // =========================

  const smoothPath =
    solutionPath && solutionPath.length > 0
      ? simplifyPath(solutionPath, 3)
      : [];

  const svgPath = buildSmoothPath(smoothPath);

  return (
    <div style={styles.container}>
      <div style={styles.imageWrapper} onClick={handleImageClick}>
        <img ref={imgRef} src={imagePreview} alt="Maze" style={styles.image} />

        {svgPath && imgRef.current && (
          <svg
            style={styles.svgOverlay}
            viewBox={`0 0 ${imgRef.current.naturalWidth} ${imgRef.current.naturalHeight}`}
            preserveAspectRatio="none"
          >
            <path
              d={svgPath}
              fill="none"
              stroke="#ef4444"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {posStart && (
          <div
            style={{
              ...styles.marker,
              backgroundColor: "#22c55e",
              left: `${(posStart.x / imgRef.current?.naturalWidth) * 100}%`,
              top: `${(posStart.y / imgRef.current?.naturalHeight) * 100}%`,
            }}
          >
            S
          </div>
        )}

        {posEnd && (
          <div
            style={{
              ...styles.marker,
              backgroundColor: "#ef4444",
              left: `${(posEnd.x / imgRef.current?.naturalWidth) * 100}%`,
              top: `${(posEnd.y / imgRef.current?.naturalHeight) * 100}%`,
            }}
          >
            E
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    marginTop: "20px",
    textAlign: "center",
  },

  imageWrapper: {
    position: "relative",
    display: "inline-block",
    cursor: "crosshair",
    borderRadius: "8px",
    overflow: "hidden",
  },

  image: {
    display: "block",
    maxWidth: "100%",
    height: "auto",
    userSelect: "none",
  },

  svgOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  },

  marker: {
    position: "absolute",
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    color: "white",
    fontSize: "10px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    border: "2px solid white",
    zIndex: 10,
  },
};

export default MazeViewer;