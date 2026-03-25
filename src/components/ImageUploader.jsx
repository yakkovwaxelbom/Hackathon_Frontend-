import React, { useCallback, useRef, useEffect, useState } from "react"; // הוספנו useEffect ו-useState
import { useDropzone } from "react-dropzone";
import useMazeStore from "../store/useMazeStore";
import { useTranslation } from "react-i18next";

const ImageUploader = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("he");
  const [imageLoaded, setImageLoaded] = useState(false); // מצב שעוזר לנו לדעת מתי הממדים זמינים

  const {
    imagePreview,
    setImage,
    reset,
    posStart,
    posEnd,
    setPoint,
    status,
    solutionPath,
  } = useMazeStore();

  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  // האזנה לאירועים לציור על הקנבס
  useEffect(() => {
    if (!imagePreview) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const handleNewNode = (e) => {
      const [x, y] = e.detail;
      ctx.fillStyle = "rgba(34, 197, 94, 0.4)";
      ctx.fillRect(x, y, 2, 2);
    };

    const handleClear = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    window.addEventListener('maze-node-visited', handleNewNode);
    window.addEventListener('maze-clear-canvas', handleClear);
    
    return () => {
      window.removeEventListener('maze-node-visited', handleNewNode);
      window.removeEventListener('maze-clear-canvas', handleClear);
    };
  }, [imagePreview, imageLoaded]); // מתרענן כשהתמונה נטענת או מתחלפת

  // פונקציה להמרת תמונה לגודל נורמלי (מקסימום 1000x1000 פרופורציונלי)
  const processAndNormalizeImage = (file, maxW = 1000, maxH = 1000) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          // 1. חישוב יחס הקנה-מידה הפרופורציונלי
          const scale = Math.min(maxW / img.width, maxH / img.height);
          const newWidth = img.width * scale;
          const newHeight = img.height * scale;

          // 2. יצירת קנבס זמני בגודל החדש
          const canvas = document.createElement("canvas");
          canvas.width = newWidth;
          canvas.height = newHeight;
          const ctx = canvas.getContext("2d");
          
          // 3. ציור התמונה המקורית על הקנבס (זה מבצע את ה-Resize)
          ctx.drawImage(img, 0, 0, newWidth, newHeight);

          // 4. המרה חזרה לביטים (Blob) כדי לשלוח לשרת
          canvas.toBlob((blob) => {
            resolve({
              blob: blob, // הקובץ החדש והמוקטן
              preview: canvas.toDataURL("image/jpeg", 0.9), // DataURL לתצוגה מהירה
              width: newWidth,
              height: newHeight
            });
          }, "image/jpeg", 0.9);
        };
      };
    });
  };

const onDrop = useCallback(async (acceptedFiles) => {
  if (acceptedFiles.length > 0) {
    const originalFile = acceptedFiles[0];
    
    const processed = await processAndNormalizeImage(originalFile, 1000, 1000);
    
    // שמירה ב-Store: המעבד מחזיר Blob מעודכן
    setImage(processed.blob); 
    
    // עדכון ה-Preview ב-Store עם ה-DataURL של התמונה החדשה
    useMazeStore.setState({ 
      imagePreview: processed.preview,
      // טיפ: כדאי לשמור גם את הממדים החדשים ב-Store
      imageDimensions: { width: processed.width, height: processed.height }
    });
  }
}, [setImage]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
    noClick: !!imagePreview,
  });

  const handleImageClick = (e) => {
    if (status === "loading" || !imagePreview) return;
    const rect = imgRef.current.getBoundingClientRect();
    const scaleX = imgRef.current.naturalWidth / rect.width;
    const scaleY = imgRef.current.naturalHeight / rect.height;
    const x = Math.round((e.clientX - rect.left) * scaleX);
    const y = Math.round((e.clientY - rect.top) * scaleY);
    setPoint(x, y);
  };

  const buildSmoothPath = (path) => {
    if (!path || path.length < 2) return "";
    let d = `M ${path[0][0]} ${path[0][1]}`;
    for (let i = 1; i < path.length - 1; i++) {
      const x1 = path[i][0], y1 = path[i][1];
      const x2 = path[i + 1][0], y2 = path[i + 1][1];
      d += ` Q ${x1} ${y1} ${(x1 + x2) / 2} ${(y1 + y2) / 2}`;
    }
    return d;
  };

  return (
    <div style={styles.container}>
      <div {...getRootProps()} style={{
        ...styles.dropzone,
        backgroundColor: isDragActive ? "#e2e8f0" : "#f8fafc",
        cursor: imagePreview ? "crosshair" : "pointer",
        border: imagePreview ? "none" : "2px dashed #cbd5e1",
      }}>
        <input {...getInputProps()} />

        {!imagePreview ? (
          <div style={styles.textContainer}>
            <p style={styles.mainText}>{t("drop_zone")}</p>
            <p style={styles.subText}>{t("or_click")}</p>
          </div>
        ) : (
          <div style={styles.imageWrapper} onClick={handleImageClick}>
            <button
              onClick={(e) => { e.stopPropagation(); reset(); }}
              style={{ ...styles.removeBtn, right: isRtl ? "auto" : "-12px", left: isRtl ? "-12px" : "auto" }}
            >✕</button>

            <img
              ref={imgRef}
              src={imagePreview}
              alt="Maze"
              style={styles.preview}
              onLoad={() => setImageLoaded(true)} // מעדכן שהתמונה נטענה והממדים זמינים
            />

            {/* הקנבס תמיד מרונדר כשיש תמונה, הממדים נלקחים מה-img כשהוא נטען */}
            <canvas
              ref={canvasRef}
              width={imgRef.current?.naturalWidth || 0}
              height={imgRef.current?.naturalHeight || 0}
              style={styles.canvasOverlay}
            />

            <svg
              style={styles.svgOverlay}
              viewBox={`0 0 ${imgRef.current?.naturalWidth || 0} ${imgRef.current?.naturalHeight || 0}`}
              preserveAspectRatio="none"
            >
              {solutionPath?.length > 0 && (
                <path d={buildSmoothPath(solutionPath)} fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
              )}
            </svg>

            {/* מרקרים */}
            {posStart && <div style={{ ...styles.marker, backgroundColor: "#22c55e", left: `${(posStart.x / imgRef.current?.naturalWidth) * 100}%`, top: `${(posStart.y / imgRef.current?.naturalHeight) * 100}%` }}>S</div>}
            {posEnd && <div style={{ ...styles.marker, backgroundColor: "#ef4444", left: `${(posEnd.x / imgRef.current?.naturalWidth) * 100}%`, top: `${(posEnd.y / imgRef.current?.naturalHeight) * 100}%` }}>E</div>}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  // ... שאר הסטיילים שלך ...
  container: { margin: "20px 0", textAlign: "center" },
  dropzone: { borderRadius: "12px", padding: "10px", minHeight: "200px", display: "flex", justifyContent: "center", alignItems: "center", position: "relative" },
  imageWrapper: { position: "relative", display: "inline-block" },
  preview: { maxWidth: "100%", maxHeight: "500px", borderRadius: "8px", display: "block" },
  canvasOverlay: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 1 },
  svgOverlay: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 2 },
  removeBtn: { position: "absolute", top: "-12px", width: "28px", height: "28px", borderRadius: "50%", backgroundColor: "#ef4444", color: "white", zIndex: 100, cursor: "pointer" },
  marker: { position: "absolute", width: "20px", height: "20px", borderRadius: "50%", color: "white", fontSize: "10px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center", transform: "translate(-50%, -50%)", pointerEvents: "none", zIndex: 10 }
};

export default ImageUploader;