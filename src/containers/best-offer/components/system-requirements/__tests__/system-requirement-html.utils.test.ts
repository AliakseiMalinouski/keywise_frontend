import { describe, expect, it } from 'vitest';

import { prepareRequirementHtml } from '../system-requirement-html.utils.ts';

const ALLOWED_TAGS = new Set(['strong', 'b', 'br', 'ul', 'ol', 'li', 'p', 'span']);

function parse(html: string): HTMLElement {
  const container = document.createElement('div');
  container.innerHTML = html;
  return container;
}

function expectSafe(html: string | null): string {
  expect(html).not.toBeNull();
  const root = parse(html!);

  for (const element of root.querySelectorAll('*')) {
    expect(ALLOWED_TAGS.has(element.tagName.toLowerCase())).toBe(true);
    for (const attribute of element.attributes) {
      expect(attribute.name).toBe('class');
      expect(attribute.value).toBe('bb_ul');
    }
  }

  return html!;
}

describe('prepareRequirementHtml', () => {
  describe('empty input', () => {
    it.each([undefined, '', '   ', '\n\t'])('returns null for %j', (input) => {
      expect(prepareRequirementHtml(input)).toBeNull();
    });

    it('returns null when only a label is left', () => {
      expect(prepareRequirementHtml('<strong>Minimum:</strong>')).toBeNull();
      expect(prepareRequirementHtml('<strong>Recommended:</strong><br>')).toBeNull();
    });

    it('returns null when all list items are empty', () => {
      expect(
        prepareRequirementHtml('<strong>Minimum:</strong><ul class="bb_ul"><li> </li></ul>'),
      ).toBeNull();
    });
  });

  describe('allowed markup', () => {
    it('keeps allowed tags and text', () => {
      const result = prepareRequirementHtml(
        '<strong>Minimum:</strong><br><ul class="bb_ul"><li><strong>OS:</strong> Windows 10</li><li>Memory: 8 GB</li></ul>',
      );

      expect(result).toContain('<strong>Minimum:</strong>');
      expect(result).toContain('<br>');
      expect(result).toContain('<ul class="bb_ul">');
      expect(result).toContain('<li><strong>OS:</strong> Windows 10</li>');
      expect(result).toContain('<li>Memory: 8 GB</li>');
    });

    it('keeps ordered lists, paragraphs, bold and span', () => {
      const result = expectSafe(
        prepareRequirementHtml('<p><b>Note</b> <span>text</span></p><ol><li>one</li></ol>'),
      );

      expect(result).toBe('<p><b>Note</b> <span>text</span></p><ol><li>one</li></ol>');
    });

    it('keeps the bb_ul class only on ul', () => {
      const result = expectSafe(
        prepareRequirementHtml('<ul class="bb_ul"><li class="bb_ul">item</li></ul>'),
      );

      expect(result).toBe('<ul class="bb_ul"><li>item</li></ul>');
    });

    it('normalizes the class on ul to exactly bb_ul', () => {
      const result = expectSafe(
        prepareRequirementHtml('<ul class="evil bb_ul x"><li>item</li></ul>'),
      );

      expect(result).toBe('<ul class="bb_ul"><li>item</li></ul>');
    });

    it('drops ul class when bb_ul is absent', () => {
      const result = expectSafe(prepareRequirementHtml('<ul class="evil"><li>item</li></ul>'));

      expect(result).toBe('<ul><li>item</li></ul>');
    });
  });

  describe('unknown tags', () => {
    it('unwraps unknown tags and keeps their text', () => {
      const result = expectSafe(prepareRequirementHtml('<div><em>Hello</em> <u>world</u></div>'));

      expect(result).toBe('Hello world');
    });

    it('unwraps unknown tags around allowed ones', () => {
      const result = expectSafe(prepareRequirementHtml('<div><strong>Minimum:</strong> 4 GB</div>'));

      expect(result).toBe('<strong>Minimum:</strong> 4 GB');
    });
  });

  describe('XSS payloads', () => {
    const payloads: Record<string, string> = {
      'script tag': '<strong>Minimum:</strong> 4 GB<script>window.__pwned = 1</script>',
      'img onerror': '<ul><li>OS<img src=x onerror="window.__pwned=1"></li></ul>',
      'svg onload': '<ul><li><svg onload="window.__pwned=1"></svg>RAM</li></ul>',
      'math + style': '<ul><li><math><mtext><style><img src=x onerror=alert(1)></style></mtext></math>CPU</li></ul>',
      'noscript mXSS': '<ul><li><noscript><p title="</noscript><img src=x onerror=alert(1)>">GPU</p></noscript></li></ul>',
      'iframe srcdoc': '<ul><li>OS<iframe srcdoc="<script>alert(1)</script>"></iframe></li></ul>',
      'javascript link': '<ul><li><a href="javascript:alert(1)">click</a></li></ul>',
      'event handler on allowed tag': '<ul><li onclick="alert(1)" onmouseover="alert(1)">hover</li></ul>',
      'style attribute': '<p style="background:url(javascript:alert(1))">text</p>',
      'form + input': '<ul><li><form action="https://evil.example"><input name="x"></form>text</li></ul>',
      'object + embed':'<ul><li><object data="x"></object><embed src="x">text</li></ul>',
      'base tag': '<base href="https://evil.example/"><ul><li>text</li></ul>',
      'meta refresh': '<meta http-equiv="refresh" content="0;url=https://evil.example"><ul><li>text</li></ul>',
      'uppercase tags': '<UL><LI ONCLICK="alert(1)">text</LI></UL><SCRIPT>alert(1)</SCRIPT>',
      'null byte in tag': '<ul><li>text</li></ul><scr\0ipt>alert(1)</scr\0ipt>',
      'nested broken tags': '<p><p><li><b><i onfocus=alert(1) autofocus>text</b></i>',
      'unclosed tag': '<ul><li>text<img src=x onerror=alert(1)',
      'template': '<ul><li>text<template><img src=x onerror=alert(1)></template></li></ul>',
      'details ontoggle': '<ul><li>text<details open ontoggle=alert(1)>x</details></li></ul>',
    };

    it.each(Object.entries(payloads))('neutralizes %s', (_name, payload) => {
      const result = prepareRequirementHtml(`<strong>Minimum:</strong>${payload}`);

      // expectSafe checks the parsed DOM: only allowed tags, no attributes except class="bb_ul".
      // Text like "&lt;img onerror=…&gt;" may remain, but only as inert escaped text.
      expectSafe(result);
      expect(result).not.toMatch(/<\s*(script|img|svg|math|style|iframe|a|form|input|object|embed|base|meta|template|details|noscript)\b/i);
    });

    it('does not execute anything while sanitizing', () => {
      const target = globalThis as typeof globalThis & { __pwned?: number };
      delete target.__pwned;

      prepareRequirementHtml(
        '<strong>Minimum:</strong><img src=x onerror="window.__pwned=1"><script>window.__pwned=1</script>',
      );

      expect(target.__pwned).toBeUndefined();
    });

    it('keeps script content only as inert text', () => {
      const result = prepareRequirementHtml('<strong>Minimum:</strong> 4 GB<script>alert(1)</script>');
      const root = parse(result!);

      expect(root.querySelector('script')).toBeNull();
      expect(root.textContent).toContain('4 GB');
    });

    it('escapes angle brackets that come from text', () => {
      const result = prepareRequirementHtml('<ul><li>&lt;img src=x onerror=alert(1)&gt;</li></ul>');

      expectSafe(result);
      expect(result).toContain('&lt;img src=x onerror=alert(1)&gt;');
      expect(parse(result!).querySelector('img')).toBeNull();
    });

    it('is stable: sanitizing the result again changes nothing', () => {
      const once = prepareRequirementHtml(
        '<strong>Minimum:</strong><ul class="bb_ul"><li>a &amp; b <img src=x onerror=alert(1)></li></ul>',
      );
      const twice = prepareRequirementHtml(once ?? undefined);

      expect(twice).toBe(once);
    });
  });
});
