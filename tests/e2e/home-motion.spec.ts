import { expect, test, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/track', (route) => route.fulfill({ json: { tracked: false } }));
});

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}

const scrollToScreens = (page: Page, screens: number) =>
  page.evaluate((n) => window.scrollTo({ top: innerHeight * n, behavior: 'instant' }), screens);

/** Share of the stage uncovered by the hero's window, read from its clip-path. */
const windowShare = (page: Page) =>
  page.locator('[data-gate-window]').evaluate((element) => {
    // `inset(a b c d round r)` with 1 to 4 values, percentages before the first draw.
    const insets = getComputedStyle(element).clipPath.replace(/ round .*/, '').match(/-?[\d.]+(px|%)/g) ?? [];
    if (insets.some((value) => value.endsWith('%') && value !== '0%')) return 0;
    const [top, right = top, bottom = top, left = right] = insets.map(parseFloat);
    const { width, height } = element.getBoundingClientRect();
    return ((width - left - right) * (height - top - bottom)) / (width * height);
  });

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`the name opens into the project wall and closes again at ${viewport.width}px`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.setViewportSize(viewport);
    await page.goto('/');

    // At rest the window sits inside the name, small but open.
    await expect.poll(() => windowShare(page)).toBeGreaterThan(0.02);
    expect(await windowShare(page)).toBeLessThan(0.25);

    await scrollToScreens(page, 1.3);
    await expect.poll(() => windowShare(page)).toBeGreaterThan(0.99);

    // The first project covers the hero exactly, then the second covers the first.
    const sheets = page.locator('[data-sheet]');
    for (const i of [0, 1]) {
      await page.locator('[data-sheet-mark]').nth(i).evaluate((mark) => {
        window.scrollTo({ top: mark.getBoundingClientRect().top + scrollY, behavior: 'instant' });
      });
      await expect
        .poll(() => sheets.nth(i).evaluate((el) => Math.abs(el.getBoundingClientRect().top)))
        .toBeLessThan(2);
      await expect
        .poll(() =>
          sheets.nth(i).locator('h3').evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).a)
        )
        .toBeGreaterThan(0.99);
    }

    await scrollToScreens(page, 0);
    await expect.poll(() => windowShare(page)).toBeLessThan(0.25);
    expect(errors).toEqual([]);
  });
}

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 820, height: 1180 },
  { width: 390, height: 844 },
  { width: 360, height: 640 },
]) {
  test(`nothing overflows sideways and every reveal finishes at ${viewport.width}px`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.setViewportSize(viewport);
    await page.goto('/');
    const screens = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
    for (let i = 0; i < screens; i += 0.7) {
      await scrollToScreens(page, i);
      await page.waitForTimeout(60);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await expect(page.locator('[data-unfold="pending"], [data-wipe="pending"], [data-letters="pending"]')).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test('reduced motion shows everything at once, also when switched on mid-visit', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/');
  await scrollToScreens(page, 3);
  await page.emulateMedia({ reducedMotion: 'reduce' });

  const title = page.locator('[data-sheet] h3').nth(2);
  await expect.poll(() => title.evaluate((el) => getComputedStyle(el).transform)).toBe('none');
  await expect.poll(() => page.locator('.gate').evaluate((el) => el.clientHeight <= innerHeight + 1)).toBe(true);
  await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible();
  for (const word of await page.locator('[data-word]').all()) {
    expect(await word.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  }
  expect(errors).toEqual([]);
});

for (const locale of ['en', 'id']) {
  test(`public pages hydrate cleanly with saved ${locale} locale`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.addInitScript((language) => localStorage.setItem('argandhi_lang', language), locale);
    for (const route of ['/#about', '/about', '/projects', '/projects/villa-pondok-rumi']) {
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('h1')).toBeAttached();
    }
    await page.getByRole('link', { name: 'Argandhi.', exact: true }).first().click();
    await expect(page).toHaveURL(/\/$/);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    expect(errors).toEqual([]);
  });
}

/** Position of everything that animates, to compare two moments. */
const snapshot = (page: Page) =>
  page.evaluate(() =>
    Array.from(
      document.querySelectorAll('.gate-col > div, .marquee-track, .letter, .shot, h2, h3, .btn, .index-row *')
    ).map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return [x, y, width, height].map((n) => Math.round(n * 10) / 10).join();
    })
  );

test('things move with the scroll only: not on their own and not on hover', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForTimeout(2200); // the opening sequence plays once

  const hero = await snapshot(page);
  await page.mouse.move(200, 760);
  await page.mouse.move(420, 780, { steps: 6 });
  await page.waitForTimeout(500);
  expect(await snapshot(page)).toEqual(hero);

  for (const target of ['.marquee-track', '.index-row >> nth=1', '#projects .btn >> nth=-1', 'footer .btn']) {
    const element = page.locator(target).first();
    await element.evaluate((el) =>
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 400, behavior: 'instant' })
    );
    await page.waitForTimeout(2200);
    const rest = await snapshot(page);
    await element.hover({ force: true });
    await page.waitForTimeout(500);
    expect(await snapshot(page), target).toEqual(rest);
  }
});

test('the screenshot wall and the tech strip travel with the scroll', async ({ page }) => {
  await page.goto('/');
  const x = (selector: string) =>
    page.locator(selector).first().evaluate((el) => getComputedStyle(el).transform);

  const wall = await x('.gate-col > div');
  await scrollToScreens(page, 0.8);
  await expect.poll(() => x('.gate-col > div')).not.toBe(wall);

  await page.locator('.marquee-track').evaluate((el) =>
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.8, behavior: 'instant' })
  );
  await page.waitForTimeout(800);
  const strip = await x('.marquee-track');
  await page.mouse.wheel(0, 300);
  await expect.poll(() => x('.marquee-track')).not.toBe(strip);
});
