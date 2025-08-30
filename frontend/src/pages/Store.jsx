import { create } from 'zustand'

const useLifeStore = create((set) => ({
    lives: 5,
    streak: 0,
    message: "default message",

    loseLife: () => set((state) => ({ lives: Math.max(state.lives - 1, 0) })),
    resetLives: () => set({ lives: 5 }),

    setMessage1: () => set({ message: "your answer is not within 3%" }),
    setMessage2: () => set({ message: "you guessed the percentage within range" }),
    setMessage3: () => set({ message: "you guessed the less picked option!" }),



    setStreak: () => set((state) => ({ streak: state.streak + 1 })),
    resetStreak: () => set({ streak: 0 }) // optional helper
}))

export default useLifeStore

