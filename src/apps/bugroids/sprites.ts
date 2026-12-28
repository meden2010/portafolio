export type AsteroidTier = 'critical' | 'flaky' | 'typo';
export type PowerUpKind = 'spread' | 'shield' | 'rapid';

export interface Vec2 {
  x: number;
  y: number;
}

export interface LineShard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

export interface ShipSprite {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  radius: number;
  thrusting: boolean;
  invulnTimer: number;
  shieldActive: boolean;
  alive: boolean;
}

export interface AsteroidSprite {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  radius: number;
  tier: AsteroidTier;
  points: number;
  variant: number;
}

export interface BulletSprite {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export interface EnemyBulletSprite {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export interface PowerUpSprite {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: PowerUpKind;
  life: number;
  maxLife: number;
  angle: number;
}

export interface BossSprite {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hp: number;
  maxHp: number;
  fireCooldown: number;
  droneCooldown: number;
  hitFlash: number;
  phaseTime: number;
  tier: number;
  name: string;
}

export interface UfoSprite {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  active: boolean;
  pulse: number;
}

export interface ParticleSprite {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface FloatingPopup {
  x: number;
  y: number;
  vy: number;
  text: string;
  life: number;
  maxLife: number;
  color: string;
}

export interface StarSprite {
  x: number;
  y: number;
  size: number;
  color: string;
  twinklePhase: number;
  twinkleSpeed: number;
}

export interface SpritePalette {
  bg: string;
  bezel: string;
  ship: string;
  cockpit: string;
  thrusterOuter: string;
  thrusterInner: string;
  bullet: string;
  critical: string;
  flaky: string;
  typo: string;
  ufo: string;
}

// Authentic 8-Bit NES / Galaga Arcade Palette
export const NES_PALETTE: SpritePalette = {
  bg: '#080814',
  bezel: '#2e3459',
  ship: '#fcfcfc',
  cockpit: '#3cbcfc',
  thrusterOuter: '#f83800',
  thrusterInner: '#f8d820',
  bullet: '#58f858',
  critical: '#e40058',
  flaky: '#f8b800',
  typo: '#3cbcfc',
  ufo: '#d800cc',
};

export const POWERUP_META: Record<PowerUpKind, { letter: string; color: string; label: string }> = {
  spread: { letter: 'A', color: '#f8d820', label: 'ASSERT' },
  shield: { letter: 'R', color: '#3cbcfc', label: 'RETRY' },
  rapid: { letter: 'P', color: '#58f858', label: 'PARALLEL' },
};

export const BOSS_NAMES = [
  'FRIDAY DEPLOY',
  'PROD OUTAGE 500',
  'LEGACY MONOLITH',
];

export const ASTEROID_CONFIG: Record<
  AsteroidTier,
  { radius: number; points: number; nextTier: AsteroidTier | null }
> = {
  critical: {
    radius: 25,
    points: 20,
    nextTier: 'flaky',
  },
  flaky: {
    radius: 17,
    points: 50,
    nextTier: 'typo',
  },
  typo: {
    radius: 11,
    points: 100,
    nextTier: null,
  },
};

// =========================================================================
// Hand-crafted 8-bit QA Bug & Starfighter Sprite Matrices
// =========================================================================

const COLOR_MAP: Record<string, string> = {
  W: '#fcfcfc', // pure white
  G: '#bcbcbc', // light gray
  D: '#686878', // dark slate gray
  C: '#3cbcfc', // bright cyan
  B: '#0058f8', // deep blue
  R: '#f83800', // arcade red
  K: '#a81000', // dark crimson shadow
  P: '#ff77a8', // bright pink highlight
  Y: '#f8d820', // arcade yellow
  O: '#f87800', // orange midtone
  N: '#884400', // brown/amber shadow
  M: '#d800cc', // magenta
  V: '#680088', // dark purple shadow
  E: '#58f858', // bright green
  T: '#00a844', // dark green
};

// Ship pointing RIGHT (angle = 0)
const SHIP_IDLE: string[] = [
  '....RR.......',
  '...RWW.......',
  '...WWG.......',
  '..GWWGG......',
  '.DWWWWGG.....',
  '.GWWCCWWWG...',
  'DGWWCCWWWWWW.',
  '.GWWCCWWWG...',
  '.DWWWWGG.....',
  '..GWWGG......',
  '...WWG.......',
  '...RWW.......',
  '....RR.......',
];

const SHIP_THRUST_A: string[] = [
  '......RR.......',
  '.....RWW.......',
  '.....WWG.......',
  '....GWWGG......',
  '..RDWWWWGG.....',
  '.RYGWWCCWWWG...',
  'RYYGWWCCWWWWWW.',
  '.RYGWWCCWWWG...',
  '..RDWWWWGG.....',
  '....GWWGG......',
  '.....WWG.......',
  '.....RWW.......',
  '......RR.......',
];

const SHIP_THRUST_B: string[] = [
  '......RR.......',
  '.....RWW.......',
  '.....WWG.......',
  '....GWWGG......',
  '...DWWWWGG.....',
  '..OGWWCCWWWG...',
  '.OYGWWCCWWWWWW.',
  '..OGWWCCWWWG...',
  '...DWWWWGG.....',
  '....GWWGG......',
  '.....WWG.......',
  '.....RWW.......',
  '......RR.......',
];

// Large 16x16 Crimson P0 Beetle Bug — 2 animation frames (legs & antennae move!)
const BUG_LARGE_A: string[] = [
  '...Y........Y...',
  '....Y......Y....',
  '.....RRRRRR.....',
  '....RWWKKWWR....',
  '..RRRYWKKWYR.R..',
  '.R..RRRRRRRR..R.',
  'R..RRPPRRPPRR..R',
  '...RRRRKKRRRR...',
  '.RRRRPRKKRPRRRR.',
  'R..RRRRKKRRRR..R',
  '...RRRRKKRRRR...',
  '..RR.RRKKRR.RR..',
  '.R...RRRRRR...R.',
  '.....RRKKRR.....',
  '....KK....KK....',
  '...K........K...',
];

const BUG_LARGE_B: string[] = [
  '....Y......Y....',
  '...Y........Y...',
  '.....RRRRRR.....',
  '....RWWKKWWR....',
  '...RRYWKKWYRR...',
  '..R.RRRRRRRR.R..',
  '.R.RRPPRRPPRR.R.',
  'R..RRRRKKRRRR..R',
  '..RRRPRKKRPRRR..',
  '.R.RRRRKKRRRR.R.',
  'R..RRRRKKRRRR..R',
  '...R.RRKKRR.R...',
  '..R..RRRRRR..R..',
  '.....RRKKRR.....',
  '...KK......KK...',
  '....K......K....',
];

// Medium 12x12 Amber Winged FLAKY Bug — 2 animation frames (flapping wings)
const BUG_MED_A: string[] = [
  '..Y......Y..',
  '...Y....Y...',
  '.PP.YYYY.PP.',
  'PPPPYWWYPPPP',
  '.PPYYOOYYPP.',
  '...YYYYYY...',
  '..YYONNOYY..',
  '.Y.YYNNYY.Y.',
  '...YYYYYY...',
  '..N.YNNY.N..',
  '.N...NN...N.',
  '............',
];

const BUG_MED_B: string[] = [
  '...Y....Y...',
  '..Y......Y..',
  '....YYYY....',
  '..PPYWWYPP..',
  'PPPPYOOYPPPP',
  '.PPYYYYYYPP.',
  '..YYONNOYY..',
  '...YYNNYY...',
  '..Y.YYYY.Y..',
  '.N..YNNY..N.',
  '.....NN.....',
  '............',
];

// Small 8x8 Cyan Mini TYPO Bug — 2 animation frames
const BUG_SMALL_A: string[] = [
  '.W....W.',
  '..CCCC..',
  '.CWCCWC.',
  'CCCCCCCC',
  '.CCBBCC.',
  'C.CCCC.C',
  '..B..B..',
  '.B....B.',
];

const BUG_SMALL_B: string[] = [
  '..W..W..',
  '..CCCC..',
  '.CWCCWC.',
  'CCCCCCCC',
  'C.CBBCC.',
  '.CCCCCC.',
  '.B....B.',
  '..B..B..',
];

// 14x10 8-bit Bonus Cyber-Wasp / Golden-Eye Dragonfly Bug — 2 flapping frames
const UFO_FRAME_A: string[] = [
  '.PP........PP.',
  'PPPP..MM..PPPP',
  '.PPPMMWWMMPPP.',
  '...MMYMMYMM...',
  '..VMMMMMMMMV..',
  '...VMYMMYMV...',
  '....VMMMMV....',
  '....M.YY.M....',
  '...V..MM..V...',
  '......YY......',
];

const UFO_FRAME_B: string[] = [
  '......MM......',
  '....MMWWMM....',
  '..PPMYMMYMPP..',
  '.PPPMMMMMMPPP.',
  'PPPPVMYMMVPPPP',
  '.PP.VMMMMV.PP.',
  '....M.YY.M....',
  '...V..MM..V...',
  '......YY......',
  '..............',
];

// 24x18 8-bit MEGA BUG / QUEEN BUG Boss — 2 animation frames (wings & pincers!)
const BOSS_BUG_A: string[] = [
  '....YY............YY....',
  '.....YY....RR....YY.....',
  '......Y..RRRRRR..Y......',
  '..MMM..RRRRRRRRRR..MMM..',
  '.MMMMMRRWWKKKKWWRRMMMMM.',
  'MMMMMMRRWYKKKKYWRRMMMMMM',
  '.MMMMMRRRRRKKRRRRRMMMMM.',
  '..MMMRRRPPKKKKPPRRRMMM..',
  '....RRRRRYYWWYYRRRRR....',
  '...KRRRRRYWOOYWRRRRRK...',
  '..KKRRRRRYYYYYYRRRRRKK..',
  '.K..RRRRRRRKKRRRRRRR..K.',
  'K...KKRRRRRKKRRRRRKK...K',
  '.....KKRRRRKKRRRRKK.....',
  '....RR..RRRKKRRR..RR....',
  '...RR....KK..KK....RR...',
  '..YY................YY..',
  '........................',
];

const BOSS_BUG_B: string[] = [
  '.....YY..........YY.....',
  '....YY.....RR.....YY....',
  '......Y..RRRRRR..Y......',
  '.......RRRRRRRRRR.......',
  '..MMMMRRWWKKKKWWRRMMMM..',
  '.MMMMMRRWYKKKKYWRRMMMMM.',
  'MMMMMMRRRRRKKRRRRRMMMMMM',
  '.MMMMRRRPPKKKKPPRRRMMMM.',
  '..MMRRRRRYYWWYYRRRRRMM..',
  '...KRRRRRYWOOYWRRRRRK...',
  '..KKRRRRRYYYYYYRRRRRKK..',
  '..K.RRRRRRRKKRRRRRRR.K..',
  '.K..KKRRRRRKKRRRRRKK..K.',
  '.....KKRRRRKKRRRRKK.....',
  '...RR...RRRKKRRR...RR...',
  '....RR...KK..KK...RR....',
  '.....YY..........YY.....',
  '........................',
];

// 9x9 QA Power-up Capsules: [A] ASSERT, [R] RETRY, [P] PARALLEL
const POWERUP_SPRITES: Record<PowerUpKind, string[]> = {
  spread: [
    '..YYYYY..',
    '.YOOOOOY.',
    'YOOOWWOOY',
    'YOOWOOWOY',
    'YOOWWWWOY',
    'YOOWOOWOY',
    'YOOWOOWOY',
    '.YOOOOOY.',
    '..YYYYY..',
  ],
  shield: [
    '..CCCCC..',
    '.CBBBBBC.',
    'CBWWWWBBC',
    'CBWBBBWBC',
    'CBWWWWBBC',
    'CBWBWBBBC',
    'CBWBBBWBC',
    '.CBBBBBC.',
    '..CCCCC..',
  ],
  rapid: [
    '..EEEEE..',
    '.ETTTTTE.',
    'ETWWWWBTE',
    'ETWTTTWTE',
    'ETWWWWBTE',
    'ETWTTTTTE',
    'ETWTTTTTE',
    '.ETTTTTE.',
    '..EEEEE..',
  ],
};

// Offscreen sprite cache
const spriteCache = new Map<string, HTMLCanvasElement>();

function getPixelCanvas(
  key: string,
  matrix: string[],
  scale: number,
  overrideColor?: string
): HTMLCanvasElement {
  const cacheKey = `${key}_${scale}_${overrideColor ?? ''}`;
  const cached = spriteCache.get(cacheKey);
  if (cached) return cached;

  const rows = matrix.length;
  const cols = matrix[0].length;
  const off = document.createElement('canvas');
  off.width = cols * scale;
  off.height = rows * scale;
  const octx = off.getContext('2d');
  if (octx) {
    for (let y = 0; y < rows; y++) {
      const row = matrix[y];
      for (let x = 0; x < cols; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        octx.fillStyle = overrideColor ?? COLOR_MAP[ch] ?? '#fcfcfc';
        octx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
  }
  spriteCache.set(cacheKey, off);
  return off;
}

export function generateStars(width: number, height: number, count = 42): StarSprite[] {
  const starColors = ['#fcfcfc', '#3cbcfc', '#bcbcbc', '#6868a8', '#f8d820'];
  const stars: StarSprite[] = [];
  for (let i = 0; i < count; i++) {
    const bright = i < Math.max(8, Math.round(count * 0.25));
    const color = bright
      ? starColors[i % starColors.length]
      : i % 2 === 0
        ? '#38385c'
        : '#585888';
    stars.push({
      x: Math.floor(12 + Math.random() * Math.max(20, width - 24)),
      y: Math.floor(12 + Math.random() * Math.max(20, height - 24)),
      size: bright ? 3 : 2,
      color,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: i < 10 ? 2.2 + Math.random() * 1.8 : 0,
    });
  }
  return stars;
}

export function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  stars: StarSprite[],
  palette: SpritePalette,
  time: number
) {
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  for (const s of stars) {
    if (s.twinkleSpeed > 0 && Math.sin(time * s.twinkleSpeed + s.twinklePhase) < -0.35) {
      continue;
    }
    ctx.fillStyle = s.color;
    ctx.fillRect(s.x, s.y, s.size, s.size);
  }

  ctx.strokeStyle = palette.bezel;
  ctx.lineWidth = 2;
  ctx.strokeRect(5, 5, width - 10, height - 10);
}

export function drawCrtOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  for (let y = 0; y < height; y += 3) {
    ctx.fillRect(0, y, width, 1);
  }
}

export function drawShip(
  ctx: CanvasRenderingContext2D,
  ship: ShipSprite,
  palette: SpritePalette,
  time: number
) {
  if (!ship.alive) return;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(ship.x), Math.round(ship.y));

  if (ship.shieldActive || ship.invulnTimer > 0) {
    const showRing = ship.shieldActive || Math.floor(time * 12) % 2 === 0;
    if (showRing) {
      ctx.strokeStyle = palette.cockpit;
      ctx.lineWidth = 2;
      if (!ship.shieldActive) ctx.setLineDash([4, 4]);
      const r = 22;
      const c = 10;
      ctx.beginPath();
      ctx.moveTo(-c, -r);
      ctx.lineTo(c, -r);
      ctx.lineTo(r, -c);
      ctx.lineTo(r, c);
      ctx.lineTo(c, r);
      ctx.lineTo(-c, r);
      ctx.lineTo(-r, c);
      ctx.lineTo(-r, -c);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  if (ship.invulnTimer > 0 && Math.floor(ship.invulnTimer * 12) % 2 === 0) {
    ctx.restore();
    return;
  }

  ctx.rotate(ship.angle);
  const frame = ship.thrusting
    ? Math.floor(time * 16) % 2 === 0
      ? getPixelCanvas('ship_thrust_a', SHIP_THRUST_A, 3)
      : getPixelCanvas('ship_thrust_b', SHIP_THRUST_B, 3)
    : getPixelCanvas('ship_idle', SHIP_IDLE, 3);

  ctx.drawImage(frame, -Math.round(frame.width / 2), -Math.round(frame.height / 2));
  ctx.restore();
}

export function drawMiniShipLife(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number
) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(-Math.PI / 2);
  const sprite = getPixelCanvas('ship_mini', SHIP_IDLE, 1.5);
  ctx.drawImage(sprite, -Math.round(sprite.width / 2), -Math.round(sprite.height / 2));
  ctx.restore();
}

export function drawAsteroid(
  ctx: CanvasRenderingContext2D,
  asteroid: AsteroidSprite,
  time: number
) {
  // Subtle "flaky" blink on medium FLAKY bugs
  if (
    asteroid.tier === 'flaky' &&
    Math.sin(time * 9 + asteroid.id * 1.7) > 0.94
  ) {
    return;
  }

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(asteroid.x), Math.round(asteroid.y));

  // Face direction of travel (quantized to 16 crisp 8-bit steps)
  const heading = Math.atan2(asteroid.vy, asteroid.vx) + Math.PI / 2;
  const stepAngle = Math.round(heading / (Math.PI / 8)) * (Math.PI / 8);
  ctx.rotate(stepAngle);

  const animFrame = Math.floor(time * 6 + asteroid.id) % 2;
  let sprite: HTMLCanvasElement;
  if (asteroid.tier === 'critical') {
    sprite =
      animFrame === 0
        ? getPixelCanvas('bug_l_a', BUG_LARGE_A, 3)
        : getPixelCanvas('bug_l_b', BUG_LARGE_B, 3);
  } else if (asteroid.tier === 'flaky') {
    sprite =
      animFrame === 0
        ? getPixelCanvas('bug_m_a', BUG_MED_A, 3)
        : getPixelCanvas('bug_m_b', BUG_MED_B, 3);
  } else {
    sprite =
      animFrame === 0
        ? getPixelCanvas('bug_s_a', BUG_SMALL_A, 3)
        : getPixelCanvas('bug_s_b', BUG_SMALL_B, 3);
  }

  ctx.drawImage(sprite, -Math.round(sprite.width / 2), -Math.round(sprite.height / 2));
  ctx.restore();
}

export function drawBoss(
  ctx: CanvasRenderingContext2D,
  boss: BossSprite,
  palette: SpritePalette,
  time: number
) {
  if (!boss.active) return;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(boss.x), Math.round(boss.y));

  const frame = Math.floor(time * 5) % 2;
  const sprite =
    boss.hitFlash > 0
      ? getPixelCanvas(`boss_bug_hit_${frame}`, frame === 0 ? BOSS_BUG_A : BOSS_BUG_B, 3, '#fcfcfc')
      : getPixelCanvas(`boss_bug_${frame}`, frame === 0 ? BOSS_BUG_A : BOSS_BUG_B, 3);

  ctx.drawImage(sprite, -Math.round(sprite.width / 2), -Math.round(sprite.height / 2));

  // Boss name + segmented 8-bit HP bar above
  const barW = 86;
  const barH = 8;
  const barX = -Math.round(barW / 2);
  const barY = -Math.round(sprite.height / 2) - 14;

  ctx.font = '700 9px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillStyle = palette.flaky;
  ctx.fillText(boss.name, 0, barY - 3);

  ctx.fillStyle = '#080814';
  ctx.fillRect(barX, barY, barW, barH);
  ctx.strokeStyle = '#fcfcfc';
  ctx.lineWidth = 2;
  ctx.strokeRect(barX, barY, barW, barH);

  const ratio = Math.max(0, boss.hp / boss.maxHp);
  const fillW = Math.floor((barW - 4) * ratio);
  ctx.fillStyle = ratio > 0.35 ? palette.critical : palette.flaky;
  ctx.fillRect(barX + 2, barY + 2, fillW, barH - 4);

  ctx.restore();
}

export function drawPowerUp(
  ctx: CanvasRenderingContext2D,
  powerUp: PowerUpSprite,
  time: number
) {
  if (powerUp.life < 2.5 && Math.floor(time * 10) % 2 === 0) return;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const bob = Math.round(Math.sin(time * 6 + powerUp.id) * 2);
  ctx.translate(Math.round(powerUp.x), Math.round(powerUp.y) + bob);
  const sprite = getPixelCanvas(`pu_${powerUp.kind}`, POWERUP_SPRITES[powerUp.kind], 3);
  ctx.drawImage(sprite, -Math.round(sprite.width / 2), -Math.round(sprite.height / 2));
  ctx.restore();
}

export function drawUfo(
  ctx: CanvasRenderingContext2D,
  ufo: UfoSprite
) {
  if (!ufo.active) return;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(ufo.x), Math.round(ufo.y));
  const sprite =
    Math.floor(ufo.pulse * 8) % 2 === 0
      ? getPixelCanvas('ufo_a', UFO_FRAME_A, 3)
      : getPixelCanvas('ufo_b', UFO_FRAME_B, 3);
  ctx.drawImage(sprite, -Math.round(sprite.width / 2), -Math.round(sprite.height / 2));
  ctx.restore();
}

export function drawBullet(
  ctx: CanvasRenderingContext2D,
  bullet: BulletSprite,
  palette: SpritePalette
) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const x = Math.round(bullet.x);
  const y = Math.round(bullet.y);
  ctx.fillStyle = palette.bullet;
  ctx.fillRect(x - 3, y - 3, 6, 6);
  ctx.fillStyle = '#fcfcfc';
  ctx.fillRect(x - 1, y - 1, 2, 2);
  ctx.restore();
}

export function drawEnemyBullet(
  ctx: CanvasRenderingContext2D,
  bullet: EnemyBulletSprite,
  palette: SpritePalette,
  time: number
) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const x = Math.round(bullet.x);
  const y = Math.round(bullet.y);
  const blink = Math.floor(time * 16) % 2 === 0;
  ctx.fillStyle = blink ? palette.ufo : palette.flaky;
  ctx.fillRect(x - 3, y - 3, 6, 6);
  ctx.fillStyle = '#fcfcfc';
  ctx.fillRect(x - 1, y - 1, 2, 2);
  ctx.restore();
}

export function drawLineShards(ctx: CanvasRenderingContext2D, shards: LineShard[]) {
  ctx.imageSmoothingEnabled = false;
  for (const s of shards) {
    const ratio = Math.max(0, s.life / s.maxLife);
    const px = ratio > 0.5 ? 6 : 3;
    ctx.fillStyle = s.color;
    ctx.fillRect(Math.round(s.x) - px / 2, Math.round(s.y) - px / 2, px, px);
  }
}

export function drawParticles(ctx: CanvasRenderingContext2D, particles: ParticleSprite[]) {
  ctx.imageSmoothingEnabled = false;
  for (const p of particles) {
    const ratio = Math.max(0, p.life / p.maxLife);
    if (ratio < 0.25 && Math.floor(p.life * 20) % 2 === 0) continue;
    const sz = p.size >= 2 ? 4 : 2;
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), sz, sz);
  }
}

export function drawPopups(ctx: CanvasRenderingContext2D, popups: FloatingPopup[]) {
  ctx.font = '700 11px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const p of popups) {
    if (p.life < 0.25 && Math.floor(p.life * 20) % 2 === 0) continue;
    ctx.fillStyle = '#080814';
    ctx.fillText(p.text, Math.round(p.x) + 1, Math.round(p.y) + 1);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
  }
}
