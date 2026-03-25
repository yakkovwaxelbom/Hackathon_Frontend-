import { create } from "zustand";

const useMazeStore = create((set) => ({
  image: null,
  imagePreview: null,
  algorithm: "dijkstra",
  heuristic: "manhattan",
  posStart: null,
  posEnd: null,
  status: "idle",
  solutionPath: [],
  visitedNodes: [],
  errorMessage: "",

  setImage: (file) =>
    set({
      image: file,
      imagePreview: URL.createObjectURL(file),
      posStart: null,
      posEnd: null,
      solutionPath: [],
      visitedNodes: [],
      status: "idle",
      errorMessage: "",
    }),

  setAlgorithm: (alg) => set({ algorithm: alg }),
  setHeuristic: (heur) => set({ heuristic: heur }),

  setPoint: (x, y) =>
    set((state) => {
      if (!state.posStart) return { posStart: { x, y }, errorMessage: "" };
      if (!state.posEnd) return { posEnd: { x, y }, errorMessage: "" };
      return { posStart: { x, y }, posEnd: null, solutionPath: [], visitedNodes: [], errorMessage: "" };
    }),

  setStatus: (status) => set({ status }),

  addVisitedNode: (position) =>
    set((state) => ({
      visitedNodes: [...state.visitedNodes, position],
    })),

  clearVisitedNodes: () => set({ visitedNodes: [] }),

  setSolution: (path) =>
    set({
      solutionPath: path,
      status: "success",
      errorMessage: "",
    }),

  setError: (msg) =>
    set({
      errorMessage: msg,
      status: "error",
      solutionPath: [],
      visitedNodes: [],
    }),

  clearError: () => set({ errorMessage: "" }),

  reset: () =>
    set({
      image: null,
      imagePreview: null,
      posStart: null,
      posEnd: null,
      solutionPath: [],
      visitedNodes: [],
      status: "idle",
      errorMessage: "",
    }),

  clearSolution: () =>
    set({
      posStart: null,
      posEnd: null,
      solutionPath: [],
      visitedNodes: [],
      status: "idle",
      errorMessage: "",
    }),
}));

export default useMazeStore;