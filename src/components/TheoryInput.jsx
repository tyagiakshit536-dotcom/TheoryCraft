import { useState, useRef, useEffect } from 'react';
import { Zap, Shuffle } from 'lucide-react';
import { TRENDING_THEORIES } from '@/lib/theoryEngine';

const SUGGESTIONS = [
  "pineapple on pizza",
  "Taylor Swift",
  "why cats stare at walls",
  "birds aren't real",
  "the moon",
  "5G towers",
  "IKEA furniture",
  "Spotify Wrapped",
  "Stanley cups",
  "avocado toast",
];

export default function TheoryInput({ onGenerate, isGenerating }) {
  const [topic, setTopic] = useState('');
  const [placeholder, setPlaceholder] = useState('');
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const inputRef = useRef(null);

  // Animated placeholder
  useEffect(() => {
    const current = SUGGESTIONS[placeholderIdx % SUGGESTIONS.length];
    if (charIdx < current.length) {
      const t = setTimeout(() => {
        setPlaceholder(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      }, 60);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setCharIdx(0);
        setPlaceholderIdx(i => i + 1);
        setPlaceholder('');
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [charIdx, placeholderIdx]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!topic.trim() || isGenerating) return;
    onGenerate(topic.trim());
  }

  function handleSuggestion(t) {
    setTopic(t);
    inputRef.current?.focus();
  }

  function handleRandom() {
    const random = TRENDING_THEORIES[Math.floor(Math.random() * TRENDING_THEORIES.length)];
    setTopic(random.topic);
    inputRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative mb-4">
        <input
          ref={inputRef}
          type="text"
          value={topic}
          onChange={e => setTopic(e.target.value)}
          placeholder={placeholder || 'Enter any topic...'}
          disabled={isGenerating}
          maxLength={120}
          className="theory-input w-full px-6 py-5 rounded-xl text-lg text-foreground font-mono-tech placeholder:text-muted-foreground/50 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        {topic && (
          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-mono-tech">
            {topic.length}/120
          </span>
        )}
      </div>

      {/* Suggestions */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        {SUGGESTIONS.slice(0, 6).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => handleSuggestion(s)}
            className="tag-pill text-xs px-3 py-1.5 rounded-full font-mono-tech"
          >
            {s}
          </button>
        ))}
        <button
          type="button"
          onClick={handleRandom}
          className="tag-pill text-xs px-3 py-1.5 rounded-full font-mono-tech flex items-center gap-1"
        >
          <Shuffle className="w-3 h-3" />
          random
        </button>
      </div>

      {/* CTA Button */}
      <button
        type="submit"
        disabled={!topic.trim() || isGenerating}
        className="craft-btn w-full py-5 rounded-xl text-white font-oswald text-xl font-bold tracking-wider uppercase disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none pulse-glow flex items-center justify-center gap-3"
      >
        {isGenerating ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Crafting Intelligence Brief...</span>
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            <span>Craft My Theory</span>
          </>
        )}
      </button>
    </form>
  );
}