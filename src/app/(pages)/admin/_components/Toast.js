'use client';

import useAdminToastStore from '@/stores/useAdminToastStore';

export default function Toast() {
  const toast = useAdminToastStore((state) => state.toast);
  const message = toast?.message;
  const type = toast?.type;

  if (!message) return null;
  const tone =
    type === 'error'
      ? 'border-rose-400/35 bg-[#301018] text-rose-200'
      : 'border-emerald-400/35 bg-[#0C2519] text-emerald-200';

  return (
    <div
      className={`fixed bottom-5 right-5 z-[9999] inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold shadow-[0_18px_40px_rgba(0,0,0,0.5)] ${tone}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}

export function useToast() {
  const show = useAdminToastStore((state) => state.show);
  const clear = useAdminToastStore((state) => state.clear);
  const toast = useAdminToastStore((state) => state.toast);
  return { toast, show, clear };
}
