import { Link } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';

export default function Footer() {
  const { t, lang } = useI18n();

  const links = [
    ['/', t('footer.home')],
    ['/about', t('footer.about')],
    ['/projects', t('footer.projects')],
    ['/case-studies', t('footer.cases')],
    ['/contact', t('footer.contact')],
    ['/ai-insights', { en: 'AI Insights', 'zh-CN': 'AI 洞察', 'zh-TW': 'AI 洞察', ja: 'AI インサイト' }[lang]],
    ['/admin/tokens', { en: 'Admin sign in', 'zh-CN': '管理员登录', 'zh-TW': '管理員登入', ja: '管理者ログイン' }[lang]],
  ];

  return (
    <footer className="bg-navy border-t border-white/5 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                <span className="w-2 h-5 bg-gold-brand rounded-sm" />
                <span className="w-1.5 h-3.5 bg-green-brand rounded-sm" />
                <span className="w-1 h-2 bg-blue-400 rounded-sm" />
              </div>
              <span className="text-lg font-semibold text-white">Pacific <span className="text-gold-brand">Vertex</span></span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-4">{t('footer.navigate')}</h4>
            <ul className="space-y-2.5">
              {links.map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-white/50 text-sm hover:text-gold-brand transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pillars */}
          <div>
            <h4 className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-4">{t('footer.pillars')}</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-sm text-white/50">
                <span className="w-2 h-2 rounded-full bg-blue-400" /> {t('footer.p1')}
              </li>
              <li className="flex items-center gap-2 text-sm text-white/50">
                <span className="w-2 h-2 rounded-full bg-green-brand" /> {t('footer.p2')}
              </li>
              <li className="flex items-center gap-2 text-sm text-white/50">
                <span className="w-2 h-2 rounded-full bg-gold-brand" /> {t('footer.p3')}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/30 text-xs">{t('footer.rights')}</p>
          <p className="text-white/20 text-xs">{t('footer.motto')}</p>
        </div>
      </div>
    </footer>
  );
}