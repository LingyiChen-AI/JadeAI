'use client';

import { useLocale } from 'next-intl';
import type { DateDisplay, DateRangeItem, DateRangeKind } from '@/lib/resume/date-display';

export function DateDisplayOption({ item, kind, onChange }: {
  item: DateRangeItem;
  kind: DateRangeKind;
  onChange: (value: DateDisplay) => void;
}) {
  const locale = useLocale();
  if (!item.startDate || item.endDate) return null;
  const present = item.dateDisplay === 'present' || (item.dateDisplay === undefined && (kind !== 'work_experience' || item.current));
  return (
    <label className="flex flex-col gap-1 text-xs text-zinc-500">
      {locale === 'zh' ? '未填写结束时间时' : 'When end date is empty'}
      <select className="rounded-md border bg-transparent px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" value={present ? 'present' : 'hidden'} onChange={event => onChange(event.target.value as DateDisplay)}>
        <option value="hidden">{locale === 'zh' ? '隐藏整段日期' : 'Hide all dates'}</option>
        <option value="present">{locale === 'zh' ? '显示至今' : 'Show Present'}</option>
      </select>
    </label>
  );
}
