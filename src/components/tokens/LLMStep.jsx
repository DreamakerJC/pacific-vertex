import { ArrowRight } from 'lucide-react';
import HelpNote from './HelpNote';
import { useI18n } from '@/lib/i18n';

export default function LLMStep({ services, onSelect }) {
  const { t } = useI18n();

  if (services.length === 0) {
    return (
      <div className="text-center py-20 text-white/30">
        <p className="text-lg">{t('tokens.noModels')}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((service) => (
        <article
          key={service.id}
          className="group text-left p-5 rounded-2xl glass glass-hover transition-all duration-300 h-full"
        >
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="min-w-0">
              <h3 className="font-semibold text-white truncate">{service.provider}</h3>
              <p className="text-xs text-white/45 mt-1 leading-relaxed line-clamp-2">{service.model}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="px-2 py-1 rounded-md bg-gold-brand/15 text-gold-brand text-xs font-semibold">
                {service.discount_percent == null ? t('common.onRequest') : t('common.pctOff', { n: service.discount_percent })}
              </span>
              <HelpNote note={service.help_note} />
            </div>
          </div>
          <button type="button" onClick={() => onSelect(service)} className="flex items-center gap-2 text-sm text-gold-brand">
            {t('common.selectModel')}
            <ArrowRight
              size={14}
              className="text-white/25 group-hover:text-gold-brand group-hover:translate-x-1 transition-all shrink-0"
            />
          </button>
        </article>
      ))}
    </div>
  );
}