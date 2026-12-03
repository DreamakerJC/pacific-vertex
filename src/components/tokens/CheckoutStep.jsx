import { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { ArrowLeft, Loader2, CheckCircle2, ShieldCheck, Lock } from 'lucide-react';
import { formatTokens, formatPrice, orderRef } from '@/lib/tokenFormat';
import { Link } from 'react-router-dom';

const inputClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-gold-brand/50 transition-colors';

export default function CheckoutStep({ service, pkg, onBack }) {
  const [form, setForm] = useState({ customer_name: '', customer_email: '', company: '', notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const created = await base44.entities.TokenOrder.create({
        provider: service.provider,
        model: service.model,
        package_label: pkg.label,
        token_amount: pkg.token_amount,
        amount: pkg.price,
        currency: pkg.currency || 'USD',
        status: 'pending',
        ...form,
      });
      setOrder(created);
    } catch (err) {
      setError(err.message || 'We could not submit your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (order) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto text-center p-10 rounded-2xl glass"
      >
        <div className="w-14 h-14 rounded-full bg-green-brand/15 border border-green-brand/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={26} className="text-green-brand" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Order received</h3>
        <p className="text-white/50 text-sm mb-6 leading-relaxed">
          Your order reference is{' '}
          <span className="text-gold-brand font-semibold tracking-wider">{orderRef(order)}</span>.
          Our team will confirm allocation and send a secure payment link to{' '}
          <span className="text-white/80">{order.customer_email}</span> within one business day.
        </p>
        <div className="text-left rounded-xl bg-white/[0.03] border border-white/8 p-4 mb-8 text-sm">
          <Row label="Model" value={`${order.provider} · ${order.model}`} />
          <Row label="Package" value={`${order.package_label} (${formatTokens(order.token_amount)} tokens)`} />
          <Row label="Total" value={formatPrice(order.amount, order.currency)} />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/tokens"
            className="px-6 py-2.5 rounded-xl border border-white/15 text-white text-sm font-medium hover:bg-white/5 transition-colors"
          >
            Start another order
          </Link>
          <Link
            to="/contact"
            className="px-6 py-2.5 rounded-xl bg-gold-brand text-navy text-sm font-semibold hover:bg-gold-light transition-colors"
          >
            Talk to our team
          </Link>
        </div>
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
        <ArrowLeft size={14} /> Change package
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Order summary */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass h-fit">
          <p className="text-[11px] uppercase tracking-widest text-white/35 mb-4">Order summary</p>
          <div className="space-y-3 text-sm">
            <Row label="Provider" value={service.provider} />
            <Row label="Model" value={service.model} />
            <Row label="Resource" value={service.resource_origin || '—'} />
            <Row label="Rate" value={`${service.discount_percent ?? 0}% off list`} />
            <Row label="Package" value={pkg.label} />
            <Row label="Tokens" value={formatTokens(pkg.token_amount)} />
          </div>
          <div className="border-t border-white/8 mt-4 pt-4 flex items-baseline justify-between">
            <span className="text-sm text-white/50">Total</span>
            <span className="text-2xl font-bold text-gold-brand">{formatPrice(pkg.price, pkg.currency)}</span>
          </div>
          <p className="flex items-center gap-1.5 text-[11px] text-white/30 mt-4">
            <ShieldCheck size={12} /> Settled through our authorised agent channel.
          </p>
        </div>

        {/* Details form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 p-6 rounded-2xl glass space-y-4">
          <p className="text-[11px] uppercase tracking-widest text-white/35 mb-1">Your details</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full name" required>
              <input className={inputClass} value={form.customer_name} onChange={set('customer_name')} required placeholder="Jane Chen" />
            </Field>
            <Field label="Work email" required>
              <input type="email" className={inputClass} value={form.customer_email} onChange={set('customer_email')} required placeholder="jane@company.com" />
            </Field>
          </div>
          <Field label="Company">
            <input className={inputClass} value={form.company} onChange={set('company')} placeholder="Optional" />
          </Field>
          <Field label="Anything we should know?">
            <textarea
              rows={3}
              className={`${inputClass} resize-none`}
              value={form.notes}
              onChange={set('notes')}
              placeholder="Monthly volume, regions, compliance requirements…"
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
            {submitting ? <Loader2 size={16} className="animate-spin" /> : <Lock size={15} />}
            {submitting ? 'Submitting…' : 'Confirm order'}
          </button>
          <p className="text-[11px] text-white/30 text-center leading-relaxed">
            You will receive a secure payment link by email. No card details are collected on this site.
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