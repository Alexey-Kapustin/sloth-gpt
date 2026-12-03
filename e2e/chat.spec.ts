import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('a new conversation keeps both messages after reload', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'New chat', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'How can I help you today?' }),
  ).toBeVisible();
  const draft = page.getByRole('textbox', { name: 'Message' });
  const title = 'Hello from Playwright';
  await draft.fill(title);
  await page.getByRole('button', { name: 'Send message' }).click();

  const conversation = page.getByRole('article');
  const reply = 'Hello! What would you like to work on today?';
  await expect(conversation.getByText(reply, { exact: true })).toBeVisible();
  await expect(draft).toHaveValue('');

  await page.reload();
  await page.getByRole('button', { name: title, exact: true }).click();
  await expect(conversation.getByText(title, { exact: true })).toBeVisible();
  await expect(conversation.getByText(reply, { exact: true })).toBeVisible();
});

test('the composer prevents sending a whitespace-only message', async ({
  page,
}) => {
  const draft = page.getByRole('textbox', { name: 'Message' });
  const send = page.getByRole('button', { name: 'Send message' });
  await draft.fill('Hello');
  await expect(send).toBeEnabled();
  await draft.fill('   ');
  await expect(send).toBeDisabled();
});

test('Escape closes the mobile sidebar and restores menu focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole('button', { name: 'Toggle sidebar' });
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(
    page.getByRole('button', { name: 'Close sidebar' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
});
