import { expect, test } from '@playwright/test';

test.describe('Saúl Sosa Desktop OS Core Flows', () => {
  test('Desktop theme toggle and hero letter hover work without page errors', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile-'), 'Desktop-only flow');

    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await expect(page.getByTestId('os-topbar')).not.toHaveClass(/is-hidden/);

    await page.getByTestId('hero-letter-0').hover();
    await page.getByTestId('theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.getByTestId('locale-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    expect(pageErrors).toEqual([]);
  });

  test('Sobre mí on desktop opens Finder + about_me/sobre_mi.md + IMG_Saul.png', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile-'), 'Desktop multi-window flow');

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('desktop-icon-about').click();

    await expect(page.getByTestId('window-about')).toBeVisible();
    if (!testInfo.project.name.startsWith('tablet-')) {
      await expect(page.getByTestId('file-window-file-about-md')).toBeVisible();
      await expect(page.getByTestId('file-window-file-about-photo')).toBeVisible();
    }
  });

  test('Projects opens direct split-pane viewer with Guardian & Case Studies', async ({ page }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('desktop-icon-projects').click();

    const projectsWin = page.getByTestId('window-projects');
    await expect(projectsWin).toBeVisible();
    await expect(projectsWin).toContainText('Guardian');
    await projectsWin.getByTestId('finder-item-guardian').click();
    await expect(projectsWin).toContainText('Tree-sitter');
  });

  test('Skills opens SystemMonitor directly without intermediate 1-file Finder', async ({ page }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('desktop-icon-skills').click();

    const skillsWin = page.getByTestId('window-skills');
    await expect(skillsWin).toBeVisible();
    await expect(skillsWin).toContainText('Playwright');
  });

  test('Certificates are view-only watermarked previews with raw PDF downloads blocked', async ({
    page,
    request,
  }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('desktop-icon-certificates').click();
    await page.getByTestId('finder-file-n8n-ai').click();

    const viewer = page.getByTestId('protected-cert-n8n-ai');
    await expect(viewer).toBeVisible();
    await expect(viewer.locator('a')).toHaveCount(0);
    await expect(viewer).toContainText('Solo lectura');

    const previewRes = await request.get('/cert-previews/n8n-ai.jpg');
    expect(previewRes.status()).toBe(200);

    const rawPdfRes = await request.get(
      '/Certificados/508_saulsosa2010@hotmail.com.pdf'
    );
    expect(rawPdfRes.headers()['content-type'] ?? '').not.toContain('application/pdf');
  });

  test('Project diagrams expand in lightbox while personal photos stay non-expandable', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });

    // Open Projects and expand diagram
    await page.getByTestId('desktop-icon-projects').click();
    const projectsWin = page.getByTestId('window-projects');
    await expect(projectsWin).toBeVisible();
    const expandBtn = projectsWin.getByTestId('expandable-image').first();
    await expect(expandBtn).toBeVisible();
    await expandBtn.click();

    const lightbox = page.getByTestId('image-lightbox');
    await expect(lightbox).toBeVisible();
    await page.getByTestId('image-lightbox-zoom').click();
    await page.keyboard.press('Escape');
    await expect(lightbox).toBeHidden();

    // Personal photos inside About should not be expandable
    await page.keyboard.press('Escape');
    await page.getByTestId('desktop-icon-about').click();
    await expect(page.getByTestId('expandable-image')).toHaveCount(0);
  });

  test('Experience client cards omit duration/period text', async ({ page }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('desktop-icon-experience').click();
    const expWin = page.getByTestId('window-experience');
    await expect(expWin).toBeVisible();
    // Client cards no longer render "Sector · Period" with "·"
    const clientSection = expWin.getByText('Clientes y Empresas').locator('..');
    await expect(clientSection).not.toContainText(' · ');
  });

  test('Events opens direct split-pane viewer like Projects and switches between events', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('desktop-icon-events').click();

    const eventsWin = page.getByTestId('window-events');
    await expect(eventsWin).toBeVisible();
    await expect(eventsWin.getByTestId('finder-events')).toBeVisible();
    await expect(eventsWin).toContainText('Nexo');

    await eventsWin.getByTestId('finder-event-mty-techweek-2026').click();
    await expect(eventsWin.getByTestId('event-detail-mty-techweek-2026')).toBeVisible();
    await expect(eventsWin).toContainText('Monterrey TechWeek');
  });
});
