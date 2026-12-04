import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Coins } from 'lucide-react';
import { formatTokens, formatPrice } from '@/lib/tokenFormat';
import { useI18n } from '@/lib/i18n';

export default function PackageStep({ service, packages, onSelect, onBack }) {
  const { t } = useI18n();

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm text-white/45 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft size={14} /> {t('tokens.changeModel')}
      </button>

      <div className="mb-8 p-5 rounded-2xl glass">
        <p className="text-[11px] uppercase tracking-widest text-white/35 mb-1.5">{t('tokens.selectedModel')}</p>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-white">{service.provider}</h3>
          <span className="text-sm text-white/50">{service.model}</span>
          <span className="text-xs px-2 py-0.5 rounded-md bg-gold-brand/15 text-gold-brand font-semibold">
            {service.discount_percent == null ? t('common.quoteOnRequest') : t('common.pctOff', { n: service.discount_percent })}
          </span>
        </div>
      </div>

      {packages.length === 0 ? (
        <div className="text-center py-16 text-white/35">
          <p className="mb-2">{t('tokens.noPackages')}</p>
          <button type="button" onClick={() => onSelect(null)} className="mt-3 rounded-xl bg-gold-brand px-5 py-2.5 font-semibold text-navy">{t('tokens.custom')}</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {packages.map((pkg, i) => (
            <motion.button
              key={pkg.id}
              type="button"
              onClick={() => onSelect(pkg)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group text-left p-6 rounded-2xl glass glass-hover transition-all duration-300 h-full flex flex-col"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-gold-brand/12 border border-gold-brand/25">
                <Coins size={17} className="text-gold-brand" />
              </div>
              <h4 className="font-semibold text-white mb-1">{pkg.label}</h4>
              <p className="text-2xl font-bold text-gold-brand mb-1">
                {formatPrice(pkg.price, pkg.currency)}
              </p>
              <p className="text-sm text-white/45 mb-5">{formatTokens(pkg.token_amount)} {t('common.tokens')}</p>
              <span className="mt-auto flex items-center gap-1.5 text-sm font-medium text-white/40 group-hover:text-white transition-colors">
                {t('common.select')} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          ))}
        </div>
      )}
      {packages.length > 0 && <button type="button" onClick={() => onSelect(null)} className="mt-5 text-sm text-gold-brand">{t('tokens.custom')}</button>}
    </div>
  );
}