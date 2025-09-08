import { create } from "zustand";

type GameState = {
  highScore: number;
  setHighScore: (score: number) => void;
};

export const useGameStore = create<GameState>((set) => ({
  highScore: 0,
  setHighScore: (score) =>
    set((state) => ({
      highScore: score > state.highScore ? score : state.highScore, // sirf highest rakhega
    })),
}));
