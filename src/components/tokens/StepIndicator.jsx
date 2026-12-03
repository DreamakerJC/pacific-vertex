import { Check } from 'lucide-react';

export default function StepIndicator({ steps, current }) {
  return (
    <div className="flex items-start justify-center gap-2 sm:gap-4 mb-12">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-start gap-2 sm:gap-4">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border transition-all duration-300 shrink-0 ${
                  done
                    ? 'bg-green-brand border-green-brand text-navy'
                    : active
                    ? 'bg-gold-brand border-gold-brand text-navy shadow-lg shadow-gold-brand/20'
                    : 'border-white/15 text-white/35'
                }`}
              >
                {done ? <Check size={14} /> : i + 1}
              </div>
              <span
                className={`text-xs sm:text-sm font-medium whitespace-nowrap hidden sm:block ${
                  active ? 'text-white' : done ? 'text-white/55' : 'text-white/30'
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`hidden sm:block w-8 lg:w-16 h-px mt-4 ${done ? 'bg-green-brand/50' : 'bg-white/10'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}