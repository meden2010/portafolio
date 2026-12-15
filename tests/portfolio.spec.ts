import { expect, test } from '@playwright/test';

const ARTIFACT_DIR =
  '/Users/saul.sosa/.gemini/antigravity/brain/8f983dad-6771-4555-bed1-b4d82e6df0ad';

test.describe('Saúl Sosa 3D + OS Portfolio E2E', () => {
  test('3D intro renders and skip transitions cleanly to desktop', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    const overlay = page.getByTestId('intro-3d-overlay');
    await expect(overlay).toBeVisible();

    // Let 3D MacBook load (closed -> opening -> lock screen typing password)
    await page.waitForTimeout(1100);
    await page.screenshot({ path: `${ARTIFACT_DIR}/e2e_1a_intro_closed.png` });
    await page.waitForTimeout(2800);
    await page.screenshot({ path: `${ARTIFACT_DIR}/e2e_1_intro_3d.png` });

    await page.getByTestId('skip-intro-btn').click();
    await expect(overlay).toBeHidden({ timeout: 5000 });

    // Wait for Liquid Glass reveal to settle and chrome to appear
    await expect(page.getByTestId('os-topbar')).not.toHaveClass(/is-hidden/, {
      timeout: 5000,
    });
    await expect(page.getByTestId('sticky-note')).toBeVisible();
    await expect(page.getByTestId('desktop-hero')).toContainText('portafolio.');

    await page.screenshot({ path: `${ARTIFACT_DIR}/e2e_2_desktop_dark.png` });
    expect(pageErrors).toEqual([]);
  });

  test('Theme toggle (Dark/Light) and Language toggle (ES/EN) work across UI', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');

    // Switch to Light mode
    await page.getByTestId('theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    // Switch to English
    await page.getByTestId('locale-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByTestId('desktop-hero')).toContainText('welcome to my');
    await expect(page.getByTestId('desktop-hero')).toContainText('portfolio.');
    await expect(page.getByTestId('sticky-note')).toContainText('Build QA department from scratch');

    await page.waitForTimeout(350);
    await page.screenshot({ path: `${ARTIFACT_DIR}/e2e_3_desktop_light_en.png` });
  });

  test('Finder 2-pane Projects, separated Certificates & Events, Skills, and Terminal CLI work', async ({
    page,
  }) => {
    await page.goto('/?skipIntro=1');

    // Open Projects 2-pane Finder
    await page.getByTestId('desktop-icon-projects').click();
    const projectsWin = page.getByTestId('window-projects');
    await expect(projectsWin).toBeVisible();
    await expect(projectsWin).toContainText('Guardian');

    // Switch to Grimoir and then Case Study inside Finder sidebar
    await page.getByTestId('finder-item-grimoir').click();
    await expect(projectsWin).toContainText('Grimoir');
    await page.getByTestId('finder-item-zenix-regression-ci').click();
    await expect(projectsWin).toContainText('20–30 minutos');

    await page.screenshot({ path: `${ARTIFACT_DIR}/e2e_4_projects_finder.png` });
    await page.getByTestId('close-projects').click();
    await expect(projectsWin).toBeHidden();

    // Verify Certificates and Events are separated independent windows
    await page.getByTestId('desktop-icon-certificates').click();
    const certsWin = page.getByTestId('window-certificates');
    await expect(certsWin).toBeVisible();
    await expect(certsWin).toContainText('Raiola Networks');
    await expect(certsWin).toContainText('OWASP');
    await page.getByTestId('close-certificates').click();

    await page.getByTestId('desktop-icon-events').click();
    const eventsWin = page.getByTestId('window-events');
    await expect(eventsWin).toBeVisible();
    await expect(eventsWin).toContainText('BIG school');
    await page.getByTestId('close-events').click();

    // Verify Skills includes technical + all 7 soft skills (including Adaptabilidad & Trabajo en equipo)
    await page.getByTestId('desktop-icon-skills').click();
    const skillsWin = page.getByTestId('window-skills');
    await expect(skillsWin).toContainText('Adaptabilidad');
    await expect(skillsWin).toContainText('Trabajo en equipo');
    await page.getByTestId('close-skills').click();

    // Verify interactive Terminal.sh commands
    await page.getByTestId('dock-terminal').click();
    const termInput = page.getByTestId('terminal-input');
    await termInput.fill('whoami');
    await termInput.press('Enter');
    await expect(page.getByTestId('terminal-shell')).toContainText('Saúl Sosa Salazar');

    await termInput.fill('open guardian');
    await termInput.press('Enter');
    await expect(page.getByTestId('window-projects')).toBeVisible();
  });

  test('All CVs, Certificates PDFs, wallpapers, and 3D glTF return 200 OK', async ({
    request,
  }) => {
    const assetPaths = [
      '/CV/Saul_Sosa_CV_ATS.pdf',
      '/CV/Saul_Sosa_CV_ATS_EN.pdf',
      '/CV/Saul_Sosa_CV_Moderno.pdf',
      '/CV/Saul_Sosa_CV_Modern_EN.pdf',
      '/Certificados/_certificado-Curso_de_automatizaciones_con_N8N_e_Inteligencia_Artificial-Sa_l_Sosa_Salazar-20260709-003333.pdf',
      '/Certificados/Certificado-Saul-Sosa-Salazar-avm24ql1.pdf',
      encodeURI('/Certificados/CertificadoDeFinalizacion_Seguridad defensiva OWASP como framework.pdf'),
      encodeURI('/Certificados/CertificadoDeFinalizacion_Fundamentos de la programacion Pruebas de software y QA.pdf'),
      '/Certificados/508_saulsosa2010@hotmail.com.pdf',
      '/wallpapers/dark.jpg',
      '/wallpapers/light.jpg',
      '/models/macbook/scene.gltf',
      '/avatar.png',
    ];

    for (const path of assetPaths) {
      const res = await request.get(path);
      expect(res.status(), `Expected 200 OK for ${path}`).toBe(200);
    }
  });

  test('Mobile viewport (390x844) renders cleanly without horizontal overflow', async ({
    browser,
  }) => {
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

    await page.screenshot({ path: `${ARTIFACT_DIR}/e2e_5_mobile.png` });
    await context.close();
  });
});
