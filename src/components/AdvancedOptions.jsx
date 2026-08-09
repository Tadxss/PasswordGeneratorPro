import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const CHAR_TYPES = [
  { key: 'uppercase', label: 'Uppercase', example: 'A-Z' },
  { key: 'lowercase', label: 'Lowercase', example: 'a-z' },
  { key: 'numbers', label: 'Numbers', example: '0-9' },
  { key: 'symbols', label: 'Symbols', example: '!@#$' },
];

const QUANTITIES = [1, 5, 10, 20, 50];

export default function AdvancedOptions({
  options,
  onToggleOption,
  onToggleExcludeAmbiguous,
  quantity,
  onQuantityChange,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-xl border border-slate-600 overflow-hidden transition-all">
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-700/50 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-all"
      >
        <span>Advanced Options</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-4 space-y-5 border-t border-slate-600">
          <div>
            <label className="text-sm font-semibold text-slate-200 block mb-3">
              Character Types
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CHAR_TYPES.map(({ key, label, example }) => (
                <button
                  key={key}
                  onClick={() => onToggleOption(key)}
                  className={`flex flex-col items-center gap-1 py-3 px-2 rounded-xl border-2 transition-all font-medium text-sm ${
                    options[key]
                      ? 'border-purple-500 bg-purple-500/10 text-purple-300'
                      : 'border-slate-600 bg-slate-700/50 text-slate-500 hover:border-slate-500'
                  }`}
                >
                  <span>{label}</span>
                  <span className="font-mono text-xs opacity-70">{example}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-200 block mb-3">Extra Options</label>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={onToggleExcludeAmbiguous}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                  options.excludeAmbiguous
                    ? 'border-purple-500 bg-purple-500/10 text-purple-300'
                    : 'border-slate-600 bg-slate-700/50 text-slate-500 hover:border-slate-500'
                }`}
              >
                <Check
                  className={`w-4 h-4 ${options.excludeAmbiguous ? 'opacity-100' : 'opacity-0'}`}
                />
                Exclude Ambiguous (0, O, l, 1, I)
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-200 block mb-2">Quantity</label>
            <div className="flex items-center gap-2">
              {QUANTITIES.map((q) => (
                <button
                  key={q}
                  onClick={() => onQuantityChange(q)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    quantity === q
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
