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
        <motion.div
          key={service.id}
          role="button"
          tabIndex={0}
          onClick={() => onSelect(service)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(service);
            }
          }}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: Math.min(i * 0.03, 0.4), ease: [0.22, 1, 0.36, 1] }}
          className="group text-left p-5 rounded-2xl glass glass-hover transition-all duration-300 h-full cursor-pointer"
        >
...
        </motion.div>
      ))}
    </div>
  );
}