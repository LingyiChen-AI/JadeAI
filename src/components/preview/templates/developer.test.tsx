import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { pdfResumeFixture } from '@/lib/pdf/resume-pdf.fixtures';
import { DeveloperTemplate } from './developer';

describe('DeveloperTemplate education dates', () => {
  it('omits the date row when education dates are empty', () => {
    const resume = pdfResumeFixture('developer', 3);
    resume.sections = [{
      id: 'education-1', resumeId: resume.id, type: 'education', title: '教育背景', sortOrder: 0, visible: true,
      content: { items: [{ id: 'education-1', institution: '韶关学院', degree: '本科', field: '计算机科学与技术' }] },
      createdAt: new Date(0), updatedAt: new Date(0),
    }];

    const html = renderToStaticMarkup(<DeveloperTemplate resume={resume} />);

    expect(html).toContain('韶关学院');
    expect(html).not.toContain('至今');
    expect(html).not.toContain('Present');
  });

  it('hides a start-only education date when explicitly hidden', () => {
    const resume = pdfResumeFixture('developer', 3);
    resume.sections = [{
      id: 'education-1', resumeId: resume.id, type: 'education', title: '教育背景', sortOrder: 0, visible: true,
      content: { items: [{ id: 'education-1', institution: '韶关学院', degree: '本科', field: '计算机科学与技术', startDate: '2020-09', dateDisplay: 'hidden' }] },
      createdAt: new Date(0), updatedAt: new Date(0),
    }];

    const html = renderToStaticMarkup(<DeveloperTemplate resume={resume} />);

    expect(html).not.toContain('2020-09');
    expect(html).not.toContain('至今');
    expect(html).not.toContain('Present');
  });

  it('keeps 至今 for current work experience', () => {
    const resume = pdfResumeFixture('developer', 3);
    resume.sections = [{
      id: 'work-1', resumeId: resume.id, type: 'work_experience', title: '工作经历', sortOrder: 0, visible: true,
      content: { items: [{ id: 'work-1', position: '开发者', startDate: '2022-07', endDate: null, current: true }] },
      createdAt: new Date(0), updatedAt: new Date(0),
    }];

    const html = renderToStaticMarkup(<DeveloperTemplate resume={resume} />);

    expect(html).toContain('至今');
  });
});
