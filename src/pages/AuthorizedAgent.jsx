import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Building2, FileCheck2, Globe2, Lock, Scale, Zap } from 'lucide-react';

const assurances = [
  {
    icon: BadgeCheck,
    title: 'Authorised reseller status',
    text: 'We hold direct commercial agreements with the upstream providers and regional cloud partners we sell, so capacity is sourced legitimately and documented.',
  },
  {
    icon: FileCheck2,
    title: 'Contractual transparency',
    text: 'Every allocation is backed by a written order confirmation stating provider, model family, resource origin and discount. No informal top-ups.',
  },
  {
    icon: Lock,
    title: 'Isolated credentials',
    text: 'Keys are issued per client in dedicated projects. We do not pool client traffic through shared keys, and we never resell access to your endpoints.',
  },
  {
    icon: Globe2,
    title: 'Cross-border settlement',
    text: 'Invoicing in USD with settlement through regulated payment channels across Asia-Pacific, the Middle East and Europe.',
  },
];

const duties = [
  { title: 'Provisioning', text: 'We size, purchase and hand over capacity within one business day of settlement.' },
  { title: 'Rate governance', text: 'We track upstream price changes and pass the discount through rather than absorbing it silently.' },
  { title: 'Incident escalation', text: 'You get a named contact who escalates provider-side degradation on your behalf.' },
  { title: 'Renewal planning', text: 'We forecast consumption against your roadmap so allocations do not lapse mid-project.' },
];

const checks = [
  'Verify the provider, model family and resource origin on every invoice.',
  'Confirm the discount percentage against official list price.',
  'Require a written order confirmation before any transfer.',
  'Test the issued key against the provider endpoint before large settlement.',
];

export default function AuthorizedAgent() {
  return (
    <div className="min-h-screen bg-navy pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[360px] rounded-full bg-gold-brand/6 blur-[130px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
          >
            <BadgeCheck size={13} className="text-green-brand" />
            <span className="text-xs font-medium tracking-widest text-white/60 uppercase">Authorised Agent</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6 max-w-3xl"
          >
            The token agent behind every allocation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-lg text-white/50 max-w-2xl font-light leading-relaxed"
          >
            Pacific Vertex is an authorised agent for enterprise LLM capacity. We sit between
            providers and operators, turning fragmented vendor relationships into a single
            accountable commercial channel.
          </motion.p>
        </div>
      </section>

      {/* What the agent does */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-1">
            <p className="text-xs uppercase tracking-widest text-white/40 mb-3">The role</p>
            <h2 className="text-3xl font-bold text-white mb-4 leading-tight">What a token agent actually does</h2>
            <p className="text-white/45 text-sm leading-relaxed">
              Model providers sell capacity through tiers, regions and partner programmes that are
              difficult to navigate alone. An authorised agent consolidates that into one contract,
              one invoice and one point of escalation.
            </p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {duties.map(({ title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-5 rounded-2xl glass h-full"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono text-gold-brand/70">0{i + 1}</span>
                  <h3 className="font-semibold text-white text-sm">{title}</h3>
                </div>
                <p className="text-sm text-white/45 leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="border-t border-white/5 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-white/40 mb-3">Why us</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Authorisation you can audit</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {assurances.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="p-6 rounded-2xl glass glass-hover transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-green-brand/12 border border-green-brand/25 flex items-center justify-center mb-4">
                  <Icon size={17} className="text-green-brand" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Due diligence */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/40 mb-3">Diligence</p>
              <h2 className="text-3xl font-bold text-white mb-4">Four checks before you settle</h2>
              <p className="text-white/45 text-sm leading-relaxed mb-6">
                The token resale market rewards caution. These are the checks we invite every client
                to run against us, and the standard we apply to our own suppliers.
              </p>
              <ul className="space-y-3">
                {checks.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-white/55">
                    <Scale size={15} className="text-gold-brand mt-0.5 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 rounded-2xl glass">
              <Building2 size={20} className="text-gold-brand mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Pacific Vertex</h3>
              <p className="text-sm text-white/45 leading-relaxed mb-6">
                A technology, industrial growth and real-world asset advisory group operating across
                Asia-Pacific and the Middle East. Our token desk sits inside the technology practice.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  ['Coverage', 'APAC · MENA · EU'],
                  ['Settlement', 'USD invoice'],
                  ['Provisioning', 'Within 1 business day'],
                  ['Desk hours', 'Mon–Fri, 09:00–18:00'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[11px] uppercase tracking-widest text-white/30 mb-1">{k}</p>
                    <p className="text-white/75">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 pb-28 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Zap size={22} className="text-gold-brand mx-auto mb-5" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Open your allocation today</h2>
          <p className="text-white/50 mb-8">Three steps, one invoice, a named contact from day one.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/tokens"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gold-brand text-navy font-semibold hover:bg-gold-light transition-colors"
            >
              Start an order <ArrowRight size={16} />
            </Link>
            <Link
              to="/discounts"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/15 text-white font-medium hover:bg-white/5 transition-colors"
            >
              See the rate card
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}