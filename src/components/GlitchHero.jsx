import { useEffect, useState } from 'react';

const GLITCH_CHARS = '!@#$%^&*<>?/\\|[]{}ΔΩΨλφ∑∏░▒▓█';

function GlitchText({ text, triggerInterval = 5000 }) {
  const [displayed, setDisplayed] = useState(text);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const outer = setInterval(() => {
      setGlitching(true);
      let frame = 0;
      const maxFrames = 10;
      const inner = setInterval(() => {
        if (frame >= maxFrames) {
          clearInterval(inner);
          setDisplayed(text);
          setGlitching(false);
          return;
        }
        const scrambled = text.split('').map((ch, i) => {
          if (ch === ' ') return ' ';
          const chance = Math.random();
          if (chance < 0.3) return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
          return ch;
        }).join('');
        setDisplayed(scrambled);
        frame++;
      }, 50);
    }, triggerInterval);
    return () => clearInterval(outer);
  }, [text, triggerInterval]);

  return (
    <span className={glitching ? 'glitch-active inline-block' : 'inline-block'} style={{ color: 'inherit' }}>
      {displayed}
    </span>
  );
}

const TICKER_ITEMS = [
  'TAYLOR SWIFT CONTROLS WEATHER',
  'BIRDS ARE GOVERNMENT DRONES',
  'IKEA MANUALS CONTAIN CODES',
  '5G TOWERS EMIT COMPLIANCE WAVES',
  'SPOTIFY WRAPPED IS DARPA OPS',
  'PINEAPPLE PIZZA IS A PSYOP',
  'YOUR CAT REPORTS TO THE VOID',
  'MERCURY RETROGRADE IS SCHEDULED',
];

export function RedTicker() {
  return (
    <div className="w-full overflow-hidden bg-red-600 py-1.5 border-y border-red-500/50 relative">
      <div className="flex gap-12 ticker-scroll whitespace-nowrap">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span key={i} className="font-mono-tech text-xs text-white font-bold tracking-widest uppercase flex-shrink-0">
            ◆ {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export { GlitchText };