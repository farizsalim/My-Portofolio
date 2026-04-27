'use client';

import useAdminToastStore from '@/stores/useAdminToastStore';

export default function Toast() {
  const toast = useAdminToastStore((state) => state.toast);
  const message = toast?.message;
  const type = toast?.type;

  if (!message) return null;
  return <div className={`adm-toast ${type}`}>{message}</div>;
}

export function useToast() {
  const show = useAdminToastStore((state) => state.show);
  const clear = useAdminToastStore((state) => state.clear);
  const toast = useAdminToastStore((state) => state.toast);
  return { toast, show, clear };
}
