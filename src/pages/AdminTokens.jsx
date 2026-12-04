import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Pencil, Plus, Trash2, Loader2 } from 'lucide-react';
import { formatTokens, formatPrice, orderRef } from '@/lib/tokenFormat';
import SupplierCosts from '@/components/admin/SupplierCosts';
import ServiceFormDialog from '@/components/admin/ServiceFormDialog';
import PackageFormDialog from '@/components/admin/PackageFormDialog';

const TABS = [
  { key: 'packages', label: 'Packages' },
  { key: 'services', label: 'Models & retail rates' },
  { key: 'suppliers', label: 'Supplier costs' },
  { key: 'orders', label: 'Legacy orders' },
];

const statusTone = {
  pending: 'bg-yellow-400/15 text-yellow-300',
  paid: 'bg-green-brand/15 text-green-brand',
  cancelled: 'bg-white/8 text-white/40',
};

export default function AdminTokens() {
  const [filter, setFilter] = useState('');
  const [tab, setTab] = useState('packages');
  const [serviceDialog, setServiceDialog] = useState({ open: false, record: null });
  const [packageDialog, setPackageDialog] = useState({ open: false, record: null });
  const queryClient = useQueryClient();

  const { data: me, isLoading: loadingMe } = useQuery({
    queryKey: ['me'],
    queryFn: () => base44.auth.me(),
  });

  const { data: services = [] } = useQuery({
    queryKey: ['llm-services-admin'],
    queryFn: () => base44.entities.LLMService.list('sort_order', 300),
    enabled: me?.role === 'admin',
  });

  const { data: packages = [] } = useQuery({
    queryKey: ['token-packages-admin'],
    queryFn: () => base44.entities.TokenPackage.list('sort_order', 500),
    enabled: me?.role === 'admin',
  });

  const { data: orders = [] } = useQuery({
    queryKey: ['token-orders-admin'],
    queryFn: () => base44.entities.TokenOrder.list('-created_date', 200),
    enabled: me?.role === 'admin',
  });

  const matches = record => [record.provider, record.model, record.label].some(value => value?.toLowerCase().includes(filter.trim().toLowerCase()));

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['llm-services'] });
    queryClient.invalidateQueries({ queryKey: ['llm-services-admin'] });
    queryClient.invalidateQueries({ queryKey: ['token-packages'] });
    queryClient.invalidateQueries({ queryKey: ['token-packages-admin'] });
    queryClient.invalidateQueries({ queryKey: ['token-orders-admin'] });
  };

  const removeService = async (id) => {
    if (!window.confirm('Delete this rate line?')) return;
    await base44.entities.LLMService.delete(id);
    refresh();
  };

  const removePackage = async (id) => {
    if (!window.confirm('Delete this package?')) return;
    await base44.entities.TokenPackage.delete(id);
    refresh();
  };

  const setOrderStatus = async (order, status) => {
    await base44.entities.TokenOrder.update(order.id, { status });
    refresh();
  };

  if (loadingMe) {
    return (
      <div className="min-h-screen bg-navy pt-32 flex justify-center">
        <Loader2 className="animate-spin text-gold-brand" />
      </div>
    );
  }

  if (me?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-navy pt-32 px-6 text-center">
        <h1 className="text-2xl font-bold text-white mb-2">Admins only</h1>
        <p className="text-white/40 text-sm">You do not have access to the token console.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-2">Console</p>
            <h1 className="text-3xl font-bold text-white">Token Desk administration</h1>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-gold-brand">
              <Link to="/admin">Website, photos and inquiries</Link>
              <a href="https://app.base44.com/apps/69e0c47ea48551e2cadeeba5/editor" target="_blank" rel="noreferrer">Base44 dashboard and supplier data</a>
            </div>
          </div>
          <button
            onClick={() =>
              tab === 'services'
                ? setServiceDialog({ open: true, record: null })
                : setPackageDialog({ open: true, record: null })
            }
            hidden={tab === 'orders' || tab === 'suppliers'}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-brand text-navy text-sm font-semibold hover:bg-gold-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus size={15} /> {tab === 'services' ? 'Add rate line' : 'Add package'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                tab === t.key ? 'bg-gold-brand text-navy' : 'glass text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="mb-4 text-sm text-white/70">Existing rate lines and packages are drafts until their retail figures and terms are reviewed and published.</p>
        <div className="rounded-2xl glass overflow-hidden">
          {(tab === 'services' || tab === 'packages') && <label className="block p-4 text-sm text-white/75">Find a model or package <input className="ml-2 rounded-lg border border-white/15 bg-navy px-3 py-2 text-white" value={filter} onChange={event => setFilter(event.target.value)} /></label>}
          {tab === 'suppliers' && <SupplierCosts />}
          <div className="overflow-x-auto">
            {tab === 'services' && (
              <table className="w-full text-sm min-w-[720px]">
                <Head cols={['Provider', 'Model', 'Internal source', 'Discount', 'Published', '']} />
                <tbody>
                  {services.filter(matches).map((s) => (
                    <tr key={s.id} className="border-b border-white/5 last:border-0">
                      <Td className="font-medium text-white">{s.provider}</Td>
                      <Td className="text-white/60">{s.model}</Td>
                      <Td className="text-white/50">{s.resource_origin}</Td>
                      <Td className="text-gold-brand font-semibold">{s.discount_percent}%</Td>
                      <Td className="text-white/40">{(s.is_active && s.retail_verified) ? 'Yes' : 'No'}</Td>
                      <Td>
                        <RowActions
                          onEdit={() => setServiceDialog({ open: true, record: s })}
                          onDelete={() => removeService(s.id)}
                        />
                      </Td>
                    </tr>
                  ))}
                  {services.filter(matches).length === 0 && <Empty colSpan={6} text="No matching rate lines." />}
                </tbody>
              </table>
            )}

            {tab === 'packages' && (
              <table className="w-full text-sm min-w-[760px]">
                <Head cols={['Provider', 'Model', 'Package', 'Tokens', 'Price', 'Published', '']} />
                <tbody>
                  {packages.filter(matches).map((p) => (
                    <tr key={p.id} className="border-b border-white/5 last:border-0">
                      <Td className="font-medium text-white">{p.provider}</Td>
                      <Td className="text-white/60">{p.model}</Td>
                      <Td className="text-white/60">{p.label}</Td>
                      <Td className="text-white/60">{formatTokens(p.token_amount)}</Td>
                      <Td className="text-gold-brand font-semibold">{formatPrice(p.price, p.currency)}</Td>
                      <Td className="text-white/40">{(p.is_active && p.retail_verified) ? 'Yes' : 'No'}</Td>
                      <Td>
                        <RowActions
                          onEdit={() => setPackageDialog({ open: true, record: p })}
                          onDelete={() => removePackage(p.id)}
                        />
                      </Td>
                    </tr>
                  ))}
                  {packages.filter(matches).length === 0 && <Empty colSpan={7} text="No matching packages." />}
                </tbody>
              </table>
            )}

            {tab === 'orders' && (
              <table className="w-full text-sm min-w-[820px]">
                <Head cols={['Ref', 'Client', 'Model', 'Package', 'Total', 'Status']} />
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-white/5 last:border-0">
                      <Td className="font-mono text-xs text-white/40">{orderRef(o)}</Td>
                      <Td>
                        <p className="text-white font-medium">{o.customer_name}</p>
                        <p className="text-xs text-white/35">{o.customer_email}</p>
                      </Td>
                      <Td className="text-white/60">
                        {o.provider}
                        <span className="text-white/30"> · {o.model}</span>
                      </Td>
                      <Td className="text-white/50">
                        {o.package_label}
                        <span className="text-white/30"> ({formatTokens(o.token_amount)})</span>
                      </Td>
                      <Td className="text-gold-brand font-semibold">{formatPrice(o.amount, o.currency)}</Td>
                      <Td>
                        <select
                          value={o.status}
                          onChange={(e) => setOrderStatus(o, e.target.value)}
                          className={`text-xs px-2.5 py-1 rounded-md border-0 ${statusTone[o.status] || 'bg-white/8 text-white/50'}`}
                        >
                          <option value="pending">pending</option>
                          <option value="paid">paid</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                      </Td>
                    </tr>
                  ))}
                  {orders.length === 0 && <Empty colSpan={6} text="No orders yet." />}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      <ServiceFormDialog
        open={serviceDialog.open}
        record={serviceDialog.record}
        onOpenChange={(open) => setServiceDialog({ open, record: open ? serviceDialog.record : null })}
        onSaved={refresh}
      />
      <PackageFormDialog
        open={packageDialog.open}
        record={packageDialog.record}
        onOpenChange={(open) => setPackageDialog({ open, record: open ? packageDialog.record : null })}
        onSaved={refresh}
      />
    </div>
  );
}

function Head({ cols }) {
  return (
    <thead>
      <tr className="border-b border-white/8 text-left">
        {cols.map((c, i) => (
          <th key={i} className="px-4 py-3 text-[11px] uppercase tracking-widest text-white/35 font-medium whitespace-nowrap">
            {c}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function Td({ children, className = '' }) {
  return <td className={`px-4 py-3 align-middle ${className}`}>{children}</td>;
}

function Empty({ colSpan, text }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-14 text-center text-white/30">
        {text}
      </td>
    </tr>
  );
}

function RowActions({ onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-1 justify-end">
      <button onClick={onEdit} className="p-1.5 rounded-md text-white/40 hover:text-gold-brand hover:bg-white/5 transition-colors" aria-label="Edit">
        <Pencil size={14} />
      </button>
      <button onClick={onDelete} className="p-1.5 rounded-md text-white/40 hover:text-red-400 hover:bg-white/5 transition-colors" aria-label="Delete">
        <Trash2 size={14} />
      </button>
    </div>
  );
}