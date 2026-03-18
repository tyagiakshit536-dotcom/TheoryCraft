import { TrendingUp } from 'lucide-react';
import { TRENDING_THEORIES } from '@/lib/theoryEngine';

export default function TrendingTheories({ onSelect }) {
  return (
    <div className="mt-16">
      <h3 className="font-oswald font-bold text-lg text-muted-foreground uppercase tracking-wider flex items-center gap-2 mb-5 justify-center">
        <TrendingUp className="w-4 h-4 text-red-500" />
        Trending Theories
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {TRENDING_THEORIES.map((t, i) => (
          <button
            key={i}
            onClick={() => onSelect(t.topic)}
            className="trending-card rounded-lg px-4 py-3 text-left"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start gap-2">
              <span className="font-mono-tech text-red-600/50 text-xs mt-1 font-bold">
                #{String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="font-oswald text-sm text-foreground/80 font-bold">{t.label}</p>
                <p className="font-mono-tech text-xs text-muted-foreground mt-0.5">{t.topic}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}