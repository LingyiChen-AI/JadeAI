import { describe, expect, it } from 'vitest';
import { generateHtml } from './builders';
import { generatePlainText } from './plain-text';
import { generateDocxBuffer } from './docx';
import { TEMPLATES } from '@/lib/constants';
import { pdfResumeFixture } from '@/lib/pdf/resume-pdf.fixtures';
import { formatDateRange, type DateRangeItem, type DateRangeKind } from '@/lib/resume/date-display';
import { inflateRawSync } from 'node:zlib';

const kinds: DateRangeKind[] = ['education', 'work_experience', 'projects'];
const dates: DateRangeItem[] = [
  {}, { startDate: '2041-02', dateDisplay: 'hidden', current: true },
  { startDate: '2041-02', dateDisplay: 'present' },
  { startDate: '2041-02', endDate: '2043-04', dateDisplay: 'hidden' },
  { endDate: '2043-04' }, { startDate: '2041-02' },
  { startDate: '2041-02', current: true },
];
function fixture(kind: DateRangeKind, range: DateRangeItem, template = 'developer', language = 'zh') {
  const resume = pdfResumeFixture(template);
  resume.language = language;
  resume.sections = [{
    id: 'section', resumeId: resume.id, type: kind, title: 'DATE_SECTION', visible: true, sortOrder: 0,
    content: { items: [{ id: 'item', name: 'Item', institution: 'College', position: 'Engineer', company: 'Company', degree: 'Degree', field: 'Field', description: '', highlights: [], technologies: [], ...range }] },
    createdAt: new Date(0), updatedAt: new Date(0),
  }];
  return resume;
}
function documentXml(zip: Buffer): string {
  let pos = zip.length - 22;
  while (pos >= 0 && zip.readUInt32LE(pos) !== 0x06054b50) pos--;
  let entry = zip.readUInt32LE(pos + 16);
  while (zip.readUInt32LE(entry) === 0x02014b50) {
    const length = zip.readUInt16LE(entry + 28);
    const name = zip.subarray(entry + 46, entry + 46 + length).toString();
    if (name === 'word/document.xml') {
      const local = zip.readUInt32LE(entry + 42);
      const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
      const bytes = zip.subarray(start, start + zip.readUInt32LE(entry + 20));
      return (zip.readUInt16LE(entry + 10) === 8 ? inflateRawSync(bytes) : bytes).toString();
    }
    entry += 46 + length + zip.readUInt16LE(entry + 30) + zip.readUInt16LE(entry + 32);
  }
  throw Error('Missing Word document XML');
}
function check(text: string, range: DateRangeItem, language: string, kind: DateRangeKind) {
  const expected = formatDateRange(range, language, kind);
  if (expected) expect(text).toContain(expected);
  else {
    expect(text).not.toContain('2041-02');
    expect(text).not.toContain('2043-04');
    expect(text).not.toContain('至今');
    expect(text).not.toContain('Present');
  }
}

describe.each(TEMPLATES)('%s HTML date display', template => {
  for (const language of ['zh', 'en']) for (const kind of kinds) {
    it.each(dates)(`${language}/${kind} %j`, async range => {
      check(await generateHtml(fixture(kind, range, template, language)), range, language, kind);
    });
  }
});
describe.each(kinds)('%s non-HTML exports', kind => {
  it.each(dates)('plain text %j', range => {
    check(generatePlainText(fixture(kind, range)), range, 'zh', kind);
  });
  it.each(dates)('Word %j', async range => {
    check(documentXml(await generateDocxBuffer(fixture(kind, range))), range, 'zh', kind);
  });
});
it('escapes dates in HTML', async () => {
  const html = await generateHtml(fixture('education', { startDate: '<script>alert(1)</script>', dateDisplay: 'present' }));
  expect(html).not.toContain('<script>alert(1)</script>');
  expect(html).toContain('&lt;script&gt;');
});
