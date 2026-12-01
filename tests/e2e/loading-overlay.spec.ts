import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('loading-overlay：按钮触发遮罩', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('button', { name: '显示加载' }).click();
  await expect(page.locator('.u-loading-overlay')).toBeVisible();
  await captureStep(page, testInfo, '01-overlay');
  await expect(page.locator('.u-loading-overlay')).toBeHidden({ timeout: 5000 });
  expect(errors).toEqual([]);
});
