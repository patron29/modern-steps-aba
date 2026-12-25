import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('loads no analytics while there is no way to refuse them', () => {
  const live = readFileSync('index.html', 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  expect(live).not.toMatch(/googletagmanager|gtag\(/);
  expect(live).toContain('application/ld+json');
});
