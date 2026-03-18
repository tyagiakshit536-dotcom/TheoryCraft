import { useEffect, useRef, useState } from 'react';
import { Lock, Zap, Globe, Download, Link2, Eye, RefreshCw, Cpu } from 'lucide-react';

const features = [
  { icon: Zap, title: 'Instant Generation', desc: 'Your classified brief is crafted in under a second. No waiting. No loading bars. Just pure conspiracy.' },
  { icon: Lock, title: 'No Login Required', desc: 'Zero accounts, zero tracking, zero friction. Just you, a topic, and the truth they don\'t want you to know.' },
  { icon: Link2, title: 'Permanent Magic Links', desc: 'Every theory gets a unique URL that reconstructs the exact same document forever. Share it once. It lives forever.' },
  { icon: Download, title: 'Download as PNG', desc: '1200×1600px high-res classified document ready for Twitter threads, Reddit posts, or TikTok screenshots.' },
  { icon: Globe, title: '100% Zero Database', desc: 'All data lives in the URL itself. No servers, no storage, no data. Infinitely scalable. Infinitely free.' },
  { icon: Eye, title: 'Seeded Consistency', desc: 'Same topic + same seed = same theory every time. Your shared link always shows the exact same document.' },
  { icon: RefreshCw, title: 'Regeneratable', desc: 'Don\'t like your theory? Regenerate with a new seed for a completely different intelligence brief. Infinite variations.' },
  { icon: Cpu, title: 'AI-Powered Absurdity', desc: 'Thousands of template combinations ensure every theory is uniquely unhinged, meme-worthy, and utterly convincing.' },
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

export default function FeaturesGrid() {
  const [ref, visible] = useInView();
  return (
    <section ref={ref} className="mt-24">
      <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <span className="font-mono-tech text-xs text-red-500/70 border border-red-500/20 px-3 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
          ⚡ FEATURES
        </span>
        <h2 className="font-oswald font-bold text-3xl sm:text-4xl text-foreground mt-3">
          Built for <span className="text-red-500">maximum virality</span>
        </h2>
        <p className="font-mono-tech text-muted-foreground text-sm max-w-xl mx-auto mt-3">
          Every feature is engineered to make your theory travel as far as possible, as fast as possible.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <div
              key={i}
              className="group rounded-xl border border-border/40 bg-card/40 p-5 hover:border-red-600/40 hover:bg-card/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-900/10"
              style={{ transitionDelay: visible ? `${i * 60}ms` : '0ms', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)' }}
            >
              <div className="w-9 h-9 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-3 group-hover:bg-red-600/20 group-hover:border-red-600/40 transition-all group-hover:scale-110">
                <Icon className="w-4 h-4 text-red-500" />
              </div>
              <h3 className="font-oswald font-bold text-sm text-foreground mb-1.5">{f.title}</h3>
              <p className="font-mono-tech text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}