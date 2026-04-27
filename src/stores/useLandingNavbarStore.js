'use client';

import { create } from 'zustand';

const useLandingNavbarStore = create((set) => ({
  scrolled: false,
  menuOpen: false,
  setScrolled: (scrolled) => set({ scrolled }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen })),
  closeMenu: () => set({ menuOpen: false }),
}));

export default useLandingNavbarStore;