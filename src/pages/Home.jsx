import { useState, useEffect, useRef } from 'react';
import { Shield, Flame, ExternalLink, ChevronDown } from 'lucide-react';
import { generateTheory, decodeTheoryFromURL, saveToHistory } from '@/lib/theoryEngine';
import TheoryInput from '@/components/TheoryInput';
import LivePreview from '@/components/LivePreview';
import ResultDocument from '@/components/ResultDocument';
import TrendingTheories from '@/components/TrendingTheories';
import TheoryHistory from '@/components/TheoryHistory';
import ViralCounter from '@/components/ViralCounter';
import HowItWorks from '@/components/HowItWorks';
import FeaturesGrid from '@/components/FeaturesGrid';
import TestimonialsScroll from '@/components/TestimonialsScroll';
import StatsBar from '@/components/StatsBar';
import ExampleTheories from '@/components/ExampleTheories';
import DethaFooter from '@/components/DethaFooter';
import { RedTicker, GlitchText } from '@/components/GlitchHero';

// Floating red particles in background
function FloatingParticles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    left: Math.random() * 100,
    duration: Math.random() * 20 + 12,
    delay: Math.random() * 15,
    opacity: Math.random() * 0.3 + 0.1,
  }));
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full bg-red-500"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            bottom: '-20px',
            opacity: p.opacity,
            animation: `particle-float ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  );
}

// Animated radar/crosshair decoration
function RadarDeco({ className = '' }) {
  return (
    <div className={`relative w-32 h-32 ${className}`}>
      <div className="absolute inset-0 rounded-full border border-red-600/15 spin-slow" />
      <div className="absolute inset-4 rounded-full border border-red-600/10 spin-slow-rev" />
      <div className="absolute inset-8 rounded-full border border-red-600/20" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-red-500 heartbeat" />
      </div>
      {/* Cross hairs */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-red-600/20 -translate-y-1/2" />
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-red-600/20 -translate-x-1/2" />
    </div>
  );
}

// Scroll reveal wrapper
function Reveal({ children, delay = 0, className = '', direction = 'up' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const dirMap = { up: 'translateY(40px)', down: 'translateY(-40px)', left: 'translateX(-40px)', right: 'translateX(40px)' };
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : dirMap[direction],
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

// Animated "DECLASSIFIED" badge that flickers
function DeclassifiedBadge() {
  const [flicker, setFlicker] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setFlicker(true);
      setTimeout(() => setFlicker(false), 200);
    }, 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 bg-red-600/10 mb-5 transition-all ${flicker ? 'opacity-30' : 'opacity-100'}`}>
      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
      <span className="font-mono-tech text-xs text-red-400 font-bold uppercase tracking-widest">
        🔴 LIVE — THEORIES GENERATING NOW
      </span>
    </div>
  );
}

export default function Home() {
  const [inputTopic, setInputTopic] = useState('');
  const [theory, setTheory] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [view, setView] = useState('home');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('theory');
    if (encoded) {
      const decoded = decodeTheoryFromURL(encoded);
      if (decoded) handleGenerate(decoded.topic, decoded.seed);
    }
  }, []);

  async function handleGenerate(topic, seed = null) {
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 600));
    const t = generateTheory(topic, seed);
    saveToHistory(t);
    setTheory(t);
    setView('result');
    setIsGenerating(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCreateAnother() {
    setTheory(null);
    setView('home');
    setInputTopic('');
    const url = new URL(window.location.href);
    url.searchParams.delete('theory');
    window.history.replaceState({}, '', url);
  }

  function handleSelectTrending(topic) {
    setInputTopic(topic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <FloatingParticles />

      {/* Background ambient glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-red-600/6 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[400px] rounded-full bg-red-800/5 blur-3xl" />
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-red-900/4 blur-3xl" />
      </div>

      {/* Global scanline */}
      <div className="fixed inset-0 pointer-events-none z-1" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.012) 2px, rgba(0,0,0,0.012) 4px)',
      }} />

      <div className="relative z-10">
        {/* ── NAV ── */}
        <nav className="border-b border-border/50 px-6 py-4 sticky top-0 backdrop-blur-md bg-background/80 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-red-500 heartbeat" />
              <span className="font-oswald font-bold text-lg tracking-wider text-foreground">
                THEORY<span className="text-red-500">CRAFT</span>
              </span>
              <span className="hidden sm:inline font-mono-tech text-xs text-muted-foreground/60 border border-border px-2 py-0.5 rounded ml-1">
                CLASSIFIED
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden md:block font-mono-tech text-xs text-muted-foreground">
                A product by{' '}
                <a
                  href="https://detha.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-400 hover:text-red-300 font-bold transition-colors red-underline"
                >
                  Detha
                </a>
              </span>
              <Flame className="w-4 h-4 text-red-500 animate-pulse" />
            </div>
          </div>
        </nav>

        {/* ── RED TICKER ── */}
        <RedTicker />

        <main className="max-w-7xl mx-auto px-4 sm:px-6">
          {view === 'home' ? (
            <>
              {/* ── HERO ── */}
              <section className="pt-16 pb-10 text-center relative">
                {/* Radar decorations */}
                <RadarDeco className="absolute top-8 left-4 opacity-40 hidden lg:block" />
                <RadarDeco className="absolute top-8 right-4 opacity-40 hidden lg:block" />

                <div className="fade-in-up">
                  <DeclassifiedBadge />
                </div>

                <h1 className="font-oswald font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-foreground leading-tight mb-5 fade-in-up-delay-1">
                  Turn any topic into an<br />
                  <span className="gradient-text-animate">insane conspiracy theory</span><br />
                  in{' '}
                  <span className="text-red-500 red-glow-text inline-block shake-hover">
                    <GlitchText text="10 seconds" triggerInterval={6000} />
                  </span>
                </h1>

                <p className="font-mono-tech text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-4 fade-in-up-delay-2">
                  100% AI-generated classified intelligence briefs. Instantly shareable.<br className="hidden sm:block" />
                  Permanently reconstructible from your unique link.{' '}
                  <span className="text-red-400">No login. No database. No limits.</span>
                </p>

                <div className="fade-in-up-delay-3">
                  <ViralCounter />
                </div>

                {/* Scroll indicator */}
                <div className="hidden sm:flex flex-col items-center gap-1 mt-6 opacity-40">
                  <span className="font-mono-tech text-xs text-muted-foreground">scroll to explore</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground animate-bounce" />
                </div>
              </section>

              {/* ── MAIN INPUT + PREVIEW ── */}
              <section className="py-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <Reveal delay={0} direction="left">
                  <div className="relative">
                    {/* Glowing outline behind */}
                    <div className="absolute -inset-1 rounded-2xl bg-red-600/10 blur-xl opacity-60" />
                    <div className="relative bg-card/40 rounded-2xl border border-red-600/20 p-6 border-glow-anim">
                      <h2 className="font-oswald font-bold text-lg text-foreground mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        Enter Your Topic
                      </h2>
                      <p className="font-mono-tech text-xs text-muted-foreground mb-5">
                        Type anything — the more absurd, the better.
                      </p>
                      <TheoryInput onGenerate={handleGenerate} isGenerating={isGenerating} />
                      <InputTracker onTopicChange={setInputTopic} />
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={100} direction="right">
                  <div className="rounded-xl border border-red-600/20 bg-card/50 crt-border min-h-64 relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-8 bg-gradient-to-r from-red-900/20 via-red-800/10 to-red-900/20 border-b border-red-600/20 flex items-center px-3 gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-600/70 heartbeat" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-600/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-600/60" />
                      </div>
                      <span className="font-mono-tech text-xs text-muted-foreground/60 ml-2">
                        LIVE INTELLIGENCE PREVIEW
                      </span>
                    </div>
                    <div className="pt-10">
                      <LivePreview topic={inputTopic} />
                    </div>
                  </div>
                </Reveal>
              </section>

              {/* ── STATS BAR ── */}
              <Reveal delay={0}>
                <StatsBar />
              </Reveal>

              {/* ── HOW IT WORKS ── */}
              <HowItWorks />

              {/* ── EXAMPLE THEORIES ── */}
              <ExampleTheories onSelect={handleSelectTrending} />

              {/* ── FEATURES ── */}
              <FeaturesGrid />

              {/* ── TESTIMONIALS ── */}
              <TestimonialsScroll />

              {/* ── TRENDING ── */}
              <Reveal delay={0}>
                <TrendingTheories onSelect={handleSelectTrending} />
              </Reveal>

              {/* ── HISTORY ── */}
              <Reveal delay={0}>
                <TheoryHistory onRestore={(topic, seed) => handleGenerate(topic, seed)} />
              </Reveal>

              {/* ── DETHA PROMO BANNER ── */}
              <Reveal delay={0}>
                <section className="mt-20 rounded-2xl border border-red-600/20 bg-gradient-to-br from-red-950/40 via-card/50 to-card/30 p-8 sm:p-12 text-center relative overflow-hidden perspective-card">
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />
                  </div>
                  <span className="font-mono-tech text-xs text-red-500/70 border border-red-500/20 px-3 py-1.5 rounded-full uppercase tracking-widest mb-5 inline-block">
                    🏢 BUILT BY
                  </span>
                  <h2 className="font-oswald font-bold text-3xl sm:text-4xl text-foreground mb-3">
                    A product of{' '}
                    <a
                      href="https://detha.pages.dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-500 red-glow-text hover:text-red-400 transition-all font-bold underline underline-offset-4 decoration-red-500/40 hover:decoration-red-500"
                    >
                      Detha
                    </a>
                  </h2>
                  <p className="font-mono-tech text-sm text-muted-foreground max-w-xl mx-auto mb-6">
                    Detha builds fast, viral, zero-friction tools for the internet. Theory Craft is just the beginning. 
                    Click <a href="https://detha.pages.dev" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 font-bold transition-colors">Detha</a> to see what else we're cooking.
                  </p>
                  <a
                    href="https://detha.pages.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 craft-btn text-white font-oswald font-bold text-sm px-6 py-3 rounded-xl uppercase tracking-wider"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Detha
                  </a>
                </section>
              </Reveal>

              {/* ── CTA SECTION ── */}
              <Reveal delay={0}>
                <section className="mt-16 text-center py-16 relative">
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="w-96 h-96 rounded-full bg-red-600/5 blur-3xl" />
                  </div>
                  <div className="relative">
                    <p className="font-mono-tech text-xs text-red-500/70 uppercase tracking-widest mb-3">
                      Ready to expose the truth?
                    </p>
                    <h2 className="font-oswald font-bold text-3xl sm:text-5xl text-foreground mb-4">
                      The internet is waiting<br />
                      <span className="gradient-text-animate">for your theory.</span>
                    </h2>
                    <p className="font-mono-tech text-muted-foreground text-sm max-w-md mx-auto mb-8">
                      Join millions of truth-seekers. Generate your classified brief now.
                    </p>
                    <button
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="craft-btn text-white font-oswald font-bold text-lg px-10 py-4 rounded-xl uppercase tracking-wider zoom-in"
                    >
                      🔥 Craft My Theory — Free Forever
                    </button>
                    <p className="font-mono-tech text-xs text-muted-foreground/40 mt-4">
                      No login. No credit card. No conspiracy too absurd.
                    </p>
                  </div>
                </section>
              </Reveal>

              {/* ── FOOTER ── */}
              <DethaFooter />
            </>
          ) : (
            <>
              {/* ── RESULT VIEW ── */}
              <div className="max-w-3xl mx-auto py-8">
                {new URLSearchParams(window.location.search).get('theory') && (
                  <Reveal delay={0}>
                    <div className="mb-6 p-4 rounded-lg bg-red-600/10 border border-red-600/30 text-center">
                      <p className="font-mono-tech text-sm text-red-400 font-bold">🔴 LEAKED INTELLIGENCE BRIEF</p>
                      <p className="font-mono-tech text-xs text-muted-foreground mt-1">
                        Someone shared this classified document with you. Create your own →
                      </p>
                      <button
                        onClick={handleCreateAnother}
                        className="mt-2 craft-btn text-white font-oswald font-bold text-sm px-5 py-2 rounded-lg uppercase tracking-wide"
                      >
                        Craft Your Own Theory
                      </button>
                    </div>
                  </Reveal>
                )}
                <ResultDocument theory={theory} onCreateAnother={handleCreateAnother} />
              </div>

              <DethaFooter />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function InputTracker({ onTopicChange }) {
  useEffect(() => {
    function handleInput(e) {
      if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'text') {
        onTopicChange(e.target.value);
      }
    }
    document.addEventListener('input', handleInput);
    return () => document.removeEventListener('input', handleInput);
  }, [onTopicChange]);
  return null;
}