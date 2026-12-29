import { expect, test } from '@playwright/test';

const EXPLORE_IDS = [
  'about',
  'projects',
  'experience',
  'services',
  'skills',
  'certificates',
  'events',
  'terminal',
  'contact',
] as const;

test.describe('BUG-ROIDS Easter Egg E2E', () => {
  test('Trash is renamed to Papelera/Trash, 3 dynamic session keys unlock BUG-ROIDS in Terminal', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile-'), 'Desktop Explore sticky note flow');

    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/?skipIntro=1', { waitUntil: 'networkidle' });

    // 1. Verify Trash rename (ES -> Papelera) & read TEST### code
    const trashIcon = page.getByTestId('desktop-icon-trash');
    await expect(trashIcon).toContainText('Papelera');
    await expect(trashIcon).not.toContainText('No mirar');
    await trashIcon.click();

    const trashClueText = await page.getByTestId('egg-clue-trash').innerText();
    const trashMatch = trashClueText.match(/TEST\d{3}/);
    expect(trashMatch).not.toBeNull();
    const trashCode = trashMatch![0];

    // 2. Open About Me & read BUG### code
    await page.getByTestId('dock-about').click();
    const aboutClueText = await page.getByTestId('egg-clue-about').innerText();
    const aboutMatch = aboutClueText.match(/BUG\d{3}/);
    expect(aboutMatch).not.toBeNull();
    const aboutCode = aboutMatch![0];

    // 3. Complete all 9 Explore sections to reveal QA### in the sticky note
    await expect(page.getByTestId('egg-clue-explore')).toBeHidden();
    for (const id of EXPLORE_IDS) {
      await page.getByTestId(`todo-${id}`).dispatchEvent('click');
    }
    await expect(page.getByTestId('sticky-progress')).toHaveText('9/9');
    await expect(page.getByTestId('sticky-note')).toHaveClass(/is-expanded/);
    const exploreClue = page.getByTestId('egg-clue-explore');
    await expect(exploreClue).toBeVisible();
    await expect(exploreClue).toContainText(/QA\d{3}/);
    const exploreClueText = (await exploreClue.textContent()) ?? '';
    const exploreMatch = exploreClueText.match(/QA\d{3}/);
    expect(exploreMatch).not.toBeNull();
    const exploreCode = exploreMatch![0];

    // 4. Open Terminal: "play" must be denied before unlocking
    await page.getByTestId('dock-terminal').click();
    const termInput = page.getByTestId('terminal-input');
    await expect(termInput).toBeVisible();
    await termInput.fill('play');
    await termInput.press('Enter');
    await expect(page.getByTestId('terminal-shell')).toContainText(/0\/3/);
    await expect(page.getByTestId('window-bugroids')).toBeHidden();

    // 5. Enter all 3 dynamic session codes -> BUG-ROIDS opens & starts cleanly
    await termInput.fill(`unlock ${trashCode} ${aboutCode} ${exploreCode}`);
    await termInput.press('Enter');

    const gameWin = page.getByTestId('window-bugroids');
    await expect(gameWin).toBeVisible();
    await expect(page.getByTestId('bugroids-canvas')).toBeVisible();

    await page.getByTestId('bugroids-start-btn').click();
    await expect(page.getByTestId('bugroids-start-btn')).toBeHidden();

    expect(pageErrors).toEqual([]);
  });
});
