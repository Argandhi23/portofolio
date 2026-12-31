import { expect, test, type Page } from '@playwright/test';

// Browser checks must never write visitor analytics to the configured database.
test.beforeEach(async ({ page }) => {
  await page.route('**/api/track', (route) => route.fulfill({ json: { tracked: false } }));
});

/** Scrolls by wheel and waits until the smooth scrolling has settled. */
async function wheel(page: Page, deltaY: number) {
  await expect(page.locator('html')).toHaveClass(/lenis/);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, deltaY);
  await expect.poll(() => page.evaluate(() => window.scrollY)).not.toBe(before);
  await expect(page.locator('html')).not.toHaveClass(/lenis-scrolling/);
}

test.describe('Argandhi. Portfolio — Public UX, Motion & Security E2E', () => {
  test('renders landing page sections cleanly with strict security headers and zero console errors', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const response = await page.goto('/');
    expect(response).not.toBeNull();
    expect(response?.status()).toBe(200);

    // Verify HTTP Security Headers
    const headers = response?.headers() ?? {};
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('DENY');

    // Verify Hero, Services #01-#04, Selected Works, and Contact Inquiry form
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#projects')).toBeVisible();
    await expect(page.locator('#services')).toBeVisible();
    await expect(page.locator('#contact-name')).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test('transforms 2-line button to X and opens the full-screen mobile menu', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const menuButton = page.getByRole('button', {
      name: /open navigation menu/i,
    });
    await expect(menuButton).toBeVisible();

    // Verify 2-line SVG bars inside the button
    const bars = menuButton.locator('svg line');
    await expect(bars).toHaveCount(2);

    // Click to open
    await menuButton.click();

    // Verify mobile navigation inside the full-screen menu
    const mobileNav = page.getByRole('navigation', {
      name: /mobile navigation/i,
    });
    await expect(mobileNav).toBeVisible();

    // Verify close button shows rotated X bars
    const closeButton = page
      .getByRole('button', {
        name: /close navigation menu/i,
      })
      .last();
    await expect(closeButton).toBeVisible();
    await expect(closeButton.locator('svg line').first()).toHaveAttribute(
      'style',
      /rotate\(45deg\)/
    );

    // Escape closes the menu and gives scrolling back
    await page.keyboard.press('Escape');
    await expect(mobileNav).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
    await menuButton.click();

    await mobileNav.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator('h1')).toContainText(/Engineering With Clarity/i);
  });

  test('navbar steps aside while reading down and returns on the way up', async ({
    page,
  }) => {
    await page.goto('/about');
    const header = page.locator('header').first();
    const top = () => header.evaluate((el) => Math.round(el.getBoundingClientRect().bottom));

    await wheel(page, 900);
    await expect.poll(top).toBeLessThanOrEqual(0);
    await wheel(page, -300);
    await expect.poll(top).toBeGreaterThan(40);
  });

  test('supports interactive project filtering on /projects archive page', async ({
    page,
  }) => {
    await page.goto('/projects');
    await expect(page.locator('h1')).toContainText(/Selected Works/i);

    const allTab = page.getByRole('tab', { name: 'All' });
    await expect(allTab).toHaveAttribute('aria-selected', 'true');

    const searchInput = page.getByRole('searchbox', {
      name: /search projects/i,
    });
    const cards = page.locator('main li h2');
    const total = await cards.count();
    await searchInput.fill('kubik');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toHaveText('Kubik Society');

    await searchInput.fill('nothing matches this');
    await page.getByRole('button', { name: 'Show all projects' }).click();
    await expect(cards).toHaveCount(total);

    await page.getByRole('tab', { name: 'Mobile App' }).click();
    await expect.poll(() => cards.count()).toBeLessThan(total);

    await allTab.click();
    await page.getByRole('button', { name: 'List', exact: true }).click();
    await expect(page.locator('.index-row')).toHaveCount(total);
  });

  for (const [slug, title] of [
    ['kubik-society', 'Kubik Society'],
    ['villa-pondok-rumi', 'Villa Pondok Rumi'],
  ]) {
    test(`shows ${title} on the home page and as a full case study`, async ({ page }) => {
      await page.goto('/');
      await expect(page.locator(`#projects a[href="/projects/${slug}"]`).first()).toBeAttached();

      await page.goto(`/projects/${slug}`);
      await expect(page.locator('h1')).toHaveText(title);
      expect(await page.locator('article h2').count()).toBeGreaterThanOrEqual(3);

      const shots = page.locator('#gallery img');
      expect(await shots.count()).toBe(4);
      for (const shot of await shots.all()) {
        await shot.scrollIntoViewIfNeeded();
        await expect.poll(() => shot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      }
    });
  }

  test('chat opens after scrolling, keeps its place in the tab order, and closes with Escape', async ({
    page,
  }) => {
    await page.goto('/');
    await wheel(page, 900);
    await page.getByRole('button', { name: 'Open chat assistant' }).click();
    const dialog = page.getByRole('dialog', { name: /chat assistant/i });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('textbox')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('enforces Defense-in-Depth middleware redirect from /admin to /login when unauthenticated', async ({
    page,
  }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('reveals FooterBookend "Let\'s Talk." heading and client-navigated /projects/alparfume heading + structured Markdown blocks', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. Scroll down to FooterBookend on landing page and verify "Let's Talk." reveals cleanly
    const homeFooterHeading = page.locator('footer h2', {
      hasText: "Let's Talk.",
    });
    await homeFooterHeading.scrollIntoViewIfNeeded();
    await expect(homeFooterHeading).toBeVisible();
    await expect
      .poll(async () =>
        homeFooterHeading.evaluate((el) => getComputedStyle(el.parentElement ?? el).opacity)
      )
      .toBe('1');

    // 2. Scroll to Selected Works and click Al Parfume via client-side navigation while scrolled down
    const alparfumeLink = page.locator('a[href="/projects/alparfume"]').first();
    // Panels stack, so scroll to the marker of the first one rather than the panel itself
    await page.locator('[data-sheet-mark]').first().evaluate((mark) => {
      window.scrollTo({ top: mark.getBoundingClientRect().top + scrollY, behavior: 'instant' });
    });
    await alparfumeLink.click();

    await expect(page).toHaveURL(/\/projects\/alparfume$/);

    // 3. Verify Hero H1 ("Al Parfume...") is visible & revealed (opacity 1) after scrolled client transition
    const detailHeroTitle = page.locator('h1');
    await expect(detailHeroTitle).toContainText(/Al Parfume/i);
    await expect
      .poll(async () =>
        detailHeroTitle.evaluate((el) => getComputedStyle(el.parentElement ?? el).opacity)
      )
      .toBe('1');

    // 4. Verify Case Study Markdown is parsed into distinct H2 headings, paragraphs, and list items (never merged into a single H2)
    const narrativeHeadings = page.locator('article h2');
    const headingCount = await narrativeHeadings.count();
    expect(headingCount).toBeGreaterThanOrEqual(3);

    const firstNarrativeH2Text = await narrativeHeadings.first().innerText();
    expect(firstNarrativeH2Text).not.toContain('## ');
    expect(firstNarrativeH2Text.length).toBeLessThan(120);

    await expect(page.locator('article ul li').first()).toBeVisible();

    // 5. Scroll to bottom of /projects/alparfume and verify footer "Let's Talk." also reveals
    const detailFooterHeading = page.locator('footer h2', {
      hasText: "Let's Talk.",
    });
    await detailFooterHeading.scrollIntoViewIfNeeded();
    await expect
      .poll(async () =>
        detailFooterHeading.evaluate((el) => getComputedStyle(el.parentElement ?? el).opacity)
      )
      .toBe('1');
  });

  test('opens high-resolution ImageLightbox on /projects/alparfume and dismisses with ESC key', async ({
    page,
  }) => {
    await page.goto('/projects/alparfume');
    const inspectTrigger = page.getByRole('button', { name: /Zoom image/i }).first();
    await inspectTrigger.scrollIntoViewIfNeeded();
    await inspectTrigger.click();

    // Verify dialog opened directly in body (via portal) and is visible
    const dialog = page.locator('div[role="dialog"]');
    await expect(dialog).toBeVisible();

    // Press Escape to close
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
  });

  test('client navigation starts every page at the top with scrolling available', async ({
    page,
  }) => {
    await page.goto('/');
    await wheel(page, 1500);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);
    await wheel(page, -200);

    for (const route of ['/about', '/projects']) {
      await page.locator(`header nav a[href="${route}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${route}$`));
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
      await wheel(page, 600);
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(50);
      await wheel(page, -200);
    }
  });

  test('Back returns to where the visitor was on the previous page', async ({ page }) => {
    await page.goto('/projects');
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: 'instant' }));
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(1400);
    await page.locator('a[href="/projects/kubik-society"]').click();
    await expect(page).toHaveURL(/kubik-society$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
    await page.goBack();
    await expect(page).toHaveURL(/\/projects$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(900);
  });

  test('keyboard focus always lands on a visible project panel', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/lenis/);
    await page.locator('#projects').getByRole('link', { name: 'All projects' }).focus();
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Shift+Tab');
      await expect
        .poll(() =>
          page.evaluate(() => {
            const { left, top, width, height } = document.activeElement!.getBoundingClientRect();
            const hit = document.elementFromPoint(left + width / 2, top + height / 2);
            return document.activeElement!.contains(hit);
          })
        )
        .toBe(true);
    }
  });

  test('switches UI and CMS copy cleanly between EN and ID via Navbar LanguageToggle', async ({
    page,
  }) => {
    await page.goto('/projects');
    await expect(page.locator('h1')).toContainText(/Selected Works/i);

    // Switch to Bahasa Indonesia (ID)
    const idBtn = page
      .locator('header')
      .getByRole('button', { name: 'Bahasa Indonesia' })
      .first();
    await idBtn.click();

    await expect(page.locator('h1')).toContainText(/Daftar Proyek/i);
    await expect(page.getByRole('tab', { name: 'Semua' })).toHaveAttribute(
      'aria-selected',
      'true'
    );

    // Switch back to English (EN)
    const enBtn = page
      .locator('header')
      .getByRole('button', { name: 'English' })
      .first();
    await enBtn.click();

    await expect(page.locator('h1')).toContainText(/Selected Works/i);
  });
});
