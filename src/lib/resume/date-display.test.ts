import { describe, expect, it } from 'vitest';
import { formatDateRange, type DateRangeKind } from './date-display';

describe.each<DateRangeKind>(['education', 'work_experience', 'projects'])('%s date display', kind => {
  it('hides missing dates even when present is selected', () => {
    expect(formatDateRange({}, 'zh', kind)).toBe('');
    expect(formatDateRange({ dateDisplay: 'present' }, 'zh', kind)).toBe('');
  });
  it('renders both dates independently of the open-ended setting', () => {
    expect(formatDateRange({ startDate: '2020-09', endDate: '2024-06', dateDisplay: 'hidden' }, 'zh', kind)).toBe('2020-09 – 2024-06');
  });
  it('renders an end date alone', () => {
    expect(formatDateRange({ endDate: '2024-06', dateDisplay: 'hidden' }, 'zh', kind)).toBe('2024-06');
  });
  it('hides the entire open-ended range when configured', () => {
    expect(formatDateRange({ startDate: '2020-09', current: true, dateDisplay: 'hidden' }, 'zh', kind)).toBe('');
  });
  it.each([['zh', '至今'], ['en', 'Present']])('renders explicit present in %s', (language, label) => {
    expect(formatDateRange({ startDate: '2020-09', dateDisplay: 'present' }, language, kind)).toBe(`2020-09 – ${label}`);
  });
  it('preserves legacy open-ended behavior', () => {
    expect(formatDateRange({ startDate: '2020-09' }, 'zh', kind)).toBe(kind === 'work_experience' ? '2020-09' : '2020-09 – 至今');
    expect(formatDateRange({ startDate: '2020-09', current: true }, 'zh', kind)).toBe('2020-09 – 至今');
  });
});
