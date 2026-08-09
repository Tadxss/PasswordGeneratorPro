export default function HowItWorks() {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-700">
      <h2 className="text-lg font-semibold text-white mb-4">How It Works</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-slate-300">
        <div>
          <h3 className="font-semibold text-slate-200 mb-2">Cryptographically Secure</h3>
          <p className="text-sm text-slate-400">
            Uses the browser built-in crypto.getRandomValues() API — the same standard used by
            security professionals. Never Math.random().
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-200 mb-2">100% Client-Side</h3>
          <p className="text-sm text-slate-400">
            All passwords are generated in your browser. Nothing is sent to any server. Your
            passwords never leave your device.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-200 mb-2">Guaranteed Complexity</h3>
          <p className="text-sm text-slate-400">
            At least one character from each selected category is always included, then the result
            is shuffled using Fisher-Yates for uniform randomness.
          </p>
        </div>
      </div>
    </div>
  );
}
