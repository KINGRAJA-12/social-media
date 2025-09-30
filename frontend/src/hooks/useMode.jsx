import { create } from "zustand";

export const useMode = create((set, get) => ({
  mode: localStorage.getItem("mode") === "true" || false, // convert string to boolean
  lightModeStyle: {
    container: "bg-white text-black min-h-screen transition-colors duration-500",
    button: "bg-gray-200 text-black px-4 py-2 rounded shadow hover:bg-gray-300 transition-colors duration-300",
  },

  darkModeStyle: {
    container: "bg-gray-900 text-white min-h-screen transition-colors duration-500",
    button: "bg-gray-700 text-white px-4 py-2 rounded shadow hover:bg-gray-600 transition-colors duration-300",
  },

  changeMode: () => {
    const newMode = !get().mode;
    localStorage.setItem("mode", newMode);
    set({ mode: newMode });
  }
}));
