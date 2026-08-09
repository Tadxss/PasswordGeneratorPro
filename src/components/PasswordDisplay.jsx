import { Check, Copy, Eye, EyeOff, Shield, ShieldAlert, ShieldCheck, ShieldX } from 'lucide-react';

const STRENGTH_META = {
  weak: { label: 'Weak', color: 'text-red-400', bg: 'bg-red-500', bars: 1, Icon: ShieldX },
  fair: {
    label: 'Fair',
    color: 'text-orange-400',
    bg: 'bg-orange-500',
    bars: 2,
    Icon: ShieldAlert,
  },
  strong: { label: 'Strong', color: 'text-yellow-400', bg: 'bg-yellow-500', bars: 3, Icon: Shield },
  'very-strong': {
    label: 'Very Strong',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500',
    bars: 4,
    Icon: ShieldCheck,
  },
};

export default function PasswordDisplay({
  password,
  bulkCount,
  strength,
  showPassword,
  onToggleShowPassword,
  copied,
  onCopy,
  entropyBits,
  charsetSize,
  length,
}) {
  const meta = strength ? STRENGTH_META[strength.level] : null;

  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-700">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate-400">Generated Password</span>
        {meta && (
          <div className={`flex items-center gap-1.5 text-sm font-semibold ${meta.color}`}>
            <meta.Icon className="w-4 h-4" />
            {meta.label}
          </div>
        )}
      </div>

      <div className="relative bg-slate-900 rounded-xl px-4 py-4 mb-4 border border-slate-700 min-h-[64px] flex items-center">
        {password ? (
          <span
            className={`font-mono text-lg break-all text-left flex-1 ${
              showPassword ? 'text-white' : 'blur-sm select-none'
            }`}
          >
            {password}
          </span>
        ) : (
          <span className="text-slate-500 text-sm italic flex-1 text-left">
            {bulkCount > 0
              ? `${bulkCount} passwords generated — see below`
              : 'Click "Generate" to create a password'}
          </span>
        )}
        <div className="flex items-center gap-2 ml-3 flex-shrink-0">
          {password && (
            <button
              onClick={onToggleShowPassword}
              className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-all"
              title={showPassword ? 'Hide' : 'Show'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          )}
          <button
            onClick={onCopy}
            disabled={!password}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-40 disabled:cursor-not-allowed'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {meta && (
        <div className="flex gap-1.5 mb-4">
          {[1, 2, 3, 4].map((bar) => (
            <div
              key={bar}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                bar <= meta.bars ? meta.bg : 'bg-slate-700'
              }`}
            />
          ))}
        </div>
      )}

      {entropyBits > 0 && (
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Entropy: <span className="text-slate-300 font-medium">{entropyBits} bits</span>
          </span>
          <span>
            Charset size: <span className="text-slate-300 font-medium">{charsetSize} chars</span>
          </span>
          <span>
            Length: <span className="text-slate-300 font-medium">{length}</span>
          </span>
        </div>
      )}
    </div>
  );
}
