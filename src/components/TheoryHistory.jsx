import { useState, useEffect } from 'react';
import { getHistory } from '@/lib/theoryEngine';
import { Clock, ChevronRight, Trash2 } from 'lucide-react';

export default function TheoryHistory({ onRestore }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  function clearHistory() {
    localStorage.removeItem('tc_history');
    setHistory([]);
  }

  if (history.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-oswald font-bold text-lg text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-red-500" />
          Your Recent Theories
        </h3>
        <button
          onClick={clearHistory}
          className="text-xs text-muted-foreground/50 hover:text-red-500 font-mono-tech flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3 h-3" />
          Clear
        </button>
      </div>
      <div className="grid gap-2">
        {history.slice(0, 6).map((item, i) => (
          <button
            key={i}
            onClick={() => onRestore(item.topic, item.seed)}
            className="history-card rounded-lg px-4 py-3 text-left flex items-center justify-between group"
          >
            <div>
              <p className="font-oswald font-bold text-sm text-foreground/80 capitalize">{item.topic}</p>
              <p className="font-mono-tech text-xs text-muted-foreground mt-0.5">
                {new Date(item.createdAt).toLocaleDateString()}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-red-500 transition-colors" />
          </button>
        ))}
      </div>
    </div>
  );
}