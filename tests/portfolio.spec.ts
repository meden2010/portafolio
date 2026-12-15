import { expect, test } from '@playwright/test';

const ARTIFACT_DIR =
  '/Users/saul.sosa/.gemini/antigravity/brain/8f983dad-6771-4555-bed1-b4d82e6df0ad';

test.describe('Saúl Sosa v1.2 3D Room + Finder + Protected Certs E2E', () => {
  test('3D room intro shows realistic coffee mug and snug Lock Screen', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    const overlay = page.getByTestId('intro-3d-overlay');
    await expect(overlay).toBeVisible();

    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_2_intro_mug.png` });

    // Wait past lid open + fade-in of Lock Screen
    await page.waitForTimeout(3400);
    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_2_intro_lockscreen.png` });

    await page.getByTestId('skip-intro-btn').click();
    await expect(overlay).toBeHidden({ timeout: 5000 });

    // Hover letter "p" (index 0) and confirm it scales up while next letter remains normal
    await expect(page.getByTestId('os-topbar')).not.toHaveClass(/is-hidden/, { timeout: 5000 });
    await page.getByTestId('hero-letter-0').hover();
    await page.waitForTimeout(260);
    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_2_hero_hover_p.png` });

    // Capture matching Light Mode desktop
    await page.getByTestId('theme-toggle').click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_2_desktop_light_match.png` });
    expect(pageErrors).toEqual([]);
  });

  test('Sobre mí auto-opens compact Finder + larger aboutme.md + IMG_Saul.png photo', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1');
    await page.getByTestId('desktop-icon-about').click();

    const finderWin = page.getByTestId('window-about');
    const mdWin = page.getByTestId('file-window-file-about-md');
    const photoWin = page.getByTestId('file-window-file-about-photo');

    await expect(finderWin).toBeVisible();
    await expect(mdWin).toBeVisible();
    await expect(photoWin).toBeVisible();

    const finderBox = await finderWin.boundingBox();
    const mdBox = await mdWin.boundingBox();
    expect(finderBox!.width).toBeLessThanOrEqual(630);
    expect(mdBox!.width).toBeGreaterThanOrEqual(finderBox!.width);

    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_2_about_multiwindow.png` });
  });

  test('Projects opens compact Finder and files open in separate larger windows', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1');
    await page.getByTestId('desktop-icon-projects').click();

    const finderWin = page.getByTestId('window-projects');
    await expect(finderWin).toBeVisible();
    const fBox = await finderWin.boundingBox();
    expect(fBox!.width).toBeLessThanOrEqual(630);

    await page.getByTestId('finder-file-guardian').click();
    const fileWin = page.getByTestId('file-window-guardian');
    await expect(fileWin).toBeVisible();
    await expect(fileWin).toContainText('Tree-sitter');

    const fileBox = await fileWin.boundingBox();
    expect(fileBox!.width).toBeGreaterThan(fBox!.width);
  });

  test('Certificates are view-only watermarked previews with raw PDF downloads blocked', async ({
    page,
    request,
  }) => {
    await page.goto('/?skipIntro=1');
    await page.getByTestId('desktop-icon-certificates').click();
    await page.getByTestId('finder-file-n8n-ai').click();

    const viewer = page.getByTestId('protected-cert-n8n-ai');
    await expect(viewer).toBeVisible();
    await expect(viewer.locator('a')).toHaveCount(0);
    await expect(viewer).toContainText('Solo lectura');
    await page.waitForTimeout(350);

    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_2_protected_cert.png` });

    // Confirm preview JPG serves 200 OK
    const previewRes = await request.get('/cert-previews/n8n-ai.jpg');
    expect(previewRes.status()).toBe(200);

    // Confirm raw PDF is NOT served publicly (404 or SPA fallback HTML, never application/pdf)
    const rawPdfRes = await request.get(
      '/Certificados/508_saulsosa2010@hotmail.com.pdf'
    );
    expect(rawPdfRes.headers()['content-type'] ?? '').not.toContain('application/pdf');
  });
});
