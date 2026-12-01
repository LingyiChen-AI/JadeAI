import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { TEMPLATES } from '@/lib/constants';
import type { Resume, ResumeSection } from '@/types/resume';
import { ResumePreview } from '../resume-preview';

vi.mock('../qr-codes-preview', () => ({ QrCodesPreview: () => null }));
vi.mock('../qr-code-bar', () => ({ QrCodeBar: () => null }));

type Kind = 'education' | 'work_experience' | 'projects';
type Dates = { startDate?: string | null; endDate?: string | null; dateDisplay?: 'present' | 'hidden'; current?: boolean };

function fixture(template: string, language: string, kind: Kind, dates: Dates): Resume {
  const item = {
    id: 'synthetic-item',
    institution: 'Synthetic Institute', degree: 'Synthetic Degree', field: 'Synthetic Field',
    position: 'Synthetic Role', company: 'Synthetic Company', name: 'Synthetic Project',
    description: 'Synthetic description', technologies: [], highlights: [],
    ...dates,
  };
  return {
    id: 'synthetic-resume', userId: 'synthetic-user', title: 'Synthetic Resume', template,
    isDefault: false, language, createdAt: new Date(0), updatedAt: new Date(0),
    themeConfig: {
      primaryColor: '#111111', accentColor: '#222222', fontFamily: 'Arial', fontSize: 'medium',
      lineSpacing: 1.5, margin: { top: 20, right: 20, bottom: 20, left: 20 }, sectionSpacing: 16,
    },
    sections: [{
      id: 'synthetic-section', resumeId: 'synthetic-resume', type: kind, title: 'Synthetic Section',
      sortOrder: 0, visible: true, createdAt: new Date(0), updatedAt: new Date(0),
      content: { items: [item] } as ResumeSection['content'],
    }],
  };
}

function render(template: string, language: string, kind: Kind, dates: Dates) {
  return renderToStaticMarkup(<ResumePreview resume={fixture(template, language, kind, dates)} />);
}

const cases: { name: string; dates: Dates; expected: string | 'present' | 'legacy' }[] = [
  { name: 'no dates', dates: {}, expected: '' },
  { name: 'null dates', dates: { startDate: null, endDate: null }, expected: '' },
  { name: 'hidden start only', dates: { startDate: '2041-02', dateDisplay: 'hidden', current: true }, expected: '' },
  { name: 'present start only', dates: { startDate: '2041-02', dateDisplay: 'present', current: false }, expected: 'present' },
  { name: 'complete range', dates: { startDate: '2041-02', endDate: '2043-04' }, expected: '2041-02 – 2043-04' },
  { name: 'complete range with hidden', dates: { startDate: '2041-02', endDate: '2043-04', dateDisplay: 'hidden' }, expected: '2041-02 – 2043-04' },
  { name: 'end only', dates: { endDate: '2043-04' }, expected: '2043-04' },
  { name: 'end only with hidden', dates: { endDate: '2043-04', dateDisplay: 'hidden' }, expected: '2043-04' },
  { name: 'legacy start only', dates: { startDate: '2041-02' }, expected: 'legacy' },
  { name: 'legacy non-current start only', dates: { startDate: '2041-02', current: false }, expected: 'legacy' },
  { name: 'legacy current start only', dates: { startDate: '2041-02', current: true }, expected: 'present' },
];

describe.each(TEMPLATES)('%s preview date ranges', (template) => {
  describe.each(['zh', 'en'])('%s', (language) => {
    describe.each<Kind>(['education', 'work_experience', 'projects'])('%s', (kind) => {
      it.each(cases)('$name', ({ dates, expected }) => {
        const html = render(template, language, kind, dates);
        const present = `2041-02 – ${language === 'zh' ? '至今' : 'Present'}`;
        const date = expected === 'present' ? present
          : expected === 'legacy' ? (kind === 'work_experience' ? '2041-02' : present)
            : expected;
        expect(html).toContain(kind === 'education' ? 'Synthetic Institute' : 'Synthetic description');
        if (!date) {
          expect(html).toBe(render(template, language, kind, {}));
          expect(html).not.toMatch(/2041-02|2043-04|至今|Present|>\s*[–-]\s*</);
        } else {
          expect(html).toContain(`>${date}</`);
          expect(html.split(`>${date}</`)).toHaveLength(2);
          if (date === '2043-04') expect(html).not.toContain('2041-02');
          if (date === '2041-02' || date === '2043-04') expect(html).not.toMatch(/至今|Present/);
        }
      });

      it('does not render an empty date element', () => {
        const empty = render(template, language, kind, {});
        const complete = render(template, language, kind, { startDate: '2041-02', endDate: '2043-04' });
        const dateElements = (html: string) => (html.match(/<(?:span|p)(?:\s|>)/g) || []).length;
        expect(dateElements(complete) - dateElements(empty)).toBe(1);
        if (template === 'swiss' && kind === 'work_experience') {
          const divs = (html: string) => (html.match(/<div(?:\s|>)/g) || []).length;
          expect(divs(complete) - divs(empty)).toBe(1);
        }
      });
    });
  });
});

it('covers all 50 registered preview templates', () => {
  expect(TEMPLATES).toHaveLength(50);
  expect(new Set(TEMPLATES).size).toBe(50);
});
