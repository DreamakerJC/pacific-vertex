import { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { ArrowLeft, Loader2, CheckCircle2, Send } from 'lucide-react';
import { formatTokens, formatPrice } from '@/lib/tokenFormat';
import { useI18n } from '@/lib/i18n';

const inputClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-gold-brand/50 transition-colors';

export default function CheckoutStep({ service, pkg, onBack }) {
  const { t } = useI18n();
  const [form, setForm] = useState({ customer_name: '', customer_email: '', company: '', notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const name = form.customer_name.trim();
      if (!name) {
        setError(t('tokens.nameErr'));
        return;
      }
      const packageDetails = pkg
        ? pkg.label + ' · ' + formatTokens(pkg.token_amount) + ' ' + t('common.tokens')
        : t('tokens.customAlloc');
      await base44.entities.ContactSubmission.create({
        name,
        email: form.customer_email.trim(),
        company: form.company.trim(),
        message: ['AI Token Desk inquiry', 'Model: ' + service.provider + ' · ' + service.model,
          'Package: ' + packageDetails, form.notes.trim()].filter(Boolean).join('\n'),
      });
      setSent(true);
    } catch {
      setError(t('tokens.submitErr'));
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto text-center p-10 rounded-2xl glass"
      >
        <div className="w-14 h-14 rounded-full bg-green-brand/15 border border-green-brand/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={26} className="text-green-brand" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">{t('tokens.received')}</h3>
        <p className="text-white/50 text-sm mb-6 leading-relaxed">
          {t('tokens.receivedBody')}
        </p>
        <button type="button" onClick={onBack} className="rounded-xl border border-white/15 px-6 py-2.5 text-sm text-white">{t('tokens.returnPackages')}</button>
      </motion.div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm text-white/45 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft size={14} /> {t('tokens.changePackage')}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Inquiry summary */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass h-fit">
          <p className="text-[11px] uppercase tracking-widest text-white/35 mb-4">{t('tokens.summary')}</p>
          <div className="space-y-3 text-sm">
            <Row label={t('tokens.provider')} value={service.provider} />
            <Row label={t('tokens.model')} value={service.model} />
            <Row label={t('tokens.pkg')} value={pkg?.label || t('tokens.customAlloc')} />
            {pkg && <Row label={t('tokens.tokensLabel')} value={formatTokens(pkg.token_amount)} />}
          </div>
          {pkg && <div className="border-t border-white/8 mt-4 pt-4">
            <Row label={t('tokens.price')} value={formatPrice(pkg.price, pkg.currency)} />
          </div>}
          <p className="mt-4 text-sm text-white/50">{t('tokens.online')}</p>
        </div>

        {/* Details form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 p-6 rounded-2xl glass space-y-4">
          <p className="text-[11px] uppercase tracking-widest text-white/35 mb-1">{t('tokens.details')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label={t('tokens.fullName')} required>
              <input className={inputClass} value={form.customer_name} onChange={set('customer_name')} required maxLength={120} placeholder="Jane Chen" />
            </Field>
            <Field label={t('tokens.workEmail')} required>
              <input type="email" className={inputClass} value={form.customer_email} onChange={set('customer_email')} required maxLength={254} placeholder="jane@company.com" />
            </Field>
          </div>
          <Field label={t('tokens.company')}>
            <input className={inputClass} value={form.company} onChange={set('company')} maxLength={150} placeholder={t('tokens.optional')} />
          </Field>
          <Field label={t('tokens.notes')}>
            <textarea
              rows={3} maxLength={2000}
              className={`${inputClass} resize-none`}
              value={form.notes}
              onChange={set('notes')}
              placeholder={t('tokens.notesPh')}
            />
          </Field>

          {error && (
            <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gold-brand text-navy font-semibold hover:bg-gold-light transition-colors disabled:opacity-60"
          >
            {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
            {submitting ? t('tokens.submitting') : t('tokens.submit')}
          </button>
          <p className="text-[11px] text-white/30 text-center leading-relaxed">
            {t('tokens.disclaimer')}
          </p>
        </form>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-white/40">{label}</span>
      <span className="text-white/80 text-right">{value}</span>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="block text-xs text-white/45 mb-1.5">
        {label} {required && <span className="text-gold-brand">*</span>}
      </span>
      {children}
    </label>
  );
}