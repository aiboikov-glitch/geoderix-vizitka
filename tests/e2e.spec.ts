import { expect, test } from '@playwright/test';

test.describe('E2E: пользовательские сценарии сайта-визитки', () => {
  test('переключение светлой и тёмной темы сохраняется после перезагрузки', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const html = page.locator('html');
    const initialTheme = await html.getAttribute('data-theme');
    const targetTheme = initialTheme === 'dark' ? 'light' : 'dark';

    await page.getByRole('button', { name: 'Переключить тему' }).click();
    await expect(html).toHaveAttribute('data-theme', targetTheme);

    await page.reload({ waitUntil: 'networkidle' });
    await expect(html).toHaveAttribute('data-theme', targetTheme);

    // Возвращаем исходную тему
    await page.getByRole('button', { name: 'Переключить тему' }).click();
    await expect(html).toHaveAttribute('data-theme', initialTheme ?? 'light');
  });

  test('модальное окно кейса открывается по кнопке и закрывается по Escape', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    await page.getByRole('button', { name: 'Разобрать кейс' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Автомобильная дорога М-11 «Нева»');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('аккордеон FAQ раскрывает и сворачивает ответы', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const secondQuestion = page.getByRole('button', {
      name: /Почему так дорого\?/,
    });
    await expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');

    await secondQuestion.click();
    await expect(secondQuestion).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#faq-2-panel')).toBeVisible();

    await secondQuestion.click();
    await expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');
  });

  test('контактная форма валидирует пустой ввод и формирует черновик при валидных данных', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const submitButton = page.locator('#contact button[type="submit"]');
    await submitButton.click();

    await expect(page.locator('#contact-name-error')).toBeVisible();
    await expect(page.locator('#contact-channel-error')).toBeVisible();
    await expect(page.locator('#contact-details-error')).toBeVisible();

    await page.locator('#contact-name').fill('Мария Волкова');
    await page.locator('#contact-channel').fill('maria@studio.ru');
    await page.locator('#contact-details').fill('Нужен корпоративный сайт-визитка с кейсами за две недели.');
    await submitButton.click();

    await expect(page.getByText('Черновик приглашения сформирован')).toBeVisible();
    await expect(page.getByText('Спасибо, Мария Волкова')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Написать в Telegram' })).toBeVisible();
  });

  test('мобильная навигация имеет достаточный тач-таргет и открывает меню', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const menuButton = page.getByRole('button', { name: 'Открыть меню' });
    await expect(menuButton).toBeVisible();
    const box = await menuButton.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);

    await menuButton.click();
    const mobileNav = page.locator('#mobile-navigation');
    await expect(mobileNav).toBeVisible();

    await mobileNav.getByRole('link', { name: 'Кейсы' }).click();
    await expect(mobileNav).toBeHidden();
  });

  test('при prefers-reduced-motion: reduce контент сразу видим без сбоев', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });

    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    const h1Opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
    expect(h1Opacity).toBe('1');

    const contactSection = page.locator('#contact');
    await contactSection.scrollIntoViewIfNeeded();
    const contactOpacity = await contactSection.evaluate((el) => getComputedStyle(el).opacity);
    expect(contactOpacity).toBe('1');
  });
});
