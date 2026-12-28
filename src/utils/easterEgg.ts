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
      es: 'Completa las 9 secciones del portafolio (Explorar 9/9).',
      en: 'Complete all 9 portfolio sections (Explore 9/9).',
    },
  },
];

export const EGG_SESSION_CODES_KEY = 'sdet_os_session_egg_codes';
export const EGG_KEYS_STORAGE_KEY = 'sdet_os_egg_keys';
export const EGG_UNLOCKED_STORAGE_KEY = 'sdet_os_egg_unlocked';
export const BUGROIDS_HIGHSCORE_KEY = 'sdet_os_bugroids_highscore';

// In-memory fallbacks keep codes & progress stable even if sessionStorage fails or throws
let memorySessionCodes: Record<EggKeyId, string> | null = null;
let memoryFoundKeys: EggKeyId[] = [];
let memoryUnlocked = false;

function randomThreeDigits(): string {
  return String(Math.floor(100 + Math.random() * 900));
}

function createFreshSessionCodes(): Record<EggKeyId, string> {
  return {
    trash: `TEST${randomThreeDigits()}`,
    about: `BUG${randomThreeDigits()}`,
    explore: `QA${randomThreeDigits()}`,
  };
}

function getOrCreateSessionCodes(): Record<EggKeyId, string> {
  if (typeof window === 'undefined') {
    if (!memorySessionCodes) memorySessionCodes = createFreshSessionCodes();
    return memorySessionCodes;
  }

  let parsed: Partial<Record<EggKeyId, string>> | null = null;
  try {
    const raw = window.sessionStorage.getItem(EGG_SESSION_CODES_KEY);
    if (raw) {
      parsed = JSON.parse(raw) as Partial<Record<EggKeyId, string>>;
    }
  } catch {
    parsed = null;
  }

  if (
    parsed &&
    typeof parsed.trash === 'string' &&
    /^TEST\d{3}$/.test(parsed.trash) &&
    typeof parsed.about === 'string' &&
    /^BUG\d{3}$/.test(parsed.about) &&
    typeof parsed.explore === 'string' &&
    /^QA\d{3}$/.test(parsed.explore)
  ) {
    memorySessionCodes = {
      trash: parsed.trash,
      about: parsed.about,
      explore: parsed.explore,
    };
    return memorySessionCodes;
  }

  if (!memorySessionCodes) {
    memorySessionCodes = createFreshSessionCodes();
  }
  try {
    window.sessionStorage.setItem(EGG_SESSION_CODES_KEY, JSON.stringify(memorySessionCodes));
  } catch {
    // Keep stable in-memory codes when storage writes fail
  }
  return memorySessionCodes;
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

export const EGG_KEYS: EggKeyMeta[] = getSessionEggKeys();

export function normalizeEggKey(input: string): string {
  return input.trim().toUpperCase();
}

export function findEggKeyByCode(input: string): EggKeyMeta | undefined {
  const normalized = normalizeEggKey(input);
  return getSessionEggKeys().find((k) => k.code === normalized);
}

export function loadFoundEggKeys(): EggKeyId[] {
  if (typeof window === 'undefined') return [...memoryFoundKeys];
  try {
    const raw = window.sessionStorage.getItem(EGG_KEYS_STORAGE_KEY);
    if (!raw) return [...memoryFoundKeys];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...memoryFoundKeys];
    const validIds = new Set<string>(KEY_TEMPLATES.map((k) => k.id));
    const stored = parsed.filter((id): id is EggKeyId => typeof id === 'string' && validIds.has(id));
    const merged = Array.from(new Set([...memoryFoundKeys, ...stored]));
    memoryFoundKeys = merged;
    return merged;
  } catch {
    return [...memoryFoundKeys];
  }
}

export function saveFoundEggKeys(ids: EggKeyId[]): void {
  const unique = Array.from(new Set(ids));
  memoryFoundKeys = unique;
  if (unique.length >= KEY_TEMPLATES.length) {
    memoryUnlocked = true;
  }
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(EGG_KEYS_STORAGE_KEY, JSON.stringify(unique));
    if (unique.length >= KEY_TEMPLATES.length) {
      window.sessionStorage.setItem(EGG_UNLOCKED_STORAGE_KEY, '1');
    }
  } catch {
    // In-memory state already preserved above
  }
}

export function isBugRoidsUnlocked(): boolean {
  if (memoryUnlocked) return true;
  if (typeof window === 'undefined') return memoryFoundKeys.length >= KEY_TEMPLATES.length;
  try {
    if (window.sessionStorage.getItem(EGG_UNLOCKED_STORAGE_KEY) === '1') {
      memoryUnlocked = true;
      return true;
    }
    return loadFoundEggKeys().length >= KEY_TEMPLATES.length;
  } catch {
    return memoryFoundKeys.length >= KEY_TEMPLATES.length;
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

export function saveBugRoidsHighScore(score: number): number {
  const candidate = Math.max(0, Math.floor(score));
  const best = Math.max(loadBugRoidsHighScore(), candidate);
  if (typeof window === 'undefined') return best;
  try {
    window.localStorage.setItem(BUGROIDS_HIGHSCORE_KEY, String(best));
  } catch {
    // Ignore storage errors
  }
  return best;
}
