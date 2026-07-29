'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PageRefresh() {
  const router = useRouter();

  useEffect(() => {
    const handlePageShow = (event) => {
      // Jika halaman dipulihkan dari bfcache (Back/Forward),
      // jangan paksa refresh agar konten lama tetap tampil stabil.
      if (event.persisted) return;

      // Untuk navigasi normal, refresh tetap dipakai agar data terbaru masuk.
      router.refresh();
    };

    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, [router]);

  return null;
}
