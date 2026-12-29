import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Multi-viewport safety net (Responsive, Performance & A11y)', () => {
  test('zero horizontal overflow and zero runtime/404 errors across viewports', async ({ page }) => {
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });

    const metrics = await page.evaluate(() => {
      const root = document.querySelector('.os-root') ?? document.documentElement;
      return {
        docOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        rootOverflow: root.scrollWidth - root.clientWidth,
      };
    });

    expect(pageErrors, 'Unexpected JS page errors').toEqual([]);
    expect(failedResponses, 'Failed HTTP responses (including favicon 404)').toEqual([]);
    expect(metrics.docOverflow, 'Document horizontal overflow').toBeLessThanOrEqual(0);
    expect(metrics.rootOverflow, 'Root container horizontal overflow').toBeLessThanOrEqual(0);
  });

  test('mobile and reduced-motion never download 3D model assets', async ({ page }, testInfo) => {
    const isMobileProject = testInfo.project.name.startsWith('mobile-');
    if (!isMobileProject) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
    }

    const threeDRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (
        url.includes('/models/macbook/') ||
        url.includes('/assets/three-') ||
        url.includes('/assets/MacBookScene-')
      ) {
        threeDRequests.push(url);
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    expect(threeDRequests, '3D model & Three.js bundle should not load on mobile or reduced-motion').toEqual(
      []
    );
  });

  test('no serious or critical axe-core accessibility violations on landing', async ({ page }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical'
    );

    expect(
      seriousOrCritical.map((v) => `${v.impact}: ${v.id} (${v.nodes.length} nodes)`),
      'Serious/critical axe-core violations'
    ).toEqual([]);
  });

  test('Open Graph and favicon metadata are present and served', async ({ page, request }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'domcontentloaded' });

    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
    const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content');
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    const iconHref = await page.locator('link[rel="icon"]').getAttribute('href');

    expect(ogTitle).toBeTruthy();
    expect(ogDesc).toBeTruthy();
    expect(ogImage).toBeTruthy();
    expect(iconHref).toBeTruthy();

    if (ogImage) {
      const ogUrl = ogImage.startsWith('http') ? new URL(ogImage).pathname : ogImage;
      const res = await request.get(ogUrl);
      expect(res.status(), `og:image ${ogUrl} should be served`).toBe(200);
    }
    if (iconHref) {
      const res = await request.get(iconHref);
      expect(res.status(), `favicon ${iconHref} should be served`).toBe(200);
    }
  });

  test('CV direct download + native <dialog> picker with all 4 versions and Escape close', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });

    const primaryLink = page.getByTestId('topbar-cv-primary');
    await expect(primaryLink).toHaveAttribute('href', /Saul_Sosa_CV_Moderno\.pdf/);

    await page.getByTestId('topbar-cv-more').click();
    const modal = page.getByTestId('cv-modal');
    await expect(modal).toBeVisible();
    await expect(page.getByTestId('cv-option-modern_es')).toBeVisible();
    await expect(page.getByTestId('cv-option-ats_es')).toBeVisible();
    await expect(page.getByTestId('cv-option-modern_en')).toBeVisible();
    await expect(page.getByTestId('cv-option-ats_en')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  });

  test('mobile sheet navigation, unified About, >=44px close button, and Back button dismiss', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('mobile-'), 'Mobile-only flow');

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });

    await expect(page.getByTestId('mobile-tabbar')).toBeVisible();
    await expect(page.getByTestId('sticky-note')).toBeHidden();

    // Opening About on mobile opens 1 unified window (not 3 stacked windows)
    await page.getByTestId('desktop-icon-about').click();
    await expect(page.getByTestId('window-about')).toBeVisible();
    await expect(page.getByTestId('file-window-file-about-photo')).toHaveCount(0);

    // Explicit mobile close button >= 44x44px (wait for windowPop animation to settle)
    const closeBtn = page.getByTestId('mobile-close-about');
    await expect(closeBtn).toBeVisible();
    await page.waitForTimeout(260);
    const box = await closeBtn.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);

    // Browser Back button closes the sheet instead of leaving the site
    await page.goBack();
    await expect(page.getByTestId('window-about')).toBeHidden();
    expect(page.url()).toContain('127.0.0.1:4173');
  });

  test('desktop Escape closes topmost window and Close All clears multiple windows', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile-'), 'Desktop/tablet flow');

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });

    await page.getByTestId('desktop-icon-projects').click();
    await expect(page.getByTestId('window-projects')).toBeVisible();
    await expect(page.getByTestId('window-projects')).toContainText('Guardian');

    await page.getByTestId('dock-contact').click();
    await expect(page.getByTestId('window-contact')).toBeVisible();

    // Close All button appears when >= 2 windows are open
    await expect(page.getByTestId('close-all-windows')).toBeVisible();

    // Escape closes topmost window (Contact) while keeping Projects open
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('window-contact')).toBeHidden();
    await expect(page.getByTestId('window-projects')).toBeVisible();

    // Second Escape closes Projects
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('window-projects')).toBeHidden();
  });

  test('Terminal keeps input focus on open and Escape inside input does not close window', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile-'), 'Desktop keyboard flow');

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('dock-terminal').click();

    const termWin = page.getByTestId('window-terminal');
    const termInput = page.getByTestId('terminal-input');
    await expect(termWin).toBeVisible();
    await expect(termInput).toBeFocused();

    // Escape while typing in an editable input should NOT close the window
    await termInput.fill('whoami');
    await page.keyboard.press('Escape');
    await expect(termWin).toBeVisible();
    await expect(termInput).toHaveValue('whoami');

    // Focusing window chrome (non-editable) allows Escape to close it
    await termInput.blur();
    await termWin.focus();
    await page.keyboard.press('Escape');
    await expect(termWin).toBeHidden();
  });

  test('CvModal dismisses when clicking outside on the backdrop', async ({ page }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('topbar-cv-more').click();

    const modal = page.getByTestId('cv-modal');
    await expect(modal).toBeVisible();

    // Click near the top-left viewport corner, outside the centered <dialog>
    await page.mouse.click(4, 4);
    await expect(modal).toBeHidden();
  });

  test('SEO structured data (JSON-LD Person) and robots.txt are valid', async ({
    page,
    request,
  }) => {
    await page.goto('/?skipIntro=1', { waitUntil: 'domcontentloaded' });
    const ldJsonRaw = await page.locator('script[type="application/ld+json"]').textContent();
    expect(ldJsonRaw).toBeTruthy();
    const ldJson = JSON.parse(ldJsonRaw!);
    expect(ldJson['@type']).toBe('ProfilePage');
    expect(ldJson.mainEntity?.['@type']).toBe('Person');
    expect(ldJson.mainEntity?.name).toContain('Saúl Sosa');

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
  });

  test('Terminal supports ArrowUp history and Tab autocomplete', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile-'), 'Desktop keyboard flow');

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });
    await page.getByTestId('dock-terminal').click();

    const termInput = page.getByTestId('terminal-input');
    await expect(termInput).toBeFocused();

    // Tab autocomplete
    await termInput.fill('who');
    await page.keyboard.press('Tab');
    await expect(termInput).toHaveValue('whoami');

    // Submit and recall via ArrowUp
    await page.keyboard.press('Enter');
    await expect(termInput).toHaveValue('');
    await page.keyboard.press('ArrowUp');
    await expect(termInput).toHaveValue('whoami');
  });

  test('Sticky note starts collapsed, Close All supports Undo, and QuickLauncher shows window status', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile-'), 'Desktop workspace UX flow');

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });

    // Sticky note starts collapsed by default
    await expect(page.getByTestId('sticky-note')).toHaveClass(/is-collapsed/);
    await expect(page.getByTestId('sticky-note-toggle')).toHaveAttribute('aria-expanded', 'false');

    // Open two windows, trigger Close All, then Undo to restore both
    await page.getByTestId('desktop-icon-projects').click();
    await page.getByTestId('dock-contact').click();
    await expect(page.getByTestId('window-projects')).toBeVisible();
    await expect(page.getByTestId('window-contact')).toBeVisible();

    await page.getByTestId('close-all-windows').click();
    await expect(page.getByTestId('window-projects')).toBeHidden();
    await expect(page.getByTestId('window-contact')).toBeHidden();
    await expect(page.getByTestId('undo-close-all-toast')).toBeVisible();

    await page.getByTestId('undo-close-all-btn').click();
    await expect(page.getByTestId('window-projects')).toBeVisible();
    await expect(page.getByTestId('window-contact')).toBeVisible();

    // Open QuickLauncher and verify open status badge & reset action
    await page.getByTestId('topbar-quick-launcher').click();
    const launcher = page.getByTestId('quick-launcher');
    await expect(launcher).toBeVisible();
    await expect(launcher).toContainText('Abierta');
    await expect(launcher).toContainText('Restablecer diseño de ventanas');
    await page.keyboard.press('Escape');
    await expect(launcher).toBeHidden();
  });
});
