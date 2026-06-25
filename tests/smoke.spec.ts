import { expect, test } from '@playwright/test';

// Smoke test for the scene flow: Loader -> Switzerland -> RoseReveal -> Envelope
test('scenes smoke flow', async ({ page }) => {
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

  // Wait for debug panel and initial scene marker
  const debugPanel = page.locator('div.fixed.top-4.right-4');
  await expect(debugPanel).toBeVisible({ timeout: 5000 });

  const sceneAttr = () => page.locator('[data-debug-scene]').first();
  await expect(sceneAttr()).toHaveAttribute('data-debug-scene', '0');

  // Advance using debug Next button
  const nextBtn = debugPanel.locator('text=Next');
  await nextBtn.click();
  await page.waitForTimeout(800);
  await expect(sceneAttr()).toHaveAttribute('data-debug-scene', '1');

  await nextBtn.click();
  await page.waitForTimeout(800);
  await expect(sceneAttr()).toHaveAttribute('data-debug-scene', '2');

  await nextBtn.click();
  await page.waitForTimeout(800);
  await expect(sceneAttr()).toHaveAttribute('data-debug-scene', '3');

  // Ensure fallback overlay is not visible
  await expect(page.locator('text=Animations failed to start')).toHaveCount(0);

  // Capture screenshots for verification
  await page.screenshot({ path: 'tests/artifacts/scene-0.png', fullPage: true });
  await page.screenshot({ path: 'tests/artifacts/scene-1.png', fullPage: true });
  await page.screenshot({ path: 'tests/artifacts/scene-2.png', fullPage: true });
  await page.screenshot({ path: 'tests/artifacts/scene-3.png', fullPage: true });
});
