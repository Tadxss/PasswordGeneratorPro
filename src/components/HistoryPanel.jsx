import { Trash2 } from 'lucide-react';

export default function HistoryPanel({ history, onClear, onUseEntry }) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Password History</h2>
        <button
          onClick={onClear}
          className="flex items-center gap-2 px-3 py-1.5 bg-red-900/40 hover:bg-red-900/60 text-red-400 rounded-lg text-sm font-medium transition-all"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
      </div>
      {history.length === 0 ? (
        <p className="text-slate-500 text-center py-8 text-sm">No passwords generated yet</p>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
          {history.map((entry, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-3 bg-slate-900 rounded-xl px-4 py-3 border border-slate-700"
            >
              <div className="flex-1 text-left overflow-hidden">
                <span className="font-mono text-sm text-slate-200 block truncate">
                  {entry.password}
                </span>
                <span className="text-xs text-slate-500">
                  {entry.timestamp} · {entry.length} chars
                </span>
              </div>
              <button
                onClick={() => onUseEntry(entry)}
                className="flex-shrink-0 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-xs font-medium transition-all"
              >
                Use
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
