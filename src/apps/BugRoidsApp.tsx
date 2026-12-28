import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';
import { loadBugRoidsHighScore, saveBugRoidsHighScore } from '../utils/easterEgg';
import {
  ASTEROID_CONFIG,
  BOSS_NAMES,
  NES_PALETTE,
  POWERUP_META,
  drawAsteroid,
  drawBackdrop,
  drawBoss,
  drawBullet,
  drawCrtOverlay,
  drawEnemyBullet,
  drawLineShards,
  drawMiniShipLife,
  drawParticles,
  drawPopups,
  drawPowerUp,
  drawShip,
  drawUfo,
  generateStars,
  type AsteroidSprite,
  type AsteroidTier,
  type BossSprite,
  type BulletSprite,
  type EnemyBulletSprite,
  type FloatingPopup,
  type LineShard,
  type ParticleSprite,
  type PowerUpKind,
  type PowerUpSprite,
  type ShipSprite,
  type StarSprite,
  type UfoSprite,
} from './bugroids/sprites';

type GamePhase = 'title' | 'playing' | 'paused' | 'gameover';

interface InputState {
  left: boolean;
  right: boolean;
  thrust: boolean;
  fire: boolean;
}

interface ActiveBuffsHud {
  spread: number;
  rapid: number;
  shield: boolean;
}

const MAX_BULLETS_BASE = 8;
const MAX_BULLETS_RAPID = 14;
const SHIP_RADIUS = 13;
const ROTATION_SPEED = 4.3;
const THRUST_ACCEL = 300;
const DRAG = 0.992;
const BULLET_SPEED = 500;
const BULLET_LIFE = 1.1;
const FIRE_COOLDOWN_BASE = 0.16;
const FIRE_COOLDOWN_RAPID = 0.085;
const POWERUP_KINDS: PowerUpKind[] = ['spread', 'shield', 'rapid'];

function wrap(val: number, max: number): number {
  if (val < 0) return val + max;
  if (val > max) return val - max;
  return val;
}

function distSq(ax: number, ay: number, bx: number, by: number): number {
  const dx = ax - bx;
  const dy = ay - by;
  return dx * dx + dy * dy;
}

function playBeep(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  muted: boolean,
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  gainPeak = 0.045
) {
  if (muted) return;
  try {
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, freq * 0.42),
      ctx.currentTime + duration
    );
    gain.gain.setValueAtTime(gainPeak, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors
  }
}

export function BugRoidsApp() {
  const { locale } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const [phase, setPhase] = useState<GamePhase>('title');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => loadBugRoidsHighScore());
  const [wave, setWave] = useState(1);
  const [lives, setLives] = useState(3);
  const [muted, setMuted] = useState(false);
  const [bossWarning, setBossWarning] = useState(false);
  const [buffsHud, setBuffsHud] = useState<ActiveBuffsHud>({
    spread: 0,
    rapid: 0,
    shield: false,
  });

  const phaseRef = useRef<GamePhase>('title');
  const mutedRef = useRef(false);
  const sizeRef = useRef({ width: 640, height: 390 });
  const inputRef = useRef<InputState>({ left: false, right: false, thrust: false, fire: false });
  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);
  const highScoreRef = useRef(highScore);
  const waveRef = useRef(1);
  const livesRef = useRef(3);
  const fireTimerRef = useRef(0);
  const respawnTimerRef = useRef(0);
  const ufoTimerRef = useRef(14);
  const spreadTimerRef = useRef(0);
  const rapidTimerRef = useRef(0);
  const hudSyncTimerRef = useRef(0);
  const bossWarningTimerRef = useRef(0);
  const timeRef = useRef(0);

  const starsRef = useRef<StarSprite[]>([]);
  const shipRef = useRef<ShipSprite>({
    x: 320,
    y: 195,
    vx: 0,
    vy: 0,
    angle: -Math.PI / 2,
    radius: SHIP_RADIUS,
    thrusting: false,
    invulnTimer: 0,
    shieldActive: false,
    alive: true,
  });
  const asteroidsRef = useRef<AsteroidSprite[]>([]);
  const bulletsRef = useRef<BulletSprite[]>([]);
  const enemyBulletsRef = useRef<EnemyBulletSprite[]>([]);
  const powerUpsRef = useRef<PowerUpSprite[]>([]);
  const particlesRef = useRef<ParticleSprite[]>([]);
  const shardsRef = useRef<LineShard[]>([]);
  const popupsRef = useRef<FloatingPopup[]>([]);
  const ufoRef = useRef<UfoSprite>({
    x: -30,
    y: 80,
    vx: 95,
    vy: 0,
    radius: 17,
    active: false,
    pulse: 0,
  });
  const bossesRef = useRef<BossSprite[]>([]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const spawnAsteroid = useCallback(
    (tier: AsteroidTier, x?: number, y?: number, speedScale = 1): AsteroidSprite => {
      const { width, height } = sizeRef.current;
      const cfg = ASTEROID_CONFIG[tier];
      let sx = x;
      let sy = y;
      if (sx === undefined || sy === undefined) {
        let tries = 0;
        do {
          const edge = Math.floor(Math.random() * 4);
          if (edge === 0) {
            sx = Math.random() * width;
            sy = -cfg.radius * 0.4;
          } else if (edge === 1) {
            sx = width + cfg.radius * 0.4;
            sy = Math.random() * height;
          } else if (edge === 2) {
            sx = Math.random() * width;
            sy = height + cfg.radius * 0.4;
          } else {
            sx = -cfg.radius * 0.4;
            sy = Math.random() * height;
          }
          tries += 1;
        } while (
          tries < 12 &&
          distSq(sx, sy, shipRef.current.x, shipRef.current.y) < 135 * 135
        );
      }

      const baseSpeed = tier === 'critical' ? 42 : tier === 'flaky' ? 68 : 98;
      const dir = Math.random() * Math.PI * 2;
      const spd = (baseSpeed + Math.random() * 28) * speedScale;
      const id = nextIdRef.current++;

      return {
        id,
        x: sx,
        y: sy,
        vx: Math.cos(dir) * spd,
        vy: Math.sin(dir) * spd,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.9,
        radius: cfg.radius,
        tier,
        points: cfg.points,
        variant: id % 2,
      };
    },
    []
  );

  const spawnPowerUp = useCallback((x: number, y: number, kind?: PowerUpKind) => {
    if (powerUpsRef.current.length >= 3) return;
    const picked = kind ?? POWERUP_KINDS[Math.floor(Math.random() * POWERUP_KINDS.length)];
    const dir = Math.random() * Math.PI * 2;
    powerUpsRef.current.push({
      id: nextIdRef.current++,
      x,
      y,
      vx: Math.cos(dir) * 28,
      vy: Math.sin(dir) * 28,
      kind: picked,
      life: 9.5,
      maxLife: 9.5,
      angle: 0,
    });
  }, []);

  const spawnWave = useCallback(
    (waveNum: number) => {
      const { width } = sizeRef.current;
      enemyBulletsRef.current = [];

      // Every 5th wave (5, 10, 15...) triggers a Boss Fight with scaling boss count!
      if (waveNum % 5 === 0) {
        const tier = Math.floor(waveNum / 5);
        const bossCount = Math.min(3, tier); // Wave 5: 1 boss, Wave 10: 2 bosses, Wave 15+: 3 bosses
        const maxHp = 10 + tier * 4;
        asteroidsRef.current = [];
        ufoRef.current.active = false;

        const nextBosses: BossSprite[] = [];
        for (let i = 0; i < bossCount; i++) {
          const slotX = ((i + 1) / (bossCount + 1)) * width;
          const dir = i % 2 === 0 ? 1 : -1;
          nextBosses.push({
            active: true,
            x: slotX,
            y: -48 - i * 34,
            vx: dir * (62 + tier * 8),
            vy: 0,
            radius: 38,
            hp: maxHp,
            maxHp,
            fireCooldown: 1.9 + i * 0.7,
            droneCooldown: 9.5 + i * 3,
            hitFlash: 0,
            phaseTime: i * 1.4,
            tier,
            name: BOSS_NAMES[(tier - 1 + i) % BOSS_NAMES.length],
          });
        }
        bossesRef.current = nextBosses;

        // Drop a helpful power-up for the boss fight
        spawnPowerUp(width / 2, Math.max(140, sizeRef.current.height * 0.62));
        bossWarningTimerRef.current = 1.9;
        setBossWarning(true);
        playBeep(audioRef, mutedRef.current, 140, 0.35, 'sawtooth', 0.06);
        return;
      }

      bossesRef.current = [];
      // Progressive difficulty scaling across waves
      const critCount = Math.min(10, 2 + waveNum);
      const flakyEscorts = waveNum >= 6 ? Math.min(4, Math.floor((waveNum - 4) / 2)) : 0;
      const speedScale = 1 + Math.min(1.15, (waveNum - 1) * 0.1);
      const list: AsteroidSprite[] = [];
      for (let i = 0; i < critCount; i++) {
        list.push(spawnAsteroid('critical', undefined, undefined, speedScale));
      }
      for (let i = 0; i < flakyEscorts; i++) {
        list.push(spawnAsteroid('flaky', undefined, undefined, speedScale));
      }
      asteroidsRef.current = list;
    },
    [spawnAsteroid, spawnPowerUp]
  );

  const addVectorExplosion = useCallback(
    (x: number, y: number, color: string, shardCount = 5, sparkCount = 10, shardLen = 14) => {
      for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const spd = 35 + Math.random() * 85;
        const maxLife = 0.45 + Math.random() * 0.4;
        shardsRef.current.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 7,
          length: shardLen * (0.7 + Math.random() * 0.6),
          life: maxLife,
          maxLife,
          color,
        });
      }
      for (let i = 0; i < sparkCount; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 55 + Math.random() * 145;
        const maxLife = 0.22 + Math.random() * 0.3;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: maxLife,
          maxLife,
          color,
          size: Math.random() < 0.35 ? 2 : 1.5,
        });
      }
    },
    []
  );

  const addPopup = useCallback((text: string, x: number, y: number, color: string) => {
    popupsRef.current.push({
      x,
      y,
      vy: -26,
      text,
      life: 0.85,
      maxLife: 0.85,
      color,
    });
  }, []);

  const addScore = useCallback(
    (pts: number, x: number, y: number, color: string) => {
      scoreRef.current += pts;
      setScore(scoreRef.current);
      if (scoreRef.current > highScoreRef.current) {
        const persistedBest = saveBugRoidsHighScore(scoreRef.current);
        highScoreRef.current = persistedBest;
        setHighScore(persistedBest);
      }
      addPopup(`+${pts}`, x, y, color);
    },
    [addPopup]
  );

  const startGame = useCallback(() => {
    const { width, height } = sizeRef.current;
    scoreRef.current = 0;
    waveRef.current = 1;
    livesRef.current = 3;
    spreadTimerRef.current = 0;
    rapidTimerRef.current = 0;
    bossWarningTimerRef.current = 0;
    setScore(0);
    setWave(1);
    setLives(3);
    setBossWarning(false);
    setBuffsHud({ spread: 0, rapid: 0, shield: false });
    shipRef.current = {
      x: width / 2,
      y: height / 2,
      vx: 0,
      vy: 0,
      angle: -Math.PI / 2,
      radius: SHIP_RADIUS,
      thrusting: false,
      invulnTimer: 2,
      shieldActive: false,
      alive: true,
    };
    bulletsRef.current = [];
    enemyBulletsRef.current = [];
    powerUpsRef.current = [];
    particlesRef.current = [];
    shardsRef.current = [];
    popupsRef.current = [];
    ufoRef.current.active = false;
    bossesRef.current = [];
    ufoTimerRef.current = 12;
    respawnTimerRef.current = 0;
    spawnWave(1);
    setPhase('playing');
    playBeep(audioRef, mutedRef.current, 520, 0.14, 'triangle', 0.055);
  }, [spawnWave]);

  const togglePause = useCallback(() => {
    setPhase((prev) => {
      if (prev === 'playing') return 'paused';
      if (prev === 'paused') return 'playing';
      return prev;
    });
  }, []);

  useEffect(() => {
    const wrapEl = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrapEl || !canvas) return;

    const resize = () => {
      const rect = wrapEl.getBoundingClientRect();
      const width = Math.max(280, Math.round(rect.width));
      const height = Math.max(220, Math.round(rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      sizeRef.current = { width, height };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      starsRef.current = generateStars(width, height, 36);
      if (phaseRef.current === 'title') {
        shipRef.current.x = width / 2;
        shipRef.current.y = height / 2;
      }
    };

    resize();
    spawnWave(1);
    const observer = new ResizeObserver(resize);
    observer.observe(wrapEl);
    return () => observer.disconnect();
  }, [spawnWave]);

  // Close AudioContext on unmount to avoid leaking audio hardware contexts
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        void audioRef.current.close().catch(() => {});
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const clearInputs = () => {
      inputRef.current = { left: false, right: false, thrust: false, fire: false };
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const isActionControl =
        target !== null && (target.tagName === 'BUTTON' || target.tagName === 'A');

      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        inputRef.current.left = true;
        e.preventDefault();
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        inputRef.current.right = true;
        e.preventDefault();
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        inputRef.current.thrust = true;
        e.preventDefault();
      } else if (e.code === 'Space') {
        if (isActionControl) return;
        inputRef.current.fire = true;
        e.preventDefault();
        if (!e.repeat && (phaseRef.current === 'title' || phaseRef.current === 'gameover')) {
          startGame();
        }
      } else if (e.code === 'Enter') {
        if (isActionControl) return;
        if (!e.repeat && (phaseRef.current === 'title' || phaseRef.current === 'gameover')) {
          e.preventDefault();
          startGame();
        }
      } else if (e.code === 'KeyP') {
        if (!e.repeat && (phaseRef.current === 'playing' || phaseRef.current === 'paused')) {
          e.preventDefault();
          togglePause();
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') inputRef.current.left = false;
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') inputRef.current.right = false;
      else if (e.code === 'ArrowUp' || e.code === 'KeyW') inputRef.current.thrust = false;
      else if (e.code === 'Space') inputRef.current.fire = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) clearInputs();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInputs);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [startGame, togglePause]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      timeRef.current += dt;

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) {
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const { width, height } = sizeRef.current;
      const palette = NES_PALETTE;
      const currentPhase = phaseRef.current;
      const ship = shipRef.current;
      const activeBosses = bossesRef.current;

      if (currentPhase === 'title') {
        for (const a of asteroidsRef.current) {
          a.x = wrap(a.x + a.vx * dt * 0.45, width);
          a.y = wrap(a.y + a.vy * dt * 0.45, height);
          a.angle += a.spin * dt * 0.5;
        }
        ship.angle = -Math.PI / 2 + Math.sin(timeRef.current * 0.8) * 0.22;
      }

      if (currentPhase === 'playing') {
        const input = inputRef.current;
        fireTimerRef.current = Math.max(0, fireTimerRef.current - dt);
        spreadTimerRef.current = Math.max(0, spreadTimerRef.current - dt);
        rapidTimerRef.current = Math.max(0, rapidTimerRef.current - dt);

        if (bossWarningTimerRef.current > 0) {
          bossWarningTimerRef.current = Math.max(0, bossWarningTimerRef.current - dt);
          if (bossWarningTimerRef.current === 0) setBossWarning(false);
        }

        hudSyncTimerRef.current += dt;
        if (hudSyncTimerRef.current >= 0.2) {
          hudSyncTimerRef.current = 0;
          setBuffsHud({
            spread: Math.ceil(spreadTimerRef.current),
            rapid: Math.ceil(rapidTimerRef.current),
            shield: ship.shieldActive,
          });
        }

        if (ship.alive) {
          if (ship.invulnTimer > 0) ship.invulnTimer = Math.max(0, ship.invulnTimer - dt);
          if (input.left) ship.angle -= ROTATION_SPEED * dt;
          if (input.right) ship.angle += ROTATION_SPEED * dt;
          ship.thrusting = input.thrust;
          if (input.thrust) {
            ship.vx += Math.cos(ship.angle) * THRUST_ACCEL * dt;
            ship.vy += Math.sin(ship.angle) * THRUST_ACCEL * dt;
          }
          const dragFactor = Math.pow(DRAG, dt * 60);
          ship.vx *= dragFactor;
          ship.vy *= dragFactor;
          ship.x = wrap(ship.x + ship.vx * dt, width);
          ship.y = wrap(ship.y + ship.vy * dt, height);

          const isRapid = rapidTimerRef.current > 0;
          const isSpread = spreadTimerRef.current > 0;
          const maxBullets = isRapid ? MAX_BULLETS_RAPID : MAX_BULLETS_BASE;
          const cooldown = isRapid ? FIRE_COOLDOWN_RAPID : FIRE_COOLDOWN_BASE;

          if (input.fire && fireTimerRef.current <= 0 && bulletsRef.current.length < maxBullets) {
            fireTimerRef.current = cooldown;
            const angles = isSpread ? [ship.angle - 0.18, ship.angle, ship.angle + 0.18] : [ship.angle];
            for (const ang of angles) {
              bulletsRef.current.push({
                x: ship.x + Math.cos(ang) * 19,
                y: ship.y + Math.sin(ang) * 19,
                vx: Math.cos(ang) * BULLET_SPEED + ship.vx * 0.25,
                vy: Math.sin(ang) * BULLET_SPEED + ship.vy * 0.25,
                life: BULLET_LIFE,
              });
            }
            playBeep(audioRef, mutedRef.current, isSpread ? 820 : 720, 0.075, 'square', 0.03);
          }
        } else {
          respawnTimerRef.current -= dt;
          if (respawnTimerRef.current <= 0) {
            ship.x = width / 2;
            ship.y = height / 2;
            ship.vx = 0;
            ship.vy = 0;
            ship.angle = -Math.PI / 2;
            ship.invulnTimer = 2.2;
            ship.alive = true;
          }
        }

        // Player bullets
        bulletsRef.current = bulletsRef.current.filter((b) => {
          b.x = wrap(b.x + b.vx * dt, width);
          b.y = wrap(b.y + b.vy * dt, height);
          b.life -= dt;
          return b.life > 0;
        });

        // Enemy bullets (from Boss)
        enemyBulletsRef.current = enemyBulletsRef.current.filter((eb) => {
          eb.x += eb.vx * dt;
          eb.y += eb.vy * dt;
          eb.life -= dt;
          return (
            eb.life > 0 &&
            eb.x > -16 &&
            eb.x < width + 16 &&
            eb.y > -16 &&
            eb.y < height + 16
          );
        });

        const collectPowerUp = (pu: PowerUpSprite) => {
          const meta = POWERUP_META[pu.kind];
          if (pu.kind === 'spread') {
            spreadTimerRef.current = 10;
          } else if (pu.kind === 'rapid') {
            rapidTimerRef.current = 10;
          } else if (pu.kind === 'shield') {
            ship.shieldActive = true;
          }
          setBuffsHud({
            spread: Math.ceil(spreadTimerRef.current),
            rapid: Math.ceil(rapidTimerRef.current),
            shield: ship.shieldActive,
          });
          addPopup(`${meta.label}!`, pu.x, pu.y, meta.color);
          addVectorExplosion(pu.x, pu.y, meta.color, 3, 6, 8);
          playBeep(audioRef, mutedRef.current, 920, 0.14, 'triangle', 0.055);
        };

        // Power-ups drift & pickup (by ship OR by shooting them!)
        const deadBulletsFromPu = new Set<number>();
        powerUpsRef.current = powerUpsRef.current.filter((pu) => {
          pu.x = wrap(pu.x + pu.vx * dt, width);
          pu.y = wrap(pu.y + pu.vy * dt, height);
          pu.angle += 1.8 * dt;
          pu.life -= dt;

          if (ship.alive && distSq(ship.x, ship.y, pu.x, pu.y) < (ship.radius + 15) ** 2) {
            collectPowerUp(pu);
            return false;
          }

          for (let bi = 0; bi < bulletsRef.current.length; bi++) {
            if (deadBulletsFromPu.has(bi)) continue;
            const b = bulletsRef.current[bi];
            if (distSq(b.x, b.y, pu.x, pu.y) < 17 * 17) {
              deadBulletsFromPu.add(bi);
              collectPowerUp(pu);
              return false;
            }
          }

          return pu.life > 0;
        });

        if (deadBulletsFromPu.size > 0) {
          bulletsRef.current = bulletsRef.current.filter((_, i) => !deadBulletsFromPu.has(i));
        }

        // Asteroids
        for (const a of asteroidsRef.current) {
          a.x = wrap(a.x + a.vx * dt, width);
          a.y = wrap(a.y + a.vy * dt, height);
          a.angle += a.spin * dt;
        }

        // Bosses AI (Wave 5: 1 boss, Wave 10: 2 bosses, Wave 15+: 3 bosses)
        const hasActiveBoss = activeBosses.length > 0;
        for (let bi = 0; bi < activeBosses.length; bi++) {
          const boss = activeBosses[bi];
          boss.phaseTime += dt;
          if (boss.hitFlash > 0) boss.hitFlash = Math.max(0, boss.hitFlash - dt);

          const targetY = Math.max(76, Math.min(114, height * 0.25)) + (bi % 2) * 24;
          if (boss.y < targetY) {
            boss.y += 72 * dt;
          } else {
            boss.x += boss.vx * dt;
            if (boss.x < 68) {
              boss.x = 68;
              boss.vx = Math.abs(boss.vx);
            } else if (boss.x > width - 68) {
              boss.x = width - 68;
              boss.vx = -Math.abs(boss.vx);
            }
            boss.y = targetY + Math.sin(boss.phaseTime * 2.1) * 18;
          }

          // Boss aimed shots (scales smoothly with tier, balanced when multiple bosses are active)
          boss.fireCooldown -= dt;
          if (boss.fireCooldown <= 0 && ship.alive) {
            const multiBossPenalty = activeBosses.length > 1 ? 0.55 : 0;
            boss.fireCooldown = Math.max(1.25, 2.35 - boss.tier * 0.16 + multiBossPenalty);
            const aim = Math.atan2(ship.y - boss.y, ship.x - boss.x);
            const spreadShots = boss.tier >= 3 && activeBosses.length === 1 ? [-0.18, 0, 0.18] : boss.tier >= 2 ? [-0.14, 0.14] : [0];
            for (const offset of spreadShots) {
              const spd = 145 + boss.tier * 12;
              enemyBulletsRef.current.push({
                x: boss.x,
                y: boss.y + 24,
                vx: Math.cos(aim + offset) * spd,
                vy: Math.sin(aim + offset) * spd,
                life: 3.6,
              });
            }
            playBeep(audioRef, mutedRef.current, 260, 0.1, 'sawtooth', 0.032);
          }

          // Boss occasionally deploys 1 small TYPO drone
          boss.droneCooldown -= dt;
          if (boss.droneCooldown <= 0 && asteroidsRef.current.length < 2) {
            boss.droneCooldown = 9.5 + activeBosses.length * 2;
            asteroidsRef.current.push(spawnAsteroid('typo', boss.x, boss.y + 24, 0.85));
          }
        }

        // Bonus UFO (non-boss waves — slightly more frequent on higher waves)
        const ufo = ufoRef.current;
        if (!hasActiveBoss) {
          if (!ufo.active) {
            ufoTimerRef.current -= dt;
            if (ufoTimerRef.current <= 0) {
              const fromLeft = Math.random() < 0.5;
              ufo.active = true;
              ufo.x = fromLeft ? -24 : width + 24;
              ufo.y = 48 + Math.random() * Math.max(60, height - 96);
              ufo.vx = (fromLeft ? 1 : -1) * (105 + Math.min(55, waveRef.current * 5));
              ufo.vy = 0;
              ufoTimerRef.current = Math.max(10, 18 - waveRef.current * 0.5) + Math.random() * 8;
            }
          } else {
            ufo.pulse += dt;
            ufo.x += ufo.vx * dt;
            ufo.y = wrap(ufo.y + Math.sin(ufo.pulse * 3) * 32 * dt, height);
            if (ufo.x < -36 || ufo.x > width + 36) {
              ufo.active = false;
            }
          }
        }

        // Player bullets vs Asteroids / UFO / Bosses
        const spawnedChildren: AsteroidSprite[] = [];
        const deadAsteroids = new Set<number>();
        const deadBullets = new Set<number>();
        const deadBossIndices = new Set<number>();
        const childSpeedScale = 1 + Math.min(0.95, (waveRef.current - 1) * 0.08);

        bulletsRef.current.forEach((b, bi) => {
          if (deadBullets.has(bi)) return;

          // Vs Bosses
          for (let bossIdx = 0; bossIdx < activeBosses.length; bossIdx++) {
            if (deadBossIndices.has(bossIdx)) continue;
            const boss = activeBosses[bossIdx];
            if (distSq(b.x, b.y, boss.x, boss.y) < (boss.radius + 4) ** 2) {
              deadBullets.add(bi);
              boss.hp -= 1;
              boss.hitFlash = 0.09;
              addVectorExplosion(b.x, b.y, palette.flaky, 2, 5, 8);
              playBeep(audioRef, mutedRef.current, 320, 0.06, 'square', 0.03);

              if (boss.hp <= 0) {
                deadBossIndices.add(bossIdx);
                addVectorExplosion(boss.x, boss.y, palette.critical, 12, 22, 22);
                addVectorExplosion(boss.x, boss.y, palette.ufo, 8, 14, 15);
                addScore(1000 * boss.tier, boss.x, boss.y, palette.flaky);
                spawnPowerUp(boss.x, boss.y);
                playBeep(audioRef, mutedRef.current, 110, 0.5, 'sawtooth', 0.075);
              }
              return;
            }
          }

          // Vs Asteroids
          for (const a of asteroidsRef.current) {
            if (deadAsteroids.has(a.id)) continue;
            if (distSq(b.x, b.y, a.x, a.y) < (a.radius + 3) * (a.radius + 3)) {
              deadBullets.add(bi);
              deadAsteroids.add(a.id);
              const color =
                a.tier === 'critical'
                  ? palette.critical
                  : a.tier === 'flaky'
                    ? palette.flaky
                    : palette.typo;
              addVectorExplosion(
                a.x,
                a.y,
                color,
                a.tier === 'critical' ? 6 : 4,
                a.tier === 'critical' ? 12 : 8,
                a.tier === 'critical' ? 16 : 11
              );
              addScore(a.points, a.x, a.y, color);
              playBeep(
                audioRef,
                mutedRef.current,
                a.tier === 'critical' ? 150 : a.tier === 'flaky' ? 230 : 340,
                0.14,
                'sawtooth',
                0.042
              );

              if (a.tier !== 'typo' && Math.random() < 0.16) {
                spawnPowerUp(a.x, a.y);
              }

              const nextTier = ASTEROID_CONFIG[a.tier].nextTier;
              if (nextTier) {
                spawnedChildren.push(spawnAsteroid(nextTier, a.x, a.y, childSpeedScale));
                spawnedChildren.push(spawnAsteroid(nextTier, a.x, a.y, childSpeedScale));
              }
              break;
            }
          }

          // Vs UFO
          if (
            !deadBullets.has(bi) &&
            ufo.active &&
            distSq(b.x, b.y, ufo.x, ufo.y) < (ufo.radius + 4) ** 2
          ) {
            deadBullets.add(bi);
            ufo.active = false;
            addVectorExplosion(ufo.x, ufo.y, palette.ufo, 7, 14, 14);
            addScore(250, ufo.x, ufo.y, palette.ufo);
            spawnPowerUp(ufo.x, ufo.y);
            playBeep(audioRef, mutedRef.current, 880, 0.2, 'triangle', 0.055);
          }
        });

        if (deadBossIndices.size > 0) {
          bossesRef.current = activeBosses.filter((_, idx) => !deadBossIndices.has(idx));
          if (bossesRef.current.length === 0) {
            enemyBulletsRef.current = [];
            if (livesRef.current < 4) {
              livesRef.current += 1;
              setLives(livesRef.current);
              addPopup('+1 SHIP', width / 2, height * 0.35, palette.bullet);
            }
          }
        }

        if (deadBullets.size > 0) {
          bulletsRef.current = bulletsRef.current.filter((_, i) => !deadBullets.has(i));
        }
        if (deadAsteroids.size > 0 || spawnedChildren.length > 0) {
          asteroidsRef.current = [
            ...asteroidsRef.current.filter((a) => !deadAsteroids.has(a.id)),
            ...spawnedChildren,
          ];
        }

        // Ship damage check (Asteroids / UFO / Bosses / Enemy bullets)
        if (ship.alive && ship.invulnTimer <= 0) {
          const hitAsteroid = asteroidsRef.current.some(
            (a) => distSq(ship.x, ship.y, a.x, a.y) < (a.radius + ship.radius - 3) ** 2
          );
          const hitUfo =
            ufo.active && distSq(ship.x, ship.y, ufo.x, ufo.y) < (ufo.radius + ship.radius) ** 2;
          const hitBoss = bossesRef.current.some(
            (b) => distSq(ship.x, ship.y, b.x, b.y) < (b.radius + ship.radius - 4) ** 2
          );
          let hitEnemyBulletIdx = -1;
          for (let i = 0; i < enemyBulletsRef.current.length; i++) {
            const eb = enemyBulletsRef.current[i];
            if (distSq(ship.x, ship.y, eb.x, eb.y) < (ship.radius + 4) ** 2) {
              hitEnemyBulletIdx = i;
              break;
            }
          }

          if (hitAsteroid || hitUfo || hitBoss || hitEnemyBulletIdx >= 0) {
            if (hitEnemyBulletIdx >= 0) {
              enemyBulletsRef.current.splice(hitEnemyBulletIdx, 1);
            }
            if (hitUfo) ufo.active = false;

            if (ship.shieldActive) {
              // Shield absorbs the hit cleanly
              ship.shieldActive = false;
              ship.invulnTimer = 1.2;
              addVectorExplosion(ship.x, ship.y, palette.cockpit, 6, 10, 12);
              addPopup('SHIELD BROKEN', ship.x, ship.y - 16, palette.cockpit);
              playBeep(audioRef, mutedRef.current, 420, 0.2, 'triangle', 0.055);
              setBuffsHud((prev) => ({ ...prev, shield: false }));
            } else {
              ship.alive = false;
              addVectorExplosion(ship.x, ship.y, palette.ship, 7, 10, 15);
              addVectorExplosion(ship.x, ship.y, palette.cockpit, 3, 6, 8);
              playBeep(audioRef, mutedRef.current, 105, 0.36, 'sawtooth', 0.065);
              livesRef.current -= 1;
              setLives(livesRef.current);
              if (livesRef.current <= 0) {
                setPhase('gameover');
              } else {
                respawnTimerRef.current = 1.3;
              }
            }
          }
        }

        // Advance wave when all asteroids AND bosses are cleared
        if (asteroidsRef.current.length === 0 && bossesRef.current.length === 0) {
          waveRef.current += 1;
          setWave(waveRef.current);
          spawnWave(waveRef.current);
          if (waveRef.current % 5 !== 0) {
            playBeep(audioRef, mutedRef.current, 600, 0.18, 'triangle', 0.05);
          }
        }
      }

      if (currentPhase !== 'paused') {
        shardsRef.current = shardsRef.current.filter((s) => {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.angle += s.spin * dt;
          s.vx *= 0.985;
          s.vy *= 0.985;
          s.life -= dt;
          return s.life > 0;
        });

        particlesRef.current = particlesRef.current.filter((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= dt;
          return p.life > 0;
        });

        popupsRef.current = popupsRef.current.filter((p) => {
          p.y += p.vy * dt;
          p.life -= dt;
          return p.life > 0;
        });
      }

      // Render 8-Bit Arcade frame
      drawBackdrop(ctx, width, height, starsRef.current, palette, timeRef.current);
      for (const a of asteroidsRef.current) drawAsteroid(ctx, a, timeRef.current);
      for (const pu of powerUpsRef.current) drawPowerUp(ctx, pu, timeRef.current);
      drawUfo(ctx, ufoRef.current);
      for (const b of bossesRef.current) drawBoss(ctx, b, palette, timeRef.current);
      for (const eb of enemyBulletsRef.current) drawEnemyBullet(ctx, eb, palette, timeRef.current);
      for (const b of bulletsRef.current) drawBullet(ctx, b, palette);
      drawShip(ctx, ship, palette, timeRef.current);
      drawLineShards(ctx, shardsRef.current);
      drawParticles(ctx, particlesRef.current);
      drawPopups(ctx, popupsRef.current);

      for (let i = 0; i < livesRef.current; i++) {
        drawMiniShipLife(ctx, 24 + i * 22, 24);
      }

      drawCrtOverlay(ctx, width, height);

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [addPopup, addScore, addVectorExplosion, spawnAsteroid, spawnPowerUp, spawnWave]);

  const setTouchControl = (key: keyof InputState, active: boolean) => {
    inputRef.current[key] = active;
  };

  return (
    <div className="bugroids-shell" data-testid="bugroids-shell">
      <div className="bugroids-hud">
        <div className="bugroids-stats">
          <span>
            SCORE <strong>{String(score).padStart(5, '0')}</strong>
          </span>
          <span>
            HI <strong>{String(highScore).padStart(5, '0')}</strong>
          </span>
          <span>
            WAVE <strong>{String(wave).padStart(2, '0')}</strong>
          </span>
          <span>
            SHIPS <strong>{lives}</strong>
          </span>
          {buffsHud.spread > 0 && (
            <span className="bugroids-buff" style={{ color: '#f8d820', borderColor: '#f8d820' }}>
              A {buffsHud.spread}s
            </span>
          )}
          {buffsHud.rapid > 0 && (
            <span className="bugroids-buff" style={{ color: '#58f858', borderColor: '#58f858' }}>
              P {buffsHud.rapid}s
            </span>
          )}
          {buffsHud.shield && (
            <span className="bugroids-buff" style={{ color: '#3cbcfc', borderColor: '#3cbcfc' }}>
              RETRY
            </span>
          )}
        </div>

        <div className="bugroids-hud-actions">
          {(phase === 'playing' || phase === 'paused') && (
            <button
              type="button"
              className="bugroids-icon-btn"
              onClick={(e) => {
                e.currentTarget.blur();
                togglePause();
              }}
              aria-label={phase === 'paused' ? 'Resume' : 'Pause'}
              title={phase === 'paused' ? 'Resume (P)' : 'Pause (P)'}
            >
              {phase === 'paused' ? <Play size={13} /> : <Pause size={13} />}
            </button>
          )}
          <button
            type="button"
            className="bugroids-icon-btn"
            onClick={(e) => {
              e.currentTarget.blur();
              setMuted((m) => !m);
            }}
            aria-label={muted ? 'Unmute' : 'Mute'}
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>
        </div>
      </div>

      <div className="bugroids-stage" ref={wrapRef}>
        <canvas
          ref={canvasRef}
          className="bugroids-canvas"
          data-testid="bugroids-canvas"
          aria-label="BUG-ROIDS Asteroids game canvas"
        />

        {bossWarning && phase === 'playing' && (
          <div className="bugroids-boss-banner" role="status">
            {locale === 'es'
              ? `ALERTA // BOSS OLEADA ${String(wave).padStart(2, '0')}`
              : `WARNING // WAVE ${String(wave).padStart(2, '0')} BOSS`}
          </div>
        )}

        {phase === 'title' && (
          <div className="bugroids-overlay">
            <div className="bugroids-arcade-card">
              <p className="bugroids-kicker">SDET-OS 8-BIT ARCADE // 1985</p>
              <h2 className="bugroids-title">BUG-ROIDS</h2>
              <p className="bugroids-legend">
                <span style={{ color: '#e40058' }}>■ 20</span>
                <span style={{ color: '#f8b800' }}>■ 50</span>
                <span style={{ color: '#3cbcfc' }}>■ 100</span>
                <span style={{ color: '#d800cc' }}>▲ 250</span>
              </p>
              <p className="bugroids-legend bugroids-legend-sub">
                <span style={{ color: '#f8d820' }}>[A] ASSERT</span>
                <span style={{ color: '#3cbcfc' }}>[R] RETRY</span>
                <span style={{ color: '#58f858' }}>[P] PARALLEL</span>
              </p>
              <button
                type="button"
                className="bugroids-arcade-btn"
                data-testid="bugroids-start-btn"
                onClick={startGame}
              >
                <Play size={13} />
                <span>{locale === 'es' ? 'INICIAR [SPACE]' : 'START [SPACE]'}</span>
              </button>
              <p className="bugroids-controls-hint">
                {locale === 'es'
                  ? '← → / A D GIRAR · ↑ / W IMPULSO · SPACE DISPARO · BOSS CADA 5 OLEADAS'
                  : '← → / A D ROTATE · ↑ / W THRUST · SPACE FIRE · BOSS EVERY 5 WAVES'}
              </p>
            </div>
          </div>
        )}

        {phase === 'paused' && (
          <div className="bugroids-overlay">
            <div className="bugroids-arcade-card">
              <h2 className="bugroids-title">{locale === 'es' ? 'PAUSA' : 'PAUSED'}</h2>
              <button type="button" className="bugroids-arcade-btn" onClick={togglePause}>
                <Play size={13} />
                <span>{locale === 'es' ? 'CONTINUAR' : 'RESUME'}</span>
              </button>
            </div>
          </div>
        )}

        {phase === 'gameover' && (
          <div className="bugroids-overlay">
            <div className="bugroids-arcade-card">
              <p className="bugroids-kicker" style={{ color: '#ff3b30' }}>
                GAME OVER
              </p>
              <h2 className="bugroids-title">{String(score).padStart(5, '0')}</h2>
              <p className="bugroids-desc">
                {`HI ${String(highScore).padStart(5, '0')} · WAVE ${String(wave).padStart(2, '0')}`}
              </p>
              <button type="button" className="bugroids-arcade-btn" onClick={startGame}>
                <RotateCcw size={13} />
                <span>{locale === 'es' ? 'REINTENTAR [ENTER]' : 'PLAY AGAIN [ENTER]'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div
        className="bugroids-touch-bar"
        aria-label={locale === 'es' ? 'Controles táctiles' : 'Touch controls'}
      >
        <div className="bugroids-touch-group">
          <button
            type="button"
            className="bugroids-touch-btn"
            aria-label={locale === 'es' ? 'Girar izquierda' : 'Rotate left'}
            onPointerDown={() => setTouchControl('left', true)}
            onPointerUp={() => setTouchControl('left', false)}
            onPointerCancel={() => setTouchControl('left', false)}
            onPointerLeave={() => setTouchControl('left', false)}
          >
            ↺
          </button>
          <button
            type="button"
            className="bugroids-touch-btn"
            aria-label={locale === 'es' ? 'Girar derecha' : 'Rotate right'}
            onPointerDown={() => setTouchControl('right', true)}
            onPointerUp={() => setTouchControl('right', false)}
            onPointerCancel={() => setTouchControl('right', false)}
            onPointerLeave={() => setTouchControl('right', false)}
          >
            ↻
          </button>
        </div>
        <div className="bugroids-touch-group">
          <button
            type="button"
            className="bugroids-touch-btn"
            aria-label={locale === 'es' ? 'Acelerar' : 'Thrust'}
            onPointerDown={() => setTouchControl('thrust', true)}
            onPointerUp={() => setTouchControl('thrust', false)}
            onPointerCancel={() => setTouchControl('thrust', false)}
            onPointerLeave={() => setTouchControl('thrust', false)}
          >
            ▲
          </button>
          <button
            type="button"
            className="bugroids-touch-btn is-fire"
            aria-label={locale === 'es' ? 'Disparar' : 'Fire'}
            onPointerDown={() => setTouchControl('fire', true)}
            onPointerUp={() => setTouchControl('fire', false)}
            onPointerCancel={() => setTouchControl('fire', false)}
            onPointerLeave={() => setTouchControl('fire', false)}
          >
            ●
          </button>
        </div>
      </div>
    </div>
  );
}

export default BugRoidsApp;
