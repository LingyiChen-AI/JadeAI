import { describe, expect, it } from 'vitest';
import { MAX_JSON_BODY_BYTES, readJsonBody } from './read-json-body';

function jsonRequest(body: string, headers: Record<string, string> = {}) {
  return new Request('http://localhost/api/resume', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body,
  });
}

describe('readJsonBody', () => {
  it('解析正常 JSON 对象', async () => {
    expect(await readJsonBody(jsonRequest('{"title":"x"}'))).toEqual({ title: 'x' });
  });

  it('非 JSON Content-Type 在读 body 前拒绝', async () => {
    await expect(
      readJsonBody(jsonRequest('{"title":"x"}', { 'Content-Type': 'text/plain' })),
    ).rejects.toMatchObject({ status: 415 });
    await expect(
      readJsonBody(new Request('http://localhost/api/resume', { method: 'POST', body: '{}' })),
    ).rejects.toMatchObject({ status: 415 });
  });

  it('接受带参数的 JSON 媒体类型与 +json 后缀类型', async () => {
    await expect(
      readJsonBody(jsonRequest('{}', { 'Content-Type': 'application/json; charset=utf-8' })),
    ).resolves.toEqual({});
    await expect(
      readJsonBody(jsonRequest('{}', { 'Content-Type': 'application/problem+json' })),
    ).resolves.toEqual({});
  });

  it('Content-Length 超限时在读 body 前拒绝', async () => {
    await expect(
      readJsonBody(jsonRequest('{}', { 'Content-Length': String(MAX_JSON_BODY_BYTES + 1) })),
    ).rejects.toMatchObject({ status: 413 });
  });

  it('无 Content-Length 的 chunked 超限 body 在流式读取中拒绝', async () => {
    const oversized = `"${'x'.repeat(MAX_JSON_BODY_BYTES + 1)}"`;
    await expect(readJsonBody(jsonRequest(oversized))).rejects.toMatchObject({ status: 413 });
  });

  it('支持自定义上限', async () => {
    await expect(readJsonBody(jsonRequest('{"a":1}'), { maxBytes: 4 })).rejects.toMatchObject({
      status: 413,
    });
  });

  it('非法 JSON 拒绝', async () => {
    await expect(readJsonBody(jsonRequest('{'))).rejects.toMatchObject({ status: 400 });
  });

  it('默认缺失 body 拒绝', async () => {
    const request = new Request('http://localhost/api/resume', { method: 'POST' });
    await expect(readJsonBody(request)).rejects.toMatchObject({ status: 400 });
  });

  it('allowEmpty 时空 body 返回 null', async () => {
    const request = new Request('http://localhost/api/share/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    await expect(readJsonBody(request, { allowEmpty: true })).resolves.toBeNull();
    await expect(readJsonBody(jsonRequest(''), { allowEmpty: true })).resolves.toBeNull();
  });

  it('allowEmpty 时有 body 仍正常解析', async () => {
    await expect(
      readJsonBody(jsonRequest('{"password":"pw"}'), { allowEmpty: true }),
    ).resolves.toEqual({ password: 'pw' });
  });
});
