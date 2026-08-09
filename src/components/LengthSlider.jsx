import { lengthToSlider, sliderToLength } from '../lib/passwordGenerator';

const PRESETS = [8, 16, 32, 64, 128];

export default function LengthSlider({ length, onChange }) {
  const sliderValue = lengthToSlider(length);

  return (
    <div>
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-slate-200">Password Length</label>
          <span className="bg-purple-600 text-white text-sm font-bold px-3 py-1 rounded-lg">
            {length}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={sliderValue}
          onChange={(e) => onChange(sliderToLength(Number(e.target.value)))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer accent-purple-500"
          style={{
            background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${sliderValue}%, #334155 ${sliderValue}%, #334155 100%)`,
          }}
        />
        <div className="relative mt-1 h-4">
          {[8, 16, 32, 64].map((val) => (
            <span
              key={val}
              className="absolute text-xs text-slate-500 -translate-x-1/2"
              style={{ left: `${lengthToSlider(val)}%` }}
            >
              {val}
            </span>
          ))}
          <span className="absolute right-0 text-xs text-slate-500">128</span>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap mt-4">
        {PRESETS.map((l) => (
          <button
            key={l}
            onClick={() => onChange(l)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              length === l
                ? 'bg-purple-600 text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
