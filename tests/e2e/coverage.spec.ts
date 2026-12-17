import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('loading-overlay：最短展示与暴露对象', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-loading-overlay');
  await expect(scope).toBeVisible();
  await expect(page.locator('#coverage-loading-expose-log')).toHaveText('root=none｜spinner=none');
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-entry', {
    selector: '#coverage-loading-overlay',
    kind: 'focus',
  });

  await page.locator('#coverage-loading-expose-show').click();
  const overlay = page.locator('.u-loading-overlay');
  const overlayText = page.locator('.u-loading-overlay__text');
  await expect(overlay).toHaveCount(1);
  await expect(overlay).toBeVisible();
  await expect(overlayText).toHaveText('读取暴露对象');
  await expect(page.locator('#coverage-loading-expose-log')).toHaveText('root=set｜spinner=set');
  await captureStep(page, testInfo, '02-expose-open', {
    selector: '.u-loading-overlay__content',
    kind: 'focus',
  });
  await expect(overlay).toHaveCount(0, { timeout: 6000 });

  await page.locator('#coverage-loading-quick-show').click();
  await expect(overlay).toHaveCount(1);
  await expect(overlay).toBeVisible();
  await expect(overlayText).toHaveText('最短展示');
  await expect(page.locator('#coverage-loading-quick-state')).toHaveText('closed');
  await expect(overlay).toBeVisible();
  await captureStep(page, testInfo, '03-quick-holding', {
    selector: '.u-loading-overlay__text',
    kind: 'focus',
  });
  await expect(overlay).toHaveCount(0, { timeout: 6000 });
  await captureStep(page, testInfo, '04-quick-closed', {
    selector: '#coverage-loading-quick',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
