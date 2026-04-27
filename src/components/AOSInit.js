'use client';

import { useEffect } from 'react';
import 'aos/dist/aos.css';

export default function AOSInit() {
  useEffect(() => {
    import('aos').then((AOS) => {
      AOS.default.init({ duration: 700, once: true, offset: 50 });
    });
  }, []);

  return null;
}
