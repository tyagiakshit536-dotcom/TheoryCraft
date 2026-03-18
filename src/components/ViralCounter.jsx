import { useState, useEffect, useRef } from 'react';
import { getCounter } from '@/lib/theoryEngine';

function AnimatedNumber({ target }) {
  const [displayed, setDisplayed] = useState(target - 50);
  const rafRef = useRef(null);

  useEffect(() => {
    const start = target - Math.floor(Math.random() * 200 + 100);
    const duration = 1500;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.floor(start + (target - start) * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(update);
      }
    }

    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target]);

  return <span>{displayed.toLocaleString()}</span>;
}

export default function ViralCounter() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    setCount(getCounter());
    // Increment by small random amounts every few seconds for "live" feel
    const interval = setInterval(() => {
      setCount(c => c + Math.floor(Math.random() * 3) + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!count) return null;

  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-600/20 bg-red-600/5">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="font-mono-tech text-sm text-muted-foreground">
          <span className="text-red-400 font-bold">
            {count ? <AnimatedNumber target={count} /> : '...'}
          </span>
          {' '}theories crafted today
        </span>
      </div>
    </div>
  );
}