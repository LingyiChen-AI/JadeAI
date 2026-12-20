import { describe, expect, it } from 'vitest';
import { filterHiddenSections } from './public-resume';

describe('filterHiddenSections', () => {
  it('公开分享响应中丢弃 owner 设为不可见的板块', () => {
    const result = filterHiddenSections({
      id: 'resume-1',
      sections: [
        { id: 'visible-section', visible: true, content: { text: 'Public text' } },
        {
          id: 'hidden-section',
          visible: false,
          content: { fullName: 'Secret Name', phone: '000' },
        },
      ],
    });

    expect(result.sections?.map((section) => section.id)).toEqual(['visible-section']);
    expect(JSON.stringify(result)).not.toContain('Secret Name');
  });

  it('保留简历其余字段与可见板块内容不变', () => {
    const resume = {
      id: 'resume-1',
      title: 'Public Resume',
      shareToken: 'token-kept-as-is',
      sections: [{ id: 's1', visible: true, content: { text: 'hello' } }],
    };
    const result = filterHiddenSections(resume);

    expect(result.title).toBe('Public Resume');
    expect(result.shareToken).toBe('token-kept-as-is');
    expect(result.sections).toHaveLength(1);
  });

  it('sections 缺失时原样返回', () => {
    const resume = { id: 'resume-1' } as { id: string; sections?: undefined };
    expect(filterHiddenSections(resume)).toEqual({ id: 'resume-1' });
  });
});
