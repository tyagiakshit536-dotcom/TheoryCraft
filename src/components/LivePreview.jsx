import { useState, useEffect, useRef } from 'react';
import { generateTheory } from '@/lib/theoryEngine';

function TypewriterText({ text, speed = 18, className = '' }) {
  const [displayed, setDisplayed] = useState('');
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    const t = setInterval(() => setCursor(c => !c), 500);
    return () => clearInterval(t);
  }, []);

  return (
    <span className={className}>
      {displayed}
      <span className={`inline-block w-0.5 h-4 bg-red-500 ml-0.5 ${cursor ? 'opacity-100' : 'opacity-0'}`} />
    </span>
  );
}

export default function LivePreview({ topic }) {
  const [theory, setTheory] = useState(null);
  const [step, setStep] = useState(0);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!topic || topic.length < 2) {
      setTheory(null);
      setStep(0);
      return;
    }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const t = generateTheory(topic);
      setTheory(t);
      setStep(0);
      // Animate steps appearing
      [0, 1, 2, 3, 4].forEach((i) => {
        setTimeout(() => setStep(i + 1), i * 300 + 200);
      });
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [topic]);

  if (!topic || topic.length < 2) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-64 text-center px-6">
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-muted-foreground/20 flex items-center justify-center mb-4">
          <span className="text-2xl">🔍</span>
        </div>
        <p className="text-muted-foreground text-sm font-mono-tech">
          Type anything above to see your conspiracy unfold in real-time...
        </p>
      </div>
    );
  }

  if (!theory) return null;

  return (
    <div className="space-y-3 p-4 relative">
      {/* Classification header */}
      <div className="bg-red-600 text-white text-center py-1.5 rounded text-xs font-mono-tech font-bold tracking-widest fade-in-up">
        TOP SECRET // EYES ONLY
      </div>

      {/* Stamp */}
      {step >= 1 && (
        <div className="flex justify-end">
          <div className="border-2 border-red-600 px-3 py-1 text-red-600 font-oswald font-bold text-sm -rotate-3 stamp-animate">
            CLASSIFIED
          </div>
        </div>
      )}

      {/* Title preview */}
      {step >= 1 && (
        <div className="fade-in-up-delay-1">
          <p className="font-typewriter text-red-700 text-xs font-bold uppercase tracking-wide leading-tight">
            <TypewriterText
              text={`BRIEFING: THE ${topic.toUpperCase()} CONSPIRACY`}
              speed={12}
            />
          </p>
        </div>
      )}

      {/* Case number */}
      {step >= 2 && (
        <div className="fade-in-up-delay-2">
          <p className="font-mono-tech text-muted-foreground text-xs">
            CASE: {theory.caseNumber}
          </p>
        </div>
      )}

      {/* Theory points preview */}
      {theory.theoryPoints.slice(0, 3).map((point, i) => (
        step >= i + 2 && (
          <div
            key={i}
            className={`flex gap-2 items-start fade-in-up-delay-${i + 2}`}
            style={{ animationDelay: `${(i + 2) * 100}ms` }}
          >
            <span className="w-5 h-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
              {i + 1}
            </span>
            <p className="font-typewriter text-foreground/80 text-xs leading-relaxed line-clamp-2">
              {point.slice(0, 80)}...
            </p>
          </div>
        )
      ))}

      {/* Evidence preview */}
      {step >= 5 && (
        <div className="border-t border-border/30 pt-2 fade-in-up">
          <p className="font-mono-tech text-red-500/70 text-xs font-bold mb-1">EVIDENCE:</p>
          <div className="space-y-1">
            {theory.evidenceItems.slice(0, 2).map((ev, i) => (
              <p key={i} className="font-mono-tech text-muted-foreground text-xs line-clamp-1">
                ▶ {ev.slice(0, 65)}...
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Quote preview */}
      {step >= 5 && (
        <div className="border-l-2 border-red-600 pl-3 fade-in-up">
          <p className="font-typewriter text-muted-foreground text-xs italic line-clamp-2">
            {theory.footerQuote}
          </p>
        </div>
      )}

      <div className="text-center pt-2">
        <span className="text-xs text-muted-foreground font-mono-tech">
          Click <span className="text-red-500">Craft My Theory</span> for the full document →
        </span>
      </div>
    </div>
  );
}