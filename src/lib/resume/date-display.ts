export type DateDisplay = 'present' | 'hidden';
export type DateRangeKind = 'education' | 'work_experience' | 'projects';

export interface DateRangeItem {
  startDate?: string | null;
  endDate?: string | null;
  current?: boolean;
  dateDisplay?: DateDisplay;
}

export function formatDateRange(item: DateRangeItem, language: string | null | undefined, kind: DateRangeKind): string {
  const start = item.startDate?.trim() || '';
  const end = item.endDate?.trim() || '';
  if (start && end) return `${start} – ${end}`;
  if (end) return end;
  if (!start || item.dateDisplay === 'hidden') return '';
  const present = item.dateDisplay === 'present' || (item.dateDisplay === undefined && (kind !== 'work_experience' || item.current));
  if (present) return `${start} – ${language === 'zh' ? '至今' : 'Present'}`;
  return start;
}
