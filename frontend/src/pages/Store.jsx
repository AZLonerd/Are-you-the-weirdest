import { create } from 'zustand'

const useLifeStore = create((set) => ({
    lives: 5,
    streak: 0,
    points: 0, // new
    message: "",
    streakmessage: "Your life stayed the same",
    showquestionStats: false,
    checkresultbtn: true,

    loseLife: () => set((state) => {
        const newLives = Math.max(state.lives - 1, 0);
        return { lives: newLives };
    }),
    resetLives: () => set({ lives: 5 }),

    addPoints: (pts) => set((state) => ({ points: state.points + pts })),
    resetPoints: () => set({ points: 0 }),

    setMessage1: () => set({ message: "your answer is not within 3%" }),
    setMessage2: () => set({ message: "you guessed the percentage within range" }),
    setMessage3: () => set({ message: "you guessed the less picked option!" }),

    togglecheckresultbtn: () => set(state => ({ checkresultbtn: !state.checkresultbtn })),

    setStreak: () => set((state) => ({ streak: state.streak + 1 })),
    resetStreak: () => set({ streak: 0 }),
    toggleQuestionstats: () => set(state => ({ showquestionStats: !state.showquestionStats })),
    setstreakmessage: () => set({ streakmessage: "Life -1 " }),
    resetstreakmessage: () => set({ streakmessage: "Your life stayed the same" }),

    resetGame: () => set({ lives: 5, streak: 0, points: 0, message: "", streakmessage: "Your life stayed the same", checkresultbtn: true })
}));


export default useLifeStore

