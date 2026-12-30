import { test, expect } from '@playwright/test';
import { PAGE_HEAD } from '../src/data/pageHead.js';

// Every page, at phone width, must fit the screen: no sideways scrolling and
// no white strip down the right edge. Images load as they scroll into view, so
// the page is scrolled top to bottom and measured at each step, not only at load.

async function overflow(page) {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const scrollWidth = Math.max(
      document.documentElement.scrollWidth,
      document.body.scrollWidth
    );
    if (scrollWidth <= width) return null;
    // Name the elements that really stick out: skip anything inside a box
    // that clips sideways overflow, and fixed elements that only stretch to
    // match the page.
    const clipped = (el) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const x = getComputedStyle(p).overflowX;
        if (x === 'hidden' || x === 'clip') return true;
      }
      return false;
    };
    const describe = (el) => {
      const id = el.id ? `#${el.id}` : '';
      const cls =
        typeof el.className === 'string' && el.className
          ? `.${el.className.trim().split(/\s+/).slice(0, 4).join('.')}`
          : '';
      const text = (el.textContent || '').trim().slice(0, 40);
      return `${el.tagName.toLowerCase()}${id}${cls} "${text}"`;
    };
    // An element "spills" when its box plus anything overflowing out of it
    // (text, pseudo-elements, children) runs past the screen. Report the
    // deepest such elements: their children all fit, so they are the cause.
    const spills = (el) =>
      getComputedStyle(el).position !== 'fixed' &&
      !['hidden', 'clip'].includes(getComputedStyle(el).overflowX) &&
      !clipped(el) &&
      el.getBoundingClientRect().left + el.scrollWidth > width + 1;
    const culprits = [...document.querySelectorAll('body *')]
      .filter(spills)
      .filter((el) => ![...el.children].some(spills))
      .slice(0, 6)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return `${describe(el)} box ${Math.round(r.left)}-${Math.round(r.right)}px, content to ${Math.round(r.left + el.scrollWidth)}px`;
      });
    return { width, scrollWidth, culprits };
  });
}

for (const route of Object.keys(PAGE_HEAD)) {
  test(`${route} fits the screen with no sideways scroll`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toBeVisible();

    const problems = [];
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    const step = page.viewportSize().height * 0.75;
    for (let y = 0; y <= height + step; y += step) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(150);
      const found = await overflow(page);
      if (found) problems.push({ at: Math.round(y), ...found });
    }
    // Let the last animations finish, then measure once more.
    await page.waitForTimeout(1000);
    const settled = await overflow(page);
    if (settled) problems.push({ at: 'end', ...settled });

    expect(problems, JSON.stringify(problems, null, 2)).toEqual([]);
  });
}

test('the phone menu opens and fits the screen', async ({ page }) => {
  await page.goto('/aba-therapy-woodbridge-va', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Toggle menu' }).click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  expect(await overflow(page)).toBeNull();
});

test('the insurance and language picker swaps the steps and fits the screen', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const shown = page.locator('#process .journey:visible');
  await expect(shown).toHaveCount(1);
  await page.getByRole('radio', { name: 'Commercial Insurance' }).click();
  await page.getByRole('radio', { name: 'Español' }).click();
  await expect(shown).toHaveCount(1);
  await expect(shown.locator('img')).toHaveAttribute('src', '/images/process-commercial-spanish.webp');
  expect(await overflow(page)).toBeNull();
  // The narrowest phones still in use.
  await page.setViewportSize({ width: 320, height: 640 });
  expect(await overflow(page)).toBeNull();
});

test('a closed answer is hidden and an opened one is shown', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const answer = page.locator('#faq-panel-1');
  await expect(answer).toBeHidden();
  await page.locator('#faq-question-1').click();
  await expect(answer).toBeVisible();
  await expect(page.locator('#faq-panel-0')).toBeHidden();
});
