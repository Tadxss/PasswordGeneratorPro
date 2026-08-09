import { RefreshCw } from 'lucide-react';
import AdvancedOptions from './AdvancedOptions';
import LengthSlider from './LengthSlider';

export default function Controls({
  length,
  onLengthChange,
  options,
  onToggleOption,
  onToggleExcludeAmbiguous,
  quantity,
  onQuantityChange,
  onGenerate,
}) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-700 space-y-6">
      <LengthSlider length={length} onChange={onLengthChange} />

      <AdvancedOptions
        options={options}
        onToggleOption={onToggleOption}
        onToggleExcludeAmbiguous={onToggleExcludeAmbiguous}
        quantity={quantity}
        onQuantityChange={onQuantityChange}
      />

      <button
        onClick={onGenerate}
        className="w-full flex items-center justify-center gap-3 py-4 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold text-lg rounded-xl transition-all shadow-lg shadow-purple-900/40"
      >
        <RefreshCw className="w-5 h-5" />
        Generate {quantity > 1 ? `${quantity} Passwords` : 'Password'}
      </button>
    </div>
  );
}
