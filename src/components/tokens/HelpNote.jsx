import { Info } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useI18n } from '@/lib/i18n';

export default function HelpNote({ note }) {
  const { t } = useI18n();
  if (!note) return null;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={t('common.helpAria')}
          className="text-white/25 hover:text-gold-brand transition-colors shrink-0"
        >
          <Info size={13} />
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        className="w-64 text-xs leading-relaxed bg-navy-light border-white/10 text-white/70"
      >
        {note}
      </PopoverContent>
    </Popover>
  );
}