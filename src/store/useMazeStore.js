import { create } from "zustand";

const useMazeStore = create((set) => ({
  // --- State ---
  image: null,
  imagePreview: null,
  algorithm: "dijkstra",
  heuristic: "manhattan",
  posStart: null,
  posEnd: null,
  status: "idle", // 'idle' | 'loading' | 'success' | 'error'
  solutionPath: [],
  visitedNodes: [],
  errorMessage: "",

  // --- Actions ---

  // העלאת תמונה ואיפוס מלא
  setImage: (file) => set({
    image: file, 
    imagePreview: URL.createObjectURL(file),
    posStart: null, 
    posEnd: null, 
    solutionPath: [], 
    visitedNodes: [],
    status: "idle", 
    errorMessage: ""
  }),

  setAlgorithm: (alg) => set({ algorithm: alg }),
  setHeuristic: (heur) => set({ heuristic: heur }),

  // בחירת נקודות - מאפס שגיאות ופתרון קודם בכל לחיצה חדשה
  setPoint: (x, y) => set((state) => {
    if (!state.posStart) return { posStart: { x, y }, errorMessage: "" };
    if (!state.posEnd) return { posEnd: { x, y }, errorMessage: "" };
    // אם כבר יש שתי נקודות, לחיצה שלישית מתחילה מחדש
    return { 
      posStart: { x, y }, 
      posEnd: null, 
      solutionPath: [], 
      visitedNodes: [], 
      status: "idle",
      errorMessage: "" 
    };
  }),

  setStatus: (status) => set({ status }),
  
  // הוספת נקודה לסריקה (אנימציה)
  addVisitedNode: (position) => set((state) => ({
    visitedNodes: [...state.visitedNodes, position]
  })),

  clearVisitedNodes: () => set({ visitedNodes: [] }),

  // הצלחה - שמירת הנתיב
  setSolution: (path) => set({
    solutionPath: path,
    status: "success",
    errorMessage: ""
  }),

  // שגיאה - עדכון הודעה וסטטוס
  setError: (msg) => set({ 
    errorMessage: msg, 
    status: "error",
    solutionPath: [],
    visitedNodes: [] 
  }),

  clearError: () => set({ errorMessage: "" }),
  
  // איפוס מלא (כולל מחיקת התמונה)
  reset: () => set({
    image: null, 
    imagePreview: null, 
    posStart: null, 
    posEnd: null,
    solutionPath: [], 
    visitedNodes: [], 
    status: "idle", 
    errorMessage: ""
  }),

  // פונקציית הניקוי עבור כפתור Try Again או Clear
  // מחזירה את הסטטוס ל-idle כדי להעלים את תיבת השגיאה/הצלחה
  clearSolution: () => {
    // 1. ניקוי ה-State של React/Zustand
    set({
      posStart: null,
      posEnd: null,
      solutionPath: [],
      status: "idle",
      errorMessage: ""
    });

    window.dispatchEvent(new CustomEvent('maze-clear-canvas'));
  },

}));

export default useMazeStore;