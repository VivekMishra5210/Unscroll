import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

const answer = async (page: import('@playwright/test').Page, label: string) => {
  await page.getByLabel(label, { exact: true }).check();
  await page.getByRole('button', { name: /^(Next|See my picks)$/ }).click();
};

test('Tool Finder: Android + Instagram + free + pause gives the expected three picks', async ({ page }) => {
  await page.goto('/find/');
  await answer(page, 'My phone');
  await answer(page, 'Android phone');
  await answer(page, 'Instagram and Reels');
  await answer(page, 'Free only');
  await answer(page, 'A pause before opening');

  await expect(page.getByRole('heading', { name: 'Your top picks' })).toBeFocused();
  await expect(page.getByRole('heading', { level: 3 })).toHaveCount(3);
  for (const name of ['Android Digital Wellbeing', 'ScreenZen', "Instagram's built-in time tools"]) {
    await expect(page.getByRole('heading', { level: 3, name })).toBeVisible();
  }
  await expect(page.getByText('Plan B:').first()).toBeVisible();
  await expect(page).toHaveURL(/where=phone.*devices=android.*problem=instagram.*budget=free.*strict=2/);

  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
});

test('Tool Finder: shows an error when you skip a question, and works with the keyboard', async ({ page }) => {
  await page.goto('/find/');
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('alert')).toHaveText('Pick an answer to continue.');
  // Keyboard: arrow keys pick a radio, Enter submits.
  await page.getByLabel('My phone').focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByLabel('My laptop')).toBeChecked();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Question 2 of 5')).toBeVisible();
});

test('Tool Finder: a shared link opens straight to the results', async ({ page }) => {
  await page.goto('/find/?where=laptop&devices=windows,chrome&problem=youtube&budget=free&strict=1');
  await expect(page.getByRole('heading', { name: 'Your top picks' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3 }).first()).toHaveText('Unhook');
});
