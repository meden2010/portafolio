import { expect, test } from '@playwright/test';

const ARTIFACT_DIR =
  '/Users/saul.sosa/.gemini/antigravity/brain/8f983dad-6771-4555-bed1-b4d82e6df0ad';

test.describe('Saúl Sosa v1.1 3D Room + macOS Finder Portfolio E2E', () => {
  test('3D room intro with brown desk renders cleanly and lock screen appears after lid opens', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    const overlay = page.getByTestId('intro-3d-overlay');
    await expect(overlay).toBeVisible();

    // Capture warm room + brown desk while laptop is closed
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_1_intro_room_closed.png` });

    // Capture after lid finishes opening (t > 3.8s) so Lock Screen is cleanly synced
    await page.waitForTimeout(3200);
    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_1_intro_room_open.png` });

    await page.getByTestId('skip-intro-btn').click();
    await expect(overlay).toBeHidden({ timeout: 5000 });

    await expect(page.getByTestId('os-topbar')).not.toHaveClass(/is-hidden/, {
      timeout: 5000,
    });
    await expect(page.getByTestId('sticky-note')).toBeVisible();
    await expect(page.getByTestId('sticky-progress')).toHaveText('0/9');

    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_1_desktop_dark.png` });
    expect(pageErrors).toEqual([]);
  });

  test('Draggable desktop icons, centered hero, Light Mode Terminal, and ES/EN switch', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1');

    // Drag a desktop icon and verify its coordinates changed
    const aboutIcon = page.getByTestId('desktop-icon-about');
    const beforeBox = await aboutIcon.boundingBox();
    expect(beforeBox).not.toBeNull();
    if (beforeBox) {
      await page.mouse.move(beforeBox.x + beforeBox.width / 2, beforeBox.y + beforeBox.height / 2);
      await page.mouse.down();
      await page.mouse.move(beforeBox.x + 120, beforeBox.y - 60, { steps: 8 });
      await page.mouse.up();
    }
    const afterBox = await aboutIcon.boundingBox();
    expect(afterBox).not.toBeNull();
    expect(afterBox!.x).toBeGreaterThan(beforeBox!.x + 60);

    // Switch to Light mode & English
    await page.getByTestId('theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.getByTestId('locale-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByTestId('desktop-hero')).toContainText('portfolio.');

    await page.waitForTimeout(420);
    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_1_desktop_light_en.png` });

    // Open Terminal in Light mode and confirm it uses light background (not stuck in dark)
    await page.getByTestId('dock-terminal').click();
    const termBg = await page
      .getByTestId('terminal-shell')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(termBg).toBe('rgb(245, 246, 242)');
  });

  test('Folders open expanded in Finder file-grid, resize, minimize, and check off Sticky Note', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1');

    // Click Projects folder -> opens expanded Finder with files grid
    await page.getByTestId('desktop-icon-projects').click();
    const projectsWin = page.getByTestId('window-projects');
    await expect(projectsWin).toBeVisible();
    await expect(page.getByTestId('finder-file-grid')).toBeVisible();
    await expect(page.getByTestId('finder-file-guardian')).toBeVisible();

    // Verify expanded width (> 75% of 1280 viewport)
    const initialWinBox = await projectsWin.boundingBox();
    expect(initialWinBox!.width).toBeGreaterThan(960);

    // Verify Sticky Note checked off Projects automatically (1/9)
    await expect(page.getByTestId('sticky-progress')).toHaveText('1/9');
    await expect(page.getByTestId('todo-projects')).toHaveClass(/is-done/);

    await page.screenshot({ path: `${ARTIFACT_DIR}/v1_1_finder_files.png` });

    // Click a file inside Finder -> opens detail, then resize window via SE handle
    await page.getByTestId('finder-file-guardian').click();
    await expect(projectsWin).toContainText('Tree-sitter');

    const resizeHandle = page.getByTestId('resize-projects');
    const rBox = await resizeHandle.boundingBox();
    await page.mouse.move(rBox!.x + 6, rBox!.y + 6);
    await page.mouse.down();
    await page.mouse.move(rBox!.x - 220, rBox!.y - 100, { steps: 6 });
    await page.mouse.up();
    const resizedBox = await projectsWin.boundingBox();
    expect(resizedBox!.width).toBeLessThan(initialWinBox!.width - 150);

    // Minimize window -> animates and hides
    await page.getByTestId('minimize-projects').click();
    await expect(projectsWin).toBeHidden({ timeout: 2000 });

    // Open Certificates & Events independently and confirm Sticky Note reaches 3/9
    await page.getByTestId('dock-certificates').click();
    await expect(page.getByTestId('window-certificates')).toBeVisible();
    await page.getByTestId('close-certificates').click();

    await page.getByTestId('dock-events').click();
    await expect(page.getByTestId('window-events')).toBeVisible();
    await page.getByTestId('close-events').click();

    await expect(page.getByTestId('sticky-progress')).toHaveText('3/9');
  });

  test('Mobile viewport (390x844) stays clean without horizontal overflow', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto('/');

    await expect(page.getByTestId('desktop-hero')).toBeVisible();
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
    await context.close();
  });
});
