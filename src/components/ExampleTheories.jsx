import { useState, useEffect, useRef } from 'react';
import { ChevronRight, Eye } from 'lucide-react';

const EXAMPLES = [
  {
    topic: 'Taylor Swift',
    point: 'Taylor Swift has been embedded by {org} operatives since 2006 as a long-range cultural influence agent, using concert frequencies to mass-encode behavioral compliance.',
    org: 'CIA',
    level: 'TS/SCI',
    tag: '🎤 POP CULTURE',
  },
  {
    topic: 'Pineapple on Pizza',
    point: 'The pineapple-on-pizza controversy was engineered by Big Agriculture and the Bilderberg Group to distract global media cycles from the 2015 climate data anomalies — a textbook Operation Mockingbird event.',
    org: 'NSA',
    level: 'TOP SECRET',
    tag: '🍕 FOOD CONSPIRACY',
  },
  {
    topic: 'Spotify Wrapped',
    point: 'Spotify\'s annual "Wrapped" feature is a distributed psychological mapping exercise — the data is funneled to a DARPA behavioral prediction algorithm that models mass compliance thresholds.',
    org: 'DARPA',
    level: 'CLASSIFIED',
    tag: '🎵 TECH OPS',
  },
  {
    topic: 'Birds Aren\'t Real',
    point: 'Between 1959 and 1971, the U.S. government systematically replaced 12 billion birds with solar-powered surveillance drones. The "birds" we see today are sentient AI built from recovered Roswell technology.',
    org: 'NSA',
    level: 'EYES ONLY',
    tag: '🦅 WILDLIFE OPS',
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

export default function ExampleTheories({ onSelect }) {
  const [ref, visible] = useInView();
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveIdx(i => (i + 1) % EXAMPLES.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="mt-24">
      <div className={`text-center mb-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <span className="font-mono-tech text-xs text-red-500/70 border border-red-500/20 px-3 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
          📋 SAMPLE BRIEFS
        </span>
        <h2 className="font-oswald font-bold text-3xl sm:text-4xl text-foreground mt-3">
          Real theories. <span className="text-red-500">Real absurdity.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {EXAMPLES.map((ex, i) => (
          <div
            key={i}
            className={`rounded-xl border p-5 cursor-pointer transition-all duration-500 group ${
              activeIdx === i
                ? 'border-red-600/50 bg-gradient-to-br from-red-950/30 to-card/50 shadow-xl shadow-red-900/20 scale-[1.02]'
                : 'border-border/40 bg-card/30 hover:border-red-600/30'
            }`}
            style={{ opacity: visible ? 1 : 0, transform: visible ? (activeIdx === i ? 'scale(1.02)' : 'scale(1)') : 'translateY(20px)', transition: 'all 0.5s ease', transitionDelay: `${i * 80}ms` }}
            onClick={() => onSelect(ex.topic)}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-white" />
                </span>
                <span className="font-mono-tech text-xs text-red-400 font-bold">{ex.level}</span>
                <span className="font-mono-tech text-xs text-muted-foreground/50">// {ex.org}</span>
              </div>
              <span className="font-mono-tech text-xs text-muted-foreground/50">{ex.tag}</span>
            </div>
            {/* Title */}
            <h3 className="font-oswald font-bold text-lg text-foreground mb-2 group-hover:text-red-400 transition-colors">
              THE {ex.topic.toUpperCase()} CONSPIRACY
            </h3>
            {/* Excerpt */}
            <p className="font-typewriter text-sm text-muted-foreground leading-relaxed line-clamp-3">{ex.point}</p>
            {/* CTA */}
            <div className="flex items-center gap-2 mt-4 text-red-500/60 group-hover:text-red-500 transition-colors">
              <Eye className="w-3.5 h-3.5" />
              <span className="font-mono-tech text-xs">Generate full brief for this topic</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}