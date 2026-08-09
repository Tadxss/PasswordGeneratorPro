import { History, Lock } from 'lucide-react';

export default function Header({ showHistory, historyCount, onToggleHistory }) {
  return (
    <header className="bg-slate-950 border-b border-slate-800 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Lock className="w-7 h-7 text-purple-400" />
          <div className="text-left">
            <h1 className="text-xl font-bold text-white leading-tight">Free Password Generator</h1>
            <p className="text-xs text-slate-400">
              Cryptographically secure — runs 100% in your browser
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleHistory}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              showHistory
                ? 'bg-purple-600 text-white'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="hidden sm:inline">History</span>
            {historyCount > 0 && (
              <span className="bg-purple-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {historyCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
