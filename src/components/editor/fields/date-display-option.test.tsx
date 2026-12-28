import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { DateDisplayOption } from './date-display-option';

vi.mock('next-intl', () => ({ useLocale: () => 'zh' }));

describe('DateDisplayOption', () => {
  it('only offers the option for an open-ended range', () => {
    expect(renderToStaticMarkup(<DateDisplayOption item={{}} kind="education" onChange={() => {}} />)).toBe('');
    expect(renderToStaticMarkup(<DateDisplayOption item={{ startDate: '2020-01', endDate: '2021-01' }} kind="education" onChange={() => {}} />)).toBe('');
  });
  it('selects the saved setting instead of current work state', () => {
    const html = renderToStaticMarkup(<DateDisplayOption item={{ startDate: '2020-01', current: true, dateDisplay: 'hidden' }} kind="work_experience" onChange={() => {}} />);
    expect(html).toContain('<option value="hidden" selected="">');
  });
  it('reflects existing education and current work settings', () => {
    for (const kind of ['education', 'projects', 'work_experience'] as const) {
      const html = renderToStaticMarkup(<DateDisplayOption item={{ startDate: '2020-01', current: true }} kind={kind} onChange={() => {}} />);
      expect(html).toContain('<option value="present" selected="">');
    }
  });
});
