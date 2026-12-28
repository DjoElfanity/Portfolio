import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Jad Elfanity/);
  });

  test('should display the header', async ({ page }) => {
    const header = page.locator('header');
    await expect(header).toBeVisible();
  });

  test('should display the main content', async ({ page }) => {
    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('should have correct meta description', async ({ page }) => {
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute(
      'content',
      /Full-Stack Software Engineer/
    );
  });
});

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should have navigation links', async ({ page }) => {
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });

  test('should scroll to sections when clicking nav links', async ({ page }) => {
    const aboutLink = page.locator('nav a[href="#about"]').first();
    if (await aboutLink.isVisible()) {
      await aboutLink.click();
      const aboutSection = page.locator('#about');
      await expect(aboutSection).toBeInViewport({ timeout: 5000 });
    }
  });
});

test.describe('Responsive Design', () => {
  test('should display correctly on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('should display correctly on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('should display correctly on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });
});

test.describe('Contact links', () => {
  test('should point to the right profile, email and phone', async ({ page }) => {
    await page.goto('/');
    const linkedin = page.getByRole('link', { name: 'LinkedIn' });
    await expect(linkedin).toHaveCount(2);
    for (const link of await linkedin.all()) {
      await expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/jadelfanity');
    }
    await expect(page.locator('a[href="tel:+212644071887"]')).toBeAttached();
    await expect(page.locator('a[href="mailto:jadfanitypro@gmail.com"]').first()).toBeAttached();
  });
});

test.describe('No horizontal overflow', () => {
  for (const width of [320, 375, 430, 640, 768, 1024, 1440]) {
    test(`should fit a ${width}px wide screen`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');
      await expect(page.locator('#contact')).toBeAttached();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBe(0);
    });
  }
});

test.describe('Mobile menu', () => {
  test('should open and lead to a section', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const link = page.locator('header').getByRole('link', { name: 'Skills' });
    await expect(link).toBeVisible();
    await expect(link.locator('..')).toHaveCSS('opacity', '1');
    await link.click();
    await expect(page.locator('#skills')).toBeInViewport({ timeout: 5000 });
  });
});

test.describe('Accessibility', () => {
  test('should have proper lang attribute', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('lang', 'en');
  });

  test('should have main landmark', async ({ page }) => {
    await page.goto('/');
    const main = page.locator('main');
    await expect(main).toBeVisible();
  });
});

test.describe('Performance', () => {
  test('should load within reasonable time', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    const loadTime = Date.now() - startTime;

    expect(loadTime).toBeLessThan(10000);
  });
});
