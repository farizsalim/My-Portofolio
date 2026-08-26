'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useLandingLanguageStore = create(
  persist(
    (set) => ({
      lang: 'id',
      setLang: (lang) => set({ lang }),
      toggleLang: () => set((state) => ({ lang: state.lang === 'id' ? 'en' : 'id' })),
    }),
    {
      name: 'landing-language',
      storage: createJSONStorage(() => {
        // Only use localStorage on client-side
        if (typeof window !== 'undefined') {
          return localStorage;
        }
        // Fallback for server-side (e.g., during build)
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
      partialize: (state) => ({ lang: state.lang }),
    }
  )
);

export default useLandingLanguageStore;