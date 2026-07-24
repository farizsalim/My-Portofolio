'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PageRefresh() {
  const router = useRouter();

  useEffect(() => {
    const handlePageShow = () => {
      // Refresh data ketika user kembali ke halaman (browser back/forward)
      router.refresh();
    };

    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, [router]);

  return null;
}
