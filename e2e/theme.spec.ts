import { expect, test } from '@playwright/test';

test.use({ colorScheme: 'light' });

test('the toolbar switches themes and remembers the selection after reload', async ({
  page,
}) => {
  await page.goto('/');
  const root = page.locator('html');
  const light = page.getByRole('button', { name: 'Light theme' });
  const dark = page.getByRole('button', { name: 'Dark theme' });

  await expect(root).toHaveAttribute('data-theme', 'light');
  await dark.click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expect(light).toHaveAttribute('aria-pressed', 'false');

  await page.reload();
  await expect(dark).toHaveAttribute('aria-pressed', 'true');
  await expect(root).toHaveAttribute('data-theme', 'dark');

  await light.click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(light).toHaveAttribute('aria-pressed', 'true');
  await expect(dark).toHaveAttribute('aria-pressed', 'false');
});
