import { test, expect } from '@playwright/test';

test.describe('Nexford Digital Agency Smoke Suite', () => {
  test('Home page renders hero, headline, and metrics', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Nexford Digital/);

    // Verify hero text
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('We engineer the digital systems that power market leaders');

    // Verify metrics
    await expect(page.getByText('Custom Enterprise Systems')).toBeVisible();
    await expect(page.getByText('Production')).toBeVisible();
  });

  test('Navigation links work cleanly', async ({ page }) => {
    await page.goto('/');

    // Navigate to Projects
    await page.click('nav >> text=Projects');
    await expect(page).toHaveURL(/\/projects/);

    // Navigate to Systems
    await page.click('nav >> text=Systems');
    await expect(page).toHaveURL(/\/systems/);
    await expect(page.locator('h1')).toContainText('Enterprise Systems');

    // Navigate to About
    await page.click('nav >> text=About');
    await expect(page).toHaveURL(/\/about/);
    await expect(page.locator('h1')).toContainText('About Nexford Digital');
  });

  test('Project case study page loads details, mockup, and modules', async ({ page }) => {
    await page.goto('/projects/billing-erp');
    await expect(page.locator('h1')).toContainText('Nexford Billing ERP');
    await expect(page.getByText('System Overview')).toBeVisible();
  });

  test('Command palette opens on search click and closes on escape', async ({ page }) => {
    await page.goto('/');
    await page.click('button:has-text("Search")');
    const input = page.locator('input[placeholder*="Search"]');
    await expect(input).toBeVisible();

    // Type query
    await input.fill('Billing');
    await expect(page.getByText('Nexford Billing ERP')).toBeVisible();

    // Close on Escape
    await page.keyboard.press('Escape');
    await expect(input).not.toBeVisible();
  });
});
