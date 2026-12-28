export type EggKeyId = 'trash' | 'about' | 'explore';

export interface EggKeyMeta {
  id: EggKeyId;
  prefix: string;
  code: string;
  label: { es: string; en: string };
  hint: { es: string; en: string };
}

const KEY_TEMPLATES: Omit<EggKeyMeta, 'code'>[] = [
  {
    id: 'trash',
    prefix: 'TEST',
    label: { es: 'Papelera', en: 'Trash' },
    hint: {
      es: 'Algo quedó descartado en la Papelera.',
      en: 'Something was discarded in the Trash.',
    },
  },
  {
    id: 'about',
    prefix: 'BUG',
    label: { es: 'Sobre mí', en: 'About Me' },
    hint: {
      es: 'Lee la letra chica en Sobre mí.',
      en: 'Check the fine print in About Me.',
    },
  },
  {
    id: 'explore',
    prefix: 'QA',
    label: { es: 'Explorar (9/9)', en: 'Explore (9/9)' },
    hint: {
      es: 'Completa las 9 secciones en la nota Explorar.',
      en: 'Complete all 9 sections in the Explore sticky note.',
    },
  },
];

export const EGG_SESSION_CODES_KEY = 'sdet_os_session_egg_codes';
export const EGG_KEYS_STORAGE_KEY = 'sdet_os_egg_keys';
export const EGG_UNLOCKED_STORAGE_KEY = 'sdet_os_egg_unlocked';
export const BUGROIDS_HIGHSCORE_KEY = 'sdet_os_bugroids_highscore';

function randomThreeDigits(): string {
  return String(Math.floor(100 + Math.random() * 900));
}

function getOrCreateSessionCodes(): Record<EggKeyId, string> {
  const fallback: Record<EggKeyId, string> = {
    trash: `TEST${randomThreeDigits()}`,
    about: `BUG${randomThreeDigits()}`,
    explore: `QA${randomThreeDigits()}`,
  };
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.sessionStorage.getItem(EGG_SESSION_CODES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Record<EggKeyId, string>>;
      if (
        typeof parsed.trash === 'string' &&
        /^TEST\d{3}$/.test(parsed.trash) &&
        typeof parsed.about === 'string' &&
        /^BUG\d{3}$/.test(parsed.about) &&
        typeof parsed.explore === 'string' &&
        /^QA\d{3}$/.test(parsed.explore)
      ) {
        return {
          trash: parsed.trash,
          about: parsed.about,
          explore: parsed.explore,
        };
      }
    }
    window.sessionStorage.setItem(EGG_SESSION_CODES_KEY, JSON.stringify(fallback));
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

export function getSessionEggKeys(): EggKeyMeta[] {
  const codes = getOrCreateSessionCodes();
  return KEY_TEMPLATES.map((tpl) => ({
    ...tpl,
    code: codes[tpl.id],
  }));
}

export function getSessionEggCode(id: EggKeyId): string {
  return getOrCreateSessionCodes()[id];
}

// Keep EGG_KEYS getter-compatible for TerminalApp & helpers
export const EGG_KEYS: EggKeyMeta[] = getSessionEggKeys();

export function normalizeEggKey(input: string): string {
  return input.trim().toUpperCase();
}

export function findEggKeyByCode(input: string): EggKeyMeta | undefined {
  const normalized = normalizeEggKey(input);
  return getSessionEggKeys().find((k) => k.code === normalized);
}

export function loadFoundEggKeys(): EggKeyId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(EGG_KEYS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set<string>(KEY_TEMPLATES.map((k) => k.id));
    return parsed.filter((id): id is EggKeyId => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export function saveFoundEggKeys(ids: EggKeyId[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(EGG_KEYS_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
    if (ids.length >= KEY_TEMPLATES.length) {
      window.sessionStorage.setItem(EGG_UNLOCKED_STORAGE_KEY, '1');
    }
  } catch {
    // Ignore storage errors
  }
}

export function isBugRoidsUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem(EGG_UNLOCKED_STORAGE_KEY) === '1') return true;
    return loadFoundEggKeys().length >= KEY_TEMPLATES.length;
  } catch {
    return false;
  }
}

export function loadBugRoidsHighScore(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = Number(window.localStorage.getItem(BUGROIDS_HIGHSCORE_KEY));
    return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
  } catch {
    return 0;
  }
}

export function saveBugRoidsHighScore(score: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BUGROIDS_HIGHSCORE_KEY, String(Math.max(0, Math.floor(score))));
  } catch {
    // Ignore storage errors
  }
}
