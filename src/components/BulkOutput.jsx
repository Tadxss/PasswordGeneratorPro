import { Check, Copy, Download } from 'lucide-react';

export default function BulkOutput({ passwords, bulkCopied, onCopy, onDownload }) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">{passwords.length} Generated Passwords</h2>
        <button
          onClick={onDownload}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm font-medium transition-all"
        >
          <Download className="w-4 h-4" />
          Download .txt
        </button>
      </div>
      <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
        {passwords.map((pwd, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-3 bg-slate-900 rounded-xl px-4 py-3 border border-slate-700"
          >
            <span className="font-mono text-sm text-slate-200 break-all text-left flex-1">
              {pwd}
            </span>
            <button
              onClick={() => onCopy(pwd, i)}
              className={`flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                bulkCopied === i
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
              }`}
            >
              {bulkCopied === i ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {bulkCopied === i ? 'Copied' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
