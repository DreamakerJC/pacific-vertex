import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';

const inputClass =
  'w-full px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-gold-brand/50';

const empty = {
  provider: '',
  model: '',
  retail_verified: false,
  discount_percent: 0,
  help_note: '',
  is_active: true,
  sort_order: 0,
};

export default function ServiceFormDialog({ open, onOpenChange, record, onSaved }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(record ? { ...empty, ...record } : empty);
      setError('');
    }
  }, [open, record]);

  const set = (key) => (e) =>
    setForm((prev) => ({
      ...prev,
      [key]: e.target.type === 'number' ? Number(e.target.value) : e.target.value,
    }));

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      const payload = {
        provider: form.provider,
        model: form.model,
        retail_verified: form.retail_verified === true,
        discount_percent: Number(form.discount_percent) || 0,
        help_note: form.help_note,
        is_active: !!form.is_active,
        sort_order: Number(form.sort_order) || 0,
      };
      if (record) await base44.entities.LLMService.update(record.id, payload);
      else await base44.entities.LLMService.create(payload);
      onSaved();
      onOpenChange(false);
    } catch (err) {
      setError(err.message || 'Could not save.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-navy-mid border-white/10 text-white">
        <DialogHeader>
          <DialogTitle>{record ? 'Edit rate line' : 'Add rate line'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs text-white/45 mb-1.5">Provider</span>
              <input className={inputClass} value={form.provider} onChange={set('provider')} placeholder="Claude" />
            </label>
            <label className="block">
              <span className="block text-xs text-white/45 mb-1.5">Model</span>
              <input className={inputClass} value={form.model} onChange={set('model')} placeholder="Claude (Fable)" />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">

            <label className="block">
              <span className="block text-xs text-white/45 mb-1.5">Discount %</span>
              <input type="number" min="0" max="100" step="0.01" className={inputClass} value={form.discount_percent} onChange={set('discount_percent')} />
            </label>
          </div>
          <label className="block">
            <span className="block text-xs text-white/45 mb-1.5">Help note (pop-over)</span>
            <textarea rows={3} className={`${inputClass} resize-none`} value={form.help_note} onChange={set('help_note')} placeholder="Shown when a client taps the info icon" />
          </label>
          <div className="grid grid-cols-2 gap-3 items-end">
            <label className="block">
              <span className="block text-xs text-white/45 mb-1.5">Sort order</span>
              <input type="number" className={inputClass} value={form.sort_order} onChange={set('sort_order')} />
            </label>
            <label className="flex items-center gap-2 text-sm text-white/60 pb-2">
              <input type="checkbox" checked={!!form.is_active} onChange={(e) => setForm((p) => ({ ...p, is_active: e.target.checked }))} />
              Published
            </label>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
        </div>
        <label className="flex items-center gap-2 text-sm text-white"><input type="checkbox" checked={form.retail_verified === true} onChange={(event) => setForm((value) => ({ ...value, retail_verified: event.target.checked }))} /> Retail discount and public help text reviewed for publication</label>
          <DialogFooter>
          <button onClick={() => onOpenChange(false)} className="px-4 py-2 rounded-lg border border-white/15 text-white/70 text-sm">
            Cancel
          </button>
          <button onClick={save} disabled={saving} className="px-4 py-2 rounded-lg bg-gold-brand text-navy text-sm font-semibold disabled:opacity-60 inline-flex items-center gap-2">
            {saving && <Loader2 size={14} className="animate-spin" />} Save
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}