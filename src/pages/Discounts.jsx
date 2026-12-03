import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import HelpNote from '@/components/tokens/HelpNote';

const originTone = {
  官转资源: 'bg-blue-400/12 text-blue-300',
  国际站资源: 'bg-gold-brand/12 text-gold-brand',
  火山国际: 'bg-blue-400/12 text-blue-300',
};

export default function Discounts() {
  const [query, setQuery] = useState('');

  const { data: services = [], isLoading } = useQuery({
    queryKey: ['llm-services'],
    queryFn: () =>
      base44.entities.LLMService.filter({ is_active: true }, { sort: 'sort_order', limit: 300 }).then((r) => r.items),
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter((s) =>
      [s.provider, s.model, s.resource_origin, s.help_note].join(' ').toLowerCase().includes(q)
    );
  }, [services, query]);

  return (
    <div className="min-h-screen bg-navy pt-24">
      <section className="relative py-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-green-brand/6 blur-[110px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="text-xs uppercase tracking-widest text-green-brand mb-3">
            Rate Card
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Discount Schedule
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="text-white/50 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Every provider, model and resource origin we can provision, with the corporate
            discount applied against official list pricing.
          </motion.p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="relative mb-6 max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search provider, model or resource"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold-brand/50 transition-colors"
          />
        </div>

        <div className="rounded-2xl glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-white/8 text-left">
                  <th className="px-5 py-3.5 text-[11px] uppercase tracking-widest text-white/35 font-medium">Provider</th>
                  <th className="px-5 py-3.5 text-[11px] uppercase tracking-widest text-white/35 font-medium">Model</th>
                  <th className="px-5 py-3.5 text-[11px] uppercase tracking-widest text-white/35 font-medium">Resource</th>
                  <th className="px-5 py-3.5 text-[11px] uppercase tracking-widest text-white/35 font-medium text-right">Discount</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  [...Array(8)].map((_, i) => (
                    <tr key={i} className="border-b border-white/5">
                      <td colSpan={4} className="px-5 py-4">
                        <div className="h-4 rounded bg-white/5 animate-pulse" />
                      </td>
                    </tr>
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-16 text-center text-white/30">
                      No rates match that search.
                    </td>
                  </tr>
                ) : (
                  filtered.map((s, i) => (
                    <motion.tr
                      key={s.id}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: Math.min(i * 0.015, 0.3) }}
                      className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="px-5 py-3.5 text-white font-medium whitespace-nowrap">{s.provider}</td>
                      <td className="px-5 py-3.5 text-white/60">{s.model}</td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-block px-2.5 py-1 rounded-md text-xs whitespace-nowrap ${originTone[s.resource_origin] || 'bg-white/[0.06] text-white/50'}`}>
                          {s.resource_origin || '—'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="inline-flex items-center gap-2">
                          <span className="text-gold-brand font-semibold">{s.discount_percent ?? 0}%</span>
                          <HelpNote note={s.help_note} />
                        </span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-white/25 mt-4 leading-relaxed">
          Rates are indicative and confirmed at order time. Hover the info icon beside any discount for notes on that resource.
        </p>

        <div className="mt-12 p-8 rounded-2xl glass text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Ready to provision?</h2>
          <p className="text-white/45 mb-6 text-sm">Pick your model, choose an allocation and we handle the rest.</p>
          <Link
            to="/tokens"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gold-brand text-navy font-semibold hover:bg-gold-light transition-colors"
          >
            Open the token desk <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}