import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Wallet, ShieldCheck, HelpCircle } from 'lucide-react';
import StepIndicator from '@/components/tokens/StepIndicator';
import LLMStep from '@/components/tokens/LLMStep';
import PackageStep from '@/components/tokens/PackageStep';
import CheckoutStep from '@/components/tokens/CheckoutStep';
import { useI18n } from '@/lib/i18n';

const STEPS = ['tokens.step1', 'tokens.step2', 'tokens.step3'];

const inquiryModels = [
  { id: 'gpt-inquiry', provider: 'OpenAI', model: 'GPT', noteKey: 'tokens.im_gpt' },
  { id: 'claude-inquiry', provider: 'Anthropic', model: 'Claude', noteKey: 'tokens.im_claude' },
  { id: 'gemini-inquiry', provider: 'Google', model: 'Gemini', noteKey: 'tokens.im_gemini' },
  { id: 'deepseek-inquiry', provider: 'DeepSeek', model: 'DeepSeek', noteKey: 'tokens.im_deepseek' },
];

const howItWorks = [
  { icon: Cpu, titleKey: 'tokens.how1t', textKey: 'tokens.how1d' },
  { icon: Wallet, titleKey: 'tokens.how2t', textKey: 'tokens.how2d' },
  { icon: ShieldCheck, titleKey: 'tokens.how3t', textKey: 'tokens.how3d' },
];

export default function Tokens() {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const [service, setService] = useState(null);
  const [pkg, setPkg] = useState(null);

  const { data: services = [], isLoading, isError } = useQuery({
    queryKey: ['llm-services'],
    queryFn: () =>
      base44.entities.LLMService.filter({ is_active: true, retail_verified: true }, { sort: 'sort_order', limit: 200 }).then((r) => Array.isArray(r) ? r : r.items),
  });

  const { data: packages = [] } = useQuery({
    queryKey: ['token-packages'],
    queryFn: () =>
      base44.entities.TokenPackage.filter({ is_active: true, retail_verified: true }, { sort: 'sort_order', limit: 500 }).then((r) => Array.isArray(r) ? r : r.items),
  });

  const modelPackages = service
    ? packages.filter((p) => p.provider === service.provider && p.model === service.model)
    : [];

  const handleSelectService = (s) => {
    setService(s);
    setPkg(null);
    setStep(1);
  };

  const handleSelectPackage = (p) => {
    setPkg(p);
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-navy pt-24">
      {/* Hero */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full bg-gold-brand/6 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-widest text-gold-brand mb-3"
          >
            {t('tokens.label')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            {t('tokens.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-white/50 max-w-2xl mx-auto text-lg font-light leading-relaxed"
          >
            {t('tokens.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-7 text-xs text-white/35"
          >
            <Link to="/discounts" className="hover:text-gold-brand transition-colors underline underline-offset-4">
              {t('tokens.rateCard')}
            </Link>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <Link to="/authorized-agent" className="hover:text-gold-brand transition-colors underline underline-offset-4">
              {t('tokens.whyBuy')}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Flow */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <StepIndicator steps={STEPS.map((key) => t(key))} current={step} />

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 rounded-2xl glass animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <p className="text-white/70">{t('tokens.error')} <Link className="text-gold-brand underline" to="/contact">{t('tokens.contactQuote')}</Link>.</p>
        ) : step === 0 ? (
          <>
            {services.length === 0 && <p className="mb-5 text-white/60">{t('tokens.inquiryNote')}</p>}
            <LLMStep
              services={services.length ? services : inquiryModels.map((m) => ({ ...m, help_note: t(m.noteKey) }))}
              onSelect={handleSelectService}
            />
          </>
        ) : step === 1 ? (
          <PackageStep
            service={service}
            packages={modelPackages}
            onSelect={handleSelectPackage}
            onBack={() => setStep(0)}
          />
        ) : (
          <CheckoutStep service={service} pkg={pkg} onBack={() => setStep(1)} />
        )}
      </section>

      {/* How it works */}
      <section className="border-t border-white/5 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-white/40 mb-3">{t('tokens.helpLabel')}</p>
            <h2 className="text-3xl font-bold text-white">{t('tokens.howTitle')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorks.map(({ icon: Icon, titleKey, textKey }, i) => (
              <motion.div
                key={titleKey}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl glass h-full"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-gold-brand/12 border border-gold-brand/25 flex items-center justify-center">
                    <Icon size={16} className="text-gold-brand" />
                  </div>
                  <span className="text-xs font-mono text-white/25">0{i + 1}</span>
                </div>
                <h3 className="font-semibold text-white mb-2">{t(titleKey)}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{t(textKey)}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 p-6 rounded-2xl glass flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <HelpCircle size={18} className="text-green-brand mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-white">{t('tokens.needHelp')}</p>
                <p className="text-sm text-white/45">{t('tokens.needHelpBody')}</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-brand text-navy text-sm font-semibold hover:bg-gold-light transition-colors shrink-0"
            >
              {t('tokens.onboarding')} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}