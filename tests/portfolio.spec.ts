import AxeBuilder from '@axe-core/playwright';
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

  for (const lang of ['es', 'en'] as const) {
    test(`Meden opens from Terminal with autonomy rules and no repo link (${lang})`, async ({ page }) => {
      await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
      await page.getByTestId('desktop-icon-terminal').click();
      const terminalInput = page.getByTestId('window-terminal').locator('input');
      await terminalInput.fill(`lang ${lang}`);
      await terminalInput.press('Enter');
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await terminalInput.fill('open me');
      await terminalInput.press('Tab');
      await expect(terminalInput).toHaveValue('open meden');
      await terminalInput.press('Enter');

      const projectsWin = page.getByTestId('window-projects');
      await expect(projectsWin.getByTestId('finder-item-meden')).toHaveAttribute('aria-current', 'true');
      await expect(projectsWin.getByRole('heading', { name: 'Meden', level: 2 })).toBeVisible();

      const autonomy = projectsWin.getByTestId('autonomy-panel');
      await expect(autonomy).toContainText(
        lang === 'es' ? 'está configurado para pedir confirmación' : 'is configured to ask for confirmation'
      );
      await expect(autonomy.getByRole('heading', { level: 4 })).toHaveCount(3);
      await expect(projectsWin.locator('.finder-content a')).toHaveCount(0);

      const diagram = projectsWin.locator(`img[src$="meden-diagram-${lang}.png"]`);
      await diagram.scrollIntoViewIfNeeded();
      await expect
        .poll(() => diagram.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);

      const screenshot = projectsWin.locator('img[src$="meden-telegram.webp"]');
      await screenshot.scrollIntoViewIfNeeded();
      await expect
        .poll(() => screenshot.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);

      const overflow = await projectsWin
        .locator('.finder-content')
        .evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);

      const axe = await new AxeBuilder({ page })
        .include('[data-testid="window-projects"] .finder-content')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(
        axe.violations
          .filter((v) => v.impact === 'serious' || v.impact === 'critical')
          .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)
      ).toEqual([]);
    });
  }
});
