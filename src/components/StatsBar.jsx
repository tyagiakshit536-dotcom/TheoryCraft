import { useEffect, useRef, useState } from 'react';

function AnimCount({ to, suffix = '', prefix = '' }) {
  const [val, setVal] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();
    function tick(now) {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.floor(eased * to));
      if (p < 1) requestAnimationFrame(tick);
      else setVal(to);
    }
    requestAnimationFrame(tick);
  }, [visible, to]);

  return (
    <span ref={ref}>
      {prefix}{val.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { label: 'Theories Crafted', value: 12847392, suffix: '+' },
  { label: 'Countries Reached', value: 194, suffix: '' },
  { label: 'Viral Shares', value: 3200000, suffix: '+' },
  { label: 'Average Craft Time', value: 0, custom: '<1s', label2: 'seconds per theory' },
];

export default function StatsBar() {
  const [ref, setRef] = useState(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    obs.observe(ref);
    return () => obs.disconnect();
  }, [ref]);

  return (
    <section ref={setRef} className="mt-20">
      <div className="rounded-2xl border border-red-600/20 bg-gradient-to-br from-red-950/30 via-card/50 to-card/30 p-8 sm:p-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-red-800/5 rounded-full blur-2xl" />
        </div>
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div
              key={i}
              className="text-center"
              style={{ transition: 'all 0.7s ease', transitionDelay: `${i * 100}ms`, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}
            >
              <div className="font-oswald font-bold text-3xl sm:text-4xl text-red-500 mb-1">
                {s.custom ? s.custom : <AnimCount to={s.value} suffix={s.suffix} />}
              </div>
              <div className="font-mono-tech text-xs text-muted-foreground uppercase tracking-wide">{s.label2 || s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}