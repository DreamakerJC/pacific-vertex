import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import HelpNote from './HelpNote';

export default function LLMStep({ services, onSelect }) {
  if (services.length === 0) {
    return (
      <div className="text-center py-20 text-white/30">
        <p className="text-lg">No models are published yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((service, i) => (
        <motion.button
          key={service.id}
          type="button"
          onClick={() => onSelect(service)}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: Math.min(i * 0.03, 0.4), ease: [0.22, 1, 0.36, 1] }}
          className="group text-left p-5 rounded-2xl glass glass-hover transition-all duration-300 h-full"
        >
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="min-w-0">
              <h3 className="font-semibold text-white truncate">{service.provider}</h3>
              <p className="text-xs text-white/45 mt-1 leading-relaxed line-clamp-2">{service.model}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="px-2 py-1 rounded-md bg-gold-brand/15 text-gold-brand text-xs font-semibold">
                {service.discount_percent ?? 0}%
              </span>
              <HelpNote note={service.help_note} />
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-white/35 truncate">{service.resource_origin}</span>
            <ArrowRight
              size={14}
              className="text-white/25 group-hover:text-gold-brand group-hover:translate-x-1 transition-all shrink-0"
            />
          </div>
        </motion.button>
      ))}
    </div>
  );
}