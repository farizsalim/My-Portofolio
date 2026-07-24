'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useLandingLanguageStore = create(
  persist(
    (set) => ({
      lang: 'id',
      setLang: (lang) => set({ lang }),
      toggleLang: () => set((state) => ({ lang: state.lang === 'id' ? 'en' : 'id' })),
    }),
    {
      name: 'landing-language',
      partialize: (state) => ({ lang: state.lang }),
    }
  )
);

export default useLandingLanguageStore;