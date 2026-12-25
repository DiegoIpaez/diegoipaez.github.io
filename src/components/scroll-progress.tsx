'use client';

import { useEffect } from 'react';

export default function ScrollProgress() {
  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        '--progress',
        String(max > 0 ? window.scrollY / max : 0)
      );
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-(--z-header) h-0.5 origin-left scale-x-(--progress) bg-primary"
    />
  );
}
