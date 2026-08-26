'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useAdminShellStore = create(
  persist(
    (set) => ({
      isMobileOpen: false,
      isCollapsed: false,
      openMobileMenu: () => set({ isMobileOpen: true }),
      closeMobileMenu: () => set({ isMobileOpen: false }),
      toggleDesktopSidebar: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
    }),
    {
      name: 'admin-shell-ui',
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
      partialize: (state) => ({ isCollapsed: state.isCollapsed }),
    }
  )
);

export default useAdminShellStore;