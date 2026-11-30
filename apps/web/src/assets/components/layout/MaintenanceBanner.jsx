import { useEffect, useState } from 'react';
import { Wrench } from 'lucide-react';

// Shown only while the API answers 503 (e.g. the Render service is suspended
// or down for maintenance), so it appears and disappears by itself — no
// deploy needed to switch it off. A normal free-tier wake-up just holds the
// request open, it does not return 503, so sleeping does not trigger it.
const CHECK_EVERY_MS = 60_000;

export default function MaintenanceBanner() {
  const [down, setDown] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      try {
        const res = await fetch('/api/health', { cache: 'no-store', signal: AbortSignal.timeout(90_000) });
        if (!cancelled) setDown(res.status === 503);
      } catch {
        // Network error or timeout: not proof of an outage — leave as is.
      }
    };
    check();
    const id = setInterval(check, CHECK_EVERY_MS);
    return () => { cancelled = true; clearInterval(id); };
  }, []);

  if (!down) return null;
  return (
    <div role="status" className="bg-amber-100 border-b border-amber-300 text-amber-900 text-center text-xs sm:text-sm px-4 py-2.5">
      <span className="inline-flex items-center justify-center gap-2 flex-wrap">
        <Wrench size={16} className="shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-bold">We&apos;re doing maintenance.</strong>{' '}
          Sign-in and ordering will be back shortly — thank you for your patience.
        </span>
      </span>
    </div>
  );
}
