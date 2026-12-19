import { useEffect } from 'react';

export default function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const prevBody = document.body.style.overflow;
    const prevHtml = html.style.overflow;
    const hadStopped = html.classList.contains('lenis-stopped');
    document.body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';
    html.classList.add('lenis-stopped');
    return () => {
      document.body.style.overflow = prevBody;
      html.style.overflow = prevHtml;
      if (!hadStopped) html.classList.remove('lenis-stopped');
    };
  }, [locked]);
}
