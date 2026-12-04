import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { Activity, ArrowUpRight, Calculator } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const snapshot = [
  ['DeepSeek V4.1 Flash 1017', 111],
  ['Tencent Hy4 flash', 16.1],
  ['GLM 5.3 Flash', 11.7],
  ['Claude Opus 5.5', 7.83],
  ['GPT-6 Luna', 7.16],
  ['Gemini 4 Neon', 4.54],
];

const copy = {
  en: ['AI Insights', 'AI model usage in numbers', 'Selected models by token volume', 'OpenRouter leaderboard snapshot, 3 December 2026. Includes prompt and completion tokens routed through OpenRouter. Provider-wide totals are outside this dataset.', 'trillion tokens', 'Source and methodology', 'Estimate your potential savings', 'Monthly baseline spend', 'Assumed discount (%)', 'Estimated monthly savings', 'Illustrative estimate based on your inputs. Request a quote to confirm the rate and terms.', 'Request a quote'],
  'zh-CN': ['AI 洞察', '用数据了解 AI 模型使用情况', '部分模型的 Token 用量', 'OpenRouter 榜单快照，2026 年 12 月 3 日。包含经 OpenRouter 路由的输入和输出 Token，统计范围限于该平台。', '万亿 Token', '数据来源和统计方法', '估算潜在节省金额', '每月基准支出', '假设折扣（%）', '预计每月节省金额', '此估算仅基于您输入的条件。实际费率和条款请以报价为准。', '申请报价'],
  'zh-TW': ['AI 洞察', '用數據了解 AI 模型使用情況', '部分模型的 Token 用量', 'OpenRouter 排行榜快照，2026 年 12 月 3 日。包含經 OpenRouter 路由的輸入與輸出 Token，統計範圍限於該平台。', '兆 Token', '資料來源及統計方法', '估算潛在節省金額', '每月基準支出', '假設折扣（%）', '預計每月節省金額', '此估算僅根據您輸入的條件。實際費率與條款以報價為準。', '申請報價'],
  ja: ['AI インサイト', '数字で見るAIモデルの利用状況', '主要モデルのトークン使用量', '2026年12月3日のOpenRouterランキングのスナップショットです。OpenRouter経由の入力・出力トークンが対象です。', '兆トークン', 'データの出典と集計方法', '削減額を試算', '現在の月額費用', '想定割引率（％）', '月間削減額の目安', '入力値に基づく試算です。実際の料金と条件は見積もりでご確認ください。', '見積もりを依頼'],
};

export default function AIInsights() {
  const { lang } = useI18n();
  const [spend, setSpend] = useState('1000');
  const [discount, setDiscount] = useState('10');
  const [rateId, setRateId] = useState('');
  const { data: rates = [] } = useQuery({
    queryKey: ['insights-approved-retail-rates'],
    queryFn: () => base44.entities.LLMService.filter({ is_active: true, retail_verified: true }, { sort: 'sort_order', limit: 200 }).then(result => Array.isArray(result) ? result : result.items),
  });
  const publishedRates = rates.filter(rate => Number.isFinite(rate.discount_percent));
  const rate = publishedRates.find(entry => entry.id === rateId);
  const [currency, setCurrency] = useState('AUD');
  const [title, heading, chart, description, unit, source, calc, baseline, percent, result, disclaimer, quote] = copy[lang] ?? copy.en;
  const saved = Math.max(0, Math.min(Number(spend) || 0, 1e9)) * Math.min(100, Math.max(0, Number(rate?.discount_percent ?? discount) || 0)) / 100;
  const number = new Intl.NumberFormat(lang);
  const money = new Intl.NumberFormat(lang, { style: 'currency', currency });
  return (
    <main className="bg-navy text-white">
      <section className="relative isolate overflow-hidden border-b border-blue-400/20 px-6 pb-16 pt-36">
        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Rear_of_rack_at_NERSC_data_center_-_closeup.jpg/960px-Rear_of_rack_at_NERSC_data_center_-_closeup.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-transparent" />
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 flex items-center gap-2 text-sm text-cyan-300"><Activity size={18} /> {title}</p>
          <h1 className="max-w-3xl text-4xl font-semibold sm:text-6xl">{heading}</h1>
        </div>
      </section>
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-12 lg:grid-cols-[1.35fr_1fr]">
        <section className="glass rounded-2xl p-5 sm:p-7" aria-labelledby="usage-chart">
          <h2 id="usage-chart" className="text-2xl font-semibold">{chart}</h2>
          <p className="mt-2 text-sm text-white/65">{description}</p>
          <ul className="mt-6 space-y-4">
            {snapshot.map(([model, volume]) => (
              <li key={model}>
                <div className="mb-1 flex flex-wrap justify-between gap-x-2 text-sm"><span>{model}</span><span className="text-cyan-200">{number.format(volume)} {unit}</span></div>
                <div aria-hidden="true" className="h-2 rounded-full bg-white/10">
                  <div style={{width: (volume / snapshot[0][1] * 100) + '%'}} className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" />
                </div>
              </li>
            ))}
          </ul>
          <a className="mt-6 inline-flex items-center gap-1 text-sm text-cyan-200 underline" href="https://openrouter.ai/rankings?stream=top">{source} · OpenRouter (CC BY 4.0) <ArrowUpRight size={14} /></a>
        </section>
        <section className="glass rounded-2xl p-5 sm:p-7" aria-labelledby="savings">
          <h2 id="savings" className="flex items-center gap-2 text-2xl font-semibold"><Calculator size={22} className="text-gold-brand" /> {calc}</h2>
          <label className="mt-5 block text-sm text-white/75">{baseline}
            <input type="number" min="0" max="1000000000" step="any" value={spend} onChange={event => setSpend(event.target.value)} className="mt-2 w-full rounded-lg border border-white/20 bg-navy px-3 py-2 text-white" />
          </label>
          <select aria-label="Currency" value={currency} onChange={event => setCurrency(event.target.value)} className="mt-2 rounded-lg border border-white/20 bg-navy px-3 py-2">
            {['AUD','USD','HKD','JPY','CNY'].map(code => <option key={code}>{code}</option>)}
          </select>
          {publishedRates.length > 0 && <select aria-label={percent} value={rateId} onChange={event => setRateId(event.target.value)} className="mt-4 block w-full rounded-lg border border-white/20 bg-navy px-3 py-2">
            <option value="">{percent}</option>
            {publishedRates.map(entry => <option key={entry.id} value={entry.id}>{entry.provider} · {entry.model} · {number.format(entry.discount_percent)}%</option>)}
          </select>}
          {!rate && <label className="mt-4 block text-sm text-white/75">{percent}
            <input type="number" min="0" max="100" step="any" value={discount} onChange={event => setDiscount(event.target.value)} className="mt-2 w-full rounded-lg border border-white/20 bg-navy px-3 py-2 text-white" />
          </label>}
          <div className="my-5 rounded-xl border border-gold-brand/25 bg-gold-brand/10 p-4" aria-live="polite">
            <p className="text-sm text-white/75">{result}</p>
            <strong className="text-3xl text-gold-brand">{money.format(saved)}</strong>
          </div>
          <p className="mb-4 text-sm text-white/65">{disclaimer}</p>
          <Link to="/tokens" className="inline-flex rounded-lg bg-gold-brand px-4 py-2 font-semibold text-navy">{quote}</Link>
        </section>
      </div>
    </main>
  );
}