'use client';

import { create } from 'zustand';

let activeTimer;

const useAdminToastStore = create((set) => ({
  toast: null,
  show: (message, type = 'success') => {
    if (activeTimer) clearTimeout(activeTimer);
    set({ toast: { message, type } });
    activeTimer = setTimeout(() => set({ toast: null }), 3000);
  },
  clear: () => {
    if (activeTimer) clearTimeout(activeTimer);
    set({ toast: null });
  },
}));

export default useAdminToastStore;