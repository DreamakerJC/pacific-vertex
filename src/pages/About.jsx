import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' }
});

const pillars = [
  { color: '#4A9EFF', nameKey: 'about.p1n', tagKey: 'about.p1t', descKey: 'about.p1d' },
  { color: '#00C48C', nameKey: 'about.p2n', tagKey: 'about.p2t', descKey: 'about.p2d' },
  { color: '#D4AF37', nameKey: 'about.p3n', tagKey: 'about.p3t', descKey: 'about.p3d' },
];

const values = [
  { labelKey: 'about.v1', descKey: 'about.v1d' },
  { labelKey: 'about.v2', descKey: 'about.v2d' },
  { labelKey: 'about.v3', descKey: 'about.v3d' },
  { labelKey: 'about.v4', descKey: 'about.v4d' },
];

export default function About() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-navy pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gold-brand/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.p {...fadeUp(0.1)} className="text-xs uppercase tracking-widest text-gold-brand mb-4">{t('about.label')}</motion.p>
          <motion.h1 {...fadeUp(0.2)} className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            {t('about.title1')}<br />
            {t('about.title2a')} <span className="text-gold-brand">{t('about.title2b')}</span>
          </motion.h1>
          <motion.p {...fadeUp(0.35)} className="text-lg text-white/55 leading-relaxed font-light max-w-2xl mx-auto">
            {t('about.intro')}
          </motion.p>
        </div>
      </section>

      {/* The Three Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-white/40 mb-3">{t('about.framework')}</p>
          <h2 className="text-3xl font-bold text-white">{t('about.model')}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map(({ color, nameKey, tagKey, descKey }, i) => (
            <motion.div key={i} {...fadeUp(i * 0.12)}>
              <div className="p-8 rounded-2xl glass h-full" style={{ borderColor: color + '25' }}>
                <div className="w-10 h-10 rounded-xl mb-5" style={{ backgroundColor: color + '20', border: `1px solid ${color}30` }}>
                  <span className="w-full h-full flex items-center justify-center text-xl font-bold" style={{ color }}>
                    {t(nameKey)[0]}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-widest mb-2 font-medium" style={{ color }}>{t(tagKey)}</p>
                <h3 className="text-xl font-bold text-white mb-4">{t(nameKey)}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{t(descKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Arrow connector */}
        <motion.div {...fadeUp(0.3)} className="flex items-center justify-center gap-4 my-10 text-white/30 text-sm">
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-400" /> {t('about.p1n')}</span>
          <ArrowRight size={16} />
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-brand" /> {t('about.p2n')}</span>
          <ArrowRight size={16} />
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gold-brand" /> {t('about.p3n')}</span>
        </motion.div>
      </section>

      {/* Values */}
      <section className="border-t border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-white/40 mb-3">{t('about.drives')}</p>
            <h2 className="text-3xl font-bold text-white">{t('about.valuesTitle')}</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ labelKey, descKey }, i) => (
              <motion.div key={i} {...fadeUp(i * 0.1)} className="p-6 rounded-2xl glass text-center">
                <h4 className="text-lg font-semibold text-gold-brand mb-3">{t(labelKey)}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{t(descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-2xl mx-auto px-6 py-20 text-center">
        <motion.div {...fadeUp(0)}>
          <h2 className="text-2xl font-bold text-white mb-4">{t('about.ctaTitle')}</h2>
          <p className="text-white/50 mb-8 text-sm leading-relaxed">
            {t('about.ctaBody')}
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gold-brand text-navy font-semibold hover:bg-gold-light transition-all duration-200">
            {t('about.ctaBtn')} <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}