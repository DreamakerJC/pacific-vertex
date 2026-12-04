import { Link } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';

export default function AuthorizedAgent() {
  const { t } = useI18n();

  return (
    <section className="min-h-screen bg-navy px-6 pb-24 pt-36 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-5 text-4xl font-bold sm:text-5xl">{t('agent.title')}</h1>
        <p className="max-w-2xl text-lg text-white/65">{t('agent.intro')}</p>
        <div className="my-9 grid gap-4 sm:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h2 className="mb-2 text-xl font-semibold">{t('agent.c1t')}</h2>
            <p className="text-white/60">{t('agent.c1d')}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="mb-2 text-xl font-semibold">{t('agent.c2t')}</h2>
            <p className="text-white/60">{t('agent.c2d')}</p>
          </div>
        </div>
        <Link to="/tokens" className="inline-flex rounded-xl bg-gold-brand px-6 py-3 font-semibold text-navy">{t('agent.cta')}</Link>
      </div>
    </section>
  );
}