'use client';

import { useState } from 'react';
import { useToast } from './Toast';

export default function SeedButton() {
  const [loading, setLoading] = useState(false);
  const { show } = useToast();

  const seed = async () => {
    setLoading(true);
    const res = await fetch('/api/portfolio/seed', { method: 'POST' });
    const data = await res.json();
    setLoading(false);
    show(data.message || data.error || 'Done', res.ok ? 'success' : 'error');
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#5EEAD4] to-[#60A5FA] px-4 py-2.5 text-sm font-semibold text-[#020617] shadow-lg shadow-cyan-950/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={seed}
        disabled={loading}
      >
        <i className="fas fa-database text-xs" />
        {loading ? 'Seeding...' : 'Bootstrap Default Data'}
      </button>
    </div>
  );
}
