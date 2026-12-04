import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const fields = [
  ['provider', 'Provider'], ['model', 'Model'], ['supplier', 'Supplier'],
  ['cost_ratio_percent', 'Cost ratio (%)'], ['benchmark', 'Benchmark'], ['notes', 'Private notes'],
];
const empty = { provider: '', model: '', supplier: '', cost_ratio_percent: '', benchmark: '', notes: '' };
const inputClass = 'mt-1 w-full rounded-lg border border-white/15 bg-navy px-3 py-2 text-white';

export default function SupplierCosts() {
  const client = useQueryClient();
  const [record, setRecord] = useState(null);
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const { data: rows = [], isError, isLoading } = useQuery({
    queryKey: ['private-supplier-costs'],
    queryFn: () => base44.entities.SupplierCost.list('-created_date', 200),
  });

  function open(row) {
    setRecord(row ?? {});
    setForm(row ? Object.fromEntries(fields.map(([key]) => [key, row[key] ?? ''])) : empty);
    setError('');
  }

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const data = Object.fromEntries(fields.map(([key]) => [key, String(form[key]).trim()]));
    data.cost_ratio_percent = Number(data.cost_ratio_percent);
    try {
      if (record.id) await base44.entities.SupplierCost.update(record.id, data);
      else await base44.entities.SupplierCost.create(data);
      setRecord(null);
      await client.invalidateQueries({ queryKey: ['private-supplier-costs'] });
    } catch {
      setError('Could not save this supplier record.');
    } finally {
      setBusy(false);
    }
  }

  async function remove(row) {
    if (!window.confirm('Delete this supplier cost record?')) return;
    setError('');
    try {
      await base44.entities.SupplierCost.delete(row.id);
      if (record?.id === row.id) setRecord(null);
      await client.invalidateQueries({ queryKey: ['private-supplier-costs'] });
    } catch {
      setError('Could not delete this supplier record.');
    }
  }

  return (
    <section className="space-y-5 p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Private supplier costs</h2>
        <button type="button" className="rounded-lg bg-gold-brand px-3 py-2 font-semibold text-navy" onClick={() => open(null)}>Add supplier cost</button>
      </div>
      {record && (
        <form onSubmit={save} className="grid gap-3 rounded-lg border border-white/10 p-4 sm:grid-cols-2">
          {fields.map(([key, label]) => (
            <label key={key} className="text-sm text-white/75">{label}
              <input className={inputClass} value={form[key]} required={key !== 'notes'} type={key === 'cost_ratio_percent' ? 'number' : 'text'} min="0" step="any" onChange={event => setForm(current => ({...current, [key]: event.target.value}))} />
            </label>
          ))}
          <div className="flex gap-3">
            <button type="submit" disabled={busy} className="rounded-lg bg-gold-brand px-3 py-2 font-semibold text-navy">{busy ? 'Saving…' : 'Save'}</button>
            <button type="button" disabled={busy} className="px-3 py-2" onClick={() => setRecord(null)}>Cancel</button>
          </div>
        </form>
      )}
      {error && <p role="alert" className="text-red-300">{error}</p>}
      {isError && <p role="alert">Could not load supplier costs.</p>}
      {isLoading && <p>Loading supplier costs…</p>}
      {!isLoading && !isError && !rows.length && <p className="text-white/65">No supplier costs have been entered.</p>}
      <ul className="divide-y divide-white/10">
        {rows.map(row => (
          <li key={row.id} className="flex flex-wrap justify-between gap-3 py-3">
            <div>
              <p className="font-medium">{row.provider} · {row.model}</p>
              <p className="text-sm text-white/65">{row.supplier} · {row.cost_ratio_percent}% of {row.benchmark}</p>
            </div>
            <div className="flex gap-3 text-sm">
              <button type="button" onClick={() => open(row)} className="text-gold-brand">Edit</button>
              <button type="button" onClick={() => remove(row)} className="text-red-300">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
