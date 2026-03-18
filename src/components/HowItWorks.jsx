import { useEffect, useRef, useState } from 'react';
import { Type, Zap, FileText, Share2 } from 'lucide-react';

const steps = [
  {
    icon: Type,
    num: '01',
    title: 'Enter Any Topic',
    desc: 'Type literally anything — "Taylor Swift", "pineapple on pizza", "why my WiFi dies at 2am". Our engine handles the rest.',
    color: 'from-red-600/20 to-red-800/5',
    border: 'border-red-600/30',
  },
  {
    icon: Zap,
    num: '02',
    title: 'AI Crafts the Brief',
    desc: 'In under a second, our classified intelligence engine generates a 5-point conspiracy theory with fake evidence and whistleblower quotes.',
    color: 'from-orange-600/15 to-red-800/5',
    border: 'border-orange-600/25',
  },
  {
    icon: FileText,
    num: '03',
    title: 'Get Your Document',
    desc: 'Download a pixel-perfect 1200×1600 PNG that looks like a real WikiLeaks drop. Red stamps, redacted bars, barcodes included.',
    color: 'from-rose-600/15 to-red-800/5',
    border: 'border-rose-600/25',
  },
  {
    icon: Share2,
    num: '04',
    title: 'Share & Go Viral',
    desc: 'Every theory gets a permanent magic link. Anyone who opens it sees your exact document. Tweet it. Post it. Watch the chaos unfold.',
    color: 'from-red-700/20 to-red-900/5',
    border: 'border-red-700/30',
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

export default function HowItWorks() {
  const [ref, visible] = useInView();
  return (
    <section ref={ref} className="mt-24 mb-16">
      <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <span className="font-mono-tech text-xs text-red-500/70 border border-red-500/20 px-3 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
          🛠 HOW IT WORKS
        </span>
        <h2 className="font-oswald font-bold text-3xl sm:text-4xl text-foreground mt-3">
          From topic to <span className="text-red-500">conspiracy</span> in 4 steps
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div
              key={i}
              className={`relative rounded-xl border ${step.border} bg-gradient-to-br ${step.color} p-6 transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:shadow-red-900/20 group`}
              style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)' }}
            >
              {/* Step number watermark */}
              <span className="absolute top-4 right-4 font-oswald font-bold text-5xl text-red-600/10 select-none group-hover:text-red-600/20 transition-colors">
                {step.num}
              </span>
              <div className="w-10 h-10 rounded-lg bg-red-600/15 border border-red-600/30 flex items-center justify-center mb-4 group-hover:bg-red-600/25 transition-colors">
                <Icon className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="font-oswald font-bold text-lg text-foreground mb-2">{step.title}</h3>
              <p className="font-mono-tech text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
              {/* Connector line (not last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-px bg-gradient-to-r from-red-600/40 to-transparent z-10" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}