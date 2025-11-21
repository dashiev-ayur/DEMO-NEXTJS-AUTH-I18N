import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Language = 'ru' | 'en';

type Lng = {
  lng: Language;
}

type LngActions = {
  setLng: (lng: Language) => void;
}

type LngStore = Lng & LngActions;

const useLng = create<LngStore>()(
  persist(
    (set): LngStore => ({
      lng: 'ru',
      setLng: (lng: Language) => set({ lng }),
    }),
    {
      name: 'lng',
      storage: {
        getItem: (name) => {
          const item = localStorage.getItem(name);
          return item ? JSON.parse(item) : null;
        },
        setItem: (name, value) => {
          localStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: (name) => {
          localStorage.removeItem(name);
        },
      },
    }
  )
);

export default useLng;
