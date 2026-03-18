import { useEffect, useRef, useState } from 'react';

const TESTIMONIALS = [
  { handle: '@conspiracymike_real', text: 'I sent this to my entire family WhatsApp group and now no one is speaking to me. 10/10 🔥', avatar: '🧢' },
  { handle: '@theXfiles_fan', text: 'This is literally more convincing than actual news. I\'m scared and entertained simultaneously.', avatar: '👽' },
  { handle: '@reddit_throwaway_99', text: 'Posted my Taylor Swift theory on r/conspiracy and got 14k upvotes before mods deleted it lmao', avatar: '🐸' },
  { handle: '@CryptoAnon247', text: 'My Spotify Wrapped theory got shared by three different conspiracy TikTok accounts. Theory Craft goes crazy.', avatar: '🎭' },
  { handle: '@DankMemeArchive', text: 'The "birds aren\'t real" brief I generated is hanging on my wall in a frame. Unironically.', avatar: '🦜' },
  { handle: '@NightOwlStan', text: 'Used this to win an argument with my uncle at Thanksgiving. He\'s now a believer. Sorry uncle Kevin.', avatar: '🦉' },
  { handle: '@MemeLord5000', text: 'The CLASSIFIED stamp hits different at 3am when you can\'t sleep and start questioning everything.', avatar: '🌙' },
  { handle: '@TruthSeeker_X', text: 'My "pineapple on pizza is CIA" theory now has its own subreddit. Theory Craft is dangerous (in a good way).', avatar: '🍕' },
  { handle: '@viralqueen_lana', text: 'Sent a custom brief to my ex as a "breakup explanation." It slapped. No notes.', avatar: '💅' },
  { handle: '@hackernews_lurk', text: 'The technical implementation is chef\'s kiss. URL-encoded theories that reconstruct perfectly? Elegant.', avatar: '💻' },
];

export default function TestimonialsScroll() {
  const track1 = useRef(null);
  const track2 = useRef(null);
  const [ref, setRef] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    obs.observe(ref);
    return () => obs.disconnect();
  }, [ref]);

  const half = Math.ceil(TESTIMONIALS.length / 2);
  const row1 = TESTIMONIALS.slice(0, half);
  const row2 = TESTIMONIALS.slice(half);

  return (
    <section ref={setRef} className="mt-24 overflow-hidden">
      <div className={`text-center mb-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <span className="font-mono-tech text-xs text-red-500/70 border border-red-500/20 px-3 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
          💬 BELIEVERS SPEAK
        </span>
        <h2 className="font-oswald font-bold text-3xl sm:text-4xl text-foreground mt-3">
          They said it was <span className="text-red-500">just a joke.</span>
        </h2>
        <p className="font-mono-tech text-muted-foreground text-sm max-w-md mx-auto mt-2">Then they shared it anyway.</p>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="relative mb-4">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <div ref={track1} className="flex gap-4 testimonial-scroll-left">
          {[...row1, ...row1].map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <div ref={track2} className="flex gap-4 testimonial-scroll-right">
          {[...row2, ...row2].map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ handle, text, avatar }) {
  return (
    <div className="flex-shrink-0 w-72 rounded-xl border border-border/40 bg-card/50 p-4 hover:border-red-600/30 hover:bg-card/80 transition-all group">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center text-sm">
          {avatar}
        </div>
        <span className="font-mono-tech text-xs text-red-400/80">{handle}</span>
      </div>
      <p className="font-typewriter text-sm text-foreground/80 leading-relaxed">"{text}"</p>
    </div>
  );
}