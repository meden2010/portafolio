import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { usePreferences } from '../../state/PreferencesContext';

interface MacBookSceneProps {
  onComplete: () => void;
}

type IntroPhase = 'sitting' | 'opening' | 'login' | 'zooming';

function smootherstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function RoomAndDeskEnvironment() {
  return (
    <group>
      {/* Back wall (warm cream/sand plaster) */}
      <mesh position={[0, 0.55, -0.78]} receiveShadow>
        <planeGeometry args={[5.2, 2.8]} />
        <meshStandardMaterial color="#d8cfc2" roughness={0.92} />
      </mesh>

      {/* Left wall with soft warm daylight feel */}
      <mesh position={[-1.45, 0.55, 0.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[2.6, 2.8]} />
        <meshStandardMaterial color="#cfc5b7" roughness={0.94} />
      </mesh>

      {/* Right wall */}
      <mesh position={[1.45, 0.55, 0.2]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[2.6, 2.8]} />
        <meshStandardMaterial color="#c8beb0" roughness={0.94} />
      </mesh>

      {/* Soft window light panel on left wall */}
      <mesh position={[-1.43, 0.62, -0.15]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.9, 1.05]} />
        <meshBasicMaterial color="#fff7e8" />
      </mesh>

      {/* Minimal framed wall print behind desk */}
      <group position={[0.42, 0.52, -0.76]}>
        <mesh>
          <boxGeometry args={[0.38, 0.46, 0.018]} />
          <meshStandardMaterial color="#4e3624" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[0.33, 0.41]} />
          <meshStandardMaterial color="#efe9df" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.02, 0.012]}>
          <circleGeometry args={[0.09, 32]} />
          <meshStandardMaterial color="#6c8472" roughness={0.8} />
        </mesh>
      </group>

      {/* Subtle wooden wall shelf on left */}
      <mesh position={[-0.56, 0.42, -0.71]} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.022, 0.14]} />
        <meshStandardMaterial color="#6f4a30" roughness={0.7} />
      </mesh>

      {/* Warm brown walnut/oak wooden desk */}
      <mesh position={[0, -0.016, -0.04]} receiveShadow castShadow>
        <boxGeometry args={[1.65, 0.032, 0.92]} />
        <meshStandardMaterial color="#7d5336" roughness={0.62} metalness={0.06} />
      </mesh>

      {/* Slightly darker wooden front edge trim */}
      <mesh position={[0, -0.016, 0.422]}>
        <boxGeometry args={[1.65, 0.032, 0.008]} />
        <meshStandardMaterial color="#5d3b24" roughness={0.58} metalness={0.08} />
      </mesh>

      {/* Warm charcoal felt desk pad under the MacBook */}
      <mesh position={[0, 0.0006, -0.01]} receiveShadow>
        <boxGeometry args={[0.66, 0.0014, 0.36]} />
        <meshStandardMaterial color="#2c2927" roughness={0.92} metalness={0.02} />
      </mesh>

      {/* Desk lamp silhouette on the left */}
      <group position={[-0.52, 0, -0.22]}>
        <mesh position={[0, 0.009, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.072, 0.018, 28]} />
          <meshStandardMaterial color="#2b2725" roughness={0.45} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.16, -0.02]} rotation={[0.14, 0, 0]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 0.32, 16]} />
          <meshStandardMaterial color="#2b2725" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0.04, 0.31, 0.02]} rotation={[0.35, 0, -0.45]} castShadow>
          <coneGeometry args={[0.075, 0.1, 24]} />
          <meshStandardMaterial color="#302b28" roughness={0.4} metalness={0.35} />
        </mesh>
      </group>

      {/* Real ceramic coffee mug with side handle, hollow rim, and espresso + crema */}
      <group position={[0.39, 0, 0.04]} rotation={[0, 0.15, 0]}>
        {/* Outer ceramic body (open top so coffee sits visibly inside) */}
        <mesh position={[0, 0.046, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.041, 0.036, 0.092, 36, 1, true]} />
          <meshStandardMaterial color="#f2ece2" roughness={0.28} metalness={0.04} side={THREE.DoubleSide} />
        </mesh>
        {/* Inner bottom */}
        <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.036, 32]} />
          <meshStandardMaterial color="#ded6ca" roughness={0.5} />
        </mesh>
        {/* Soft rounded ceramic lip */}
        <mesh position={[0, 0.092, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.039, 0.0045, 16, 36]} />
          <meshStandardMaterial color="#f8f3eb" roughness={0.24} metalness={0.04} />
        </mesh>
        {/* Dark coffee surface clearly visible inside the mug rim */}
        <mesh position={[0, 0.086, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.0385, 32]} />
          <meshStandardMaterial color="#3c2213" roughness={0.18} metalness={0.08} />
        </mesh>
        {/* Subtle crema ring */}
        <mesh position={[0, 0.0866, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.024, 0.0365, 32]} />
          <meshStandardMaterial color="#96633d" roughness={0.35} />
        </mesh>
        {/* Ceramic handle (C-curve torus facing right-front) */}
        <mesh position={[0.041, 0.05, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[0.024, 0.006, 16, 28, Math.PI]} />
          <meshStandardMaterial color="#f2ece2" roughness={0.28} metalness={0.04} />
        </mesh>
      </group>

      {/* Subtle office chair armrests at bottom edge while sitting */}
      <mesh position={[-0.31, -0.09, 0.45]}>
        <boxGeometry args={[0.048, 0.03, 0.28]} />
        <meshStandardMaterial color="#2a2625" roughness={0.65} />
      </mesh>
      <mesh position={[0.31, -0.09, 0.45]}>
        <boxGeometry args={[0.048, 0.03, 0.28]} />
        <meshStandardMaterial color="#2a2625" roughness={0.65} />
      </mesh>
    </group>
  );
}

interface RigProps {
  canStart: boolean;
  onReady: () => void;
  onComplete: () => void;
  onPhaseChange: (phase: IntroPhase) => void;
}

function MacBookRig({ canStart, onReady, onComplete, onPhaseChange }: RigProps) {
  const gltf = useGLTF('/models/macbook/scene.gltf');
  const { camera } = useThree();
  const { content, theme } = usePreferences();

  const mixer = useMemo(() => new THREE.AnimationMixer(gltf.scene), [gltf.scene]);
  const clip = gltf.animations[0];

  const elapsedRef = useRef(0);
  const warmupFramesRef = useRef(0);
  const readyFiredRef = useRef(false);
  const completedRef = useRef(false);
  const lastPhaseRef = useRef<IntroPhase>('sitting');
  const screenDivRef = useRef<HTMLDivElement | null>(null);
  const [passwordCount, setPasswordCount] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [screenMounted, setScreenMounted] = useState(false);

  // Darken built-in glTF XDR screen material so it looks cleanly off while opening (no green bleed)
  useEffect(() => {
    gltf.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mat of mats) {
          if (mat.name === 'Display_XDR' && 'emissiveIntensity' in mat) {
            const std = mat as THREE.MeshStandardMaterial;
            std.emissiveIntensity = 0;
            std.color.set('#0a0a0d');
            std.roughness = 0.14;
            std.metalness = 0.2;
          }
        }
      }
    });
  }, [gltf.scene]);

  // Start lid at t = 4.0s (100% closed state in Close_Open)
  useEffect(() => {
    if (!clip) return;
    const action = mixer.clipAction(clip);
    action.play();
    action.paused = true;
    action.time = 4.0;
    mixer.update(0);
    return () => {
      action.stop();
    };
  }, [clip, mixer]);

  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    // Let WebGL finish initial shader/texture upload before lifting loading curtain or advancing clock
    if (warmupFramesRef.current < 4) {
      warmupFramesRef.current += 1;
      return;
    }

    if (!readyFiredRef.current) {
      readyFiredRef.current = true;
      onReady();
    }

    // Hold camera & lid at starting pose while the 3s curtain is visible
    if (!canStart) {
      camera.position.set(0.12, 0.6, 0.92);
      lookTarget.set(0, 0.03, -0.05);
      camera.lookAt(lookTarget);
      return;
    }

    const dt = Math.min(delta, 0.033);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    // Phase timeline (~7.2s total, silky smooth):
    // 0.0s -> 1.8s : sitting down in the chair
    // 1.8s -> 3.6s : opening MacBook lid (screen stays cleanly off until lid is 100% open!)
    // 3.6s -> 5.7s : Lock Screen fades in smoothly (0->1), types password, unlocks
    // 5.7s -> 7.1s : Smooth zoom directly into the XDR screen
    let nextPhase: IntroPhase = 'sitting';
    if (t >= 5.7) nextPhase = 'zooming';
    else if (t >= 3.6) nextPhase = 'login';
    else if (t >= 1.8) nextPhase = 'opening';

    if (nextPhase !== lastPhaseRef.current) {
      lastPhaseRef.current = nextPhase;
      onPhaseChange(nextPhase);
    }

    // 1. POV approach & sit down (0.0s -> 1.8s)
    if (t < 1.8) {
      const p = smootherstep(t / 1.8);
      const gentleBob = Math.sin(p * Math.PI) * 0.01;
      camera.position.set(
        THREE.MathUtils.lerp(0.12, 0, p),
        THREE.MathUtils.lerp(0.6, 0.285, p) + gentleBob,
        THREE.MathUtils.lerp(0.92, 0.45, p)
      );
      lookTarget.set(0, THREE.MathUtils.lerp(0.03, 0.075, p), -0.05);
      camera.lookAt(lookTarget);
    }

    // 2. Smooth lid opening (1.8s -> 3.6s => clip 4.55s -> 7.0s)
    if (clip) {
      const action = mixer.clipAction(clip);
      if (t < 1.8) {
        action.time = 4.0;
      } else if (t <= 3.6) {
        const openP = smootherstep((t - 1.8) / 1.8);
        action.time = THREE.MathUtils.lerp(4.55, 7.0, openP);
      } else {
        action.time = 7.0;
      }
      mixer.update(0);
    }

    if (t >= 1.8 && t < 5.7) {
      const settleP = smootherstep((t - 1.8) / 2.0);
      camera.position.set(
        0,
        THREE.MathUtils.lerp(0.285, 0.242, settleP),
        THREE.MathUtils.lerp(0.45, 0.34, settleP)
      );
      lookTarget.set(
        0,
        THREE.MathUtils.lerp(0.075, 0.1287, settleP),
        THREE.MathUtils.lerp(-0.05, -0.1631, settleP)
      );
      camera.lookAt(lookTarget);
    }

    // 3. ONLY mount & fade in Lock Screen AFTER lid is 100% open (t >= 3.62s) — via DOM ref (zero React re-renders)
    if (t >= 3.55 && !screenMounted) {
      setScreenMounted(true);
    }
    if (t >= 3.62 && screenDivRef.current) {
      const nextOp = Math.min(1, (t - 3.62) / 0.42);
      screenDivRef.current.style.opacity = String(nextOp);
    }

    // Password typing (4.05s -> 5.25s) + unlock (5.35s)
    if (t >= 4.05 && t < 5.35) {
      const dots = Math.min(10, Math.floor(((t - 4.05) / 1.15) * 10) + 1);
      if (dots !== passwordCount) {
        setPasswordCount(dots);
      }
    } else if (t >= 5.35 && !unlocked) {
      setPasswordCount(10);
      setUnlocked(true);
    }

    // 4. Silky zoom directly into the XDR display (5.7s -> 7.05s)
    if (t >= 5.7) {
      const zoomP = smootherstep((t - 5.7) / 1.35);
      camera.position.set(
        0,
        THREE.MathUtils.lerp(0.242, 0.146, zoomP),
        THREE.MathUtils.lerp(0.34, -0.112, zoomP)
      );
      lookTarget.set(0, 0.1287, -0.1631);
      camera.lookAt(lookTarget);
    }

    if (t >= 7.05 && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  });

  const wallpaperUrl = theme === 'dark' ? '/wallpapers/dark.jpg' : '/wallpapers/light.jpg';

  return (
    <group>
      <primitive object={gltf.scene} />

      {/* Rendered ONLY once the lid is fully open, fading smoothly inside the exact XDR glass */}
      {screenMounted && (
        <Html
          transform
          position={[0, 0.1289, -0.1599]}
          rotation={[-0.349, 0, 0]}
          scale={0.0108}
          style={{
            width: '1264px',
            height: '816px',
            pointerEvents: 'none',
          }}
        >
          <div
            ref={screenDivRef}
            style={{
              width: '1264px',
              height: '816px',
              borderRadius: '14px',
              overflow: 'hidden',
              opacity: 0,
              backgroundImage: `url(${wallpaperUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '68px 48px 72px',
              color: theme === 'light' && unlocked ? '#18211a' : '#ffffff',
              fontFamily: 'var(--font-sans)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: unlocked
                  ? 'rgba(0,0,0,0.02)'
                  : 'rgba(12, 10, 18, 0.34)',
                transition: 'background 0.45s ease',
              }}
            />

            <div
              style={{
                position: 'relative',
                textAlign: 'center',
                marginTop: 16,
                opacity: unlocked ? 0 : 1,
                transition: 'opacity 0.35s ease',
              }}
            >
              <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>
                09:41
              </div>
              <div style={{ fontSize: 26, opacity: 0.9, marginTop: 8 }}>
                {content.profile.role}
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 20,
                opacity: unlocked ? 0 : 1,
                transform: unlocked ? 'scale(0.95)' : 'scale(1)',
                transition: 'opacity 0.38s ease, transform 0.38s ease',
              }}
            >
              <img
                src={content.profile.avatar}
                alt={content.profile.shortName}
                decoding="sync"
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '4px solid rgba(255,255,255,0.78)',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
                }}
              />
              <div style={{ fontSize: 30, fontWeight: 600, textShadow: '0 4px 16px rgba(0,0,0,0.45)' }}>
                {content.profile.shortName}
              </div>

              <div
                style={{
                  width: 352,
                  height: 56,
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.24)',
                  backdropFilter: 'blur(28px)',
                  border: '2px solid rgba(255,255,255,0.42)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 24px',
                  fontSize: 30,
                  letterSpacing: '6px',
                }}
              >
                {'•'.repeat(passwordCount)}
              </div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export function MacBookScene({ onComplete }: MacBookSceneProps) {
  const { content, locale } = usePreferences();
  const [gpuReady, setGpuReady] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const sceneReady = gpuReady;

  const finishIntro = () => {
    if (fadingOut) return;
    setFadingOut(true);
    window.setTimeout(() => {
      onComplete();
    }, 360);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finishIntro();
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName))
      ) {
        return;
      }
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fadingOut]);

  useEffect(() => {
    const safety = window.setTimeout(() => {
      finishIntro();
    }, 9500);
    return () => window.clearTimeout(safety);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`intro-overlay ${fadingOut ? 'is-fading-out' : ''}`}
      data-testid="intro-3d-overlay"
    >
      <button
        type="button"
        className="intro-skip-btn"
        data-testid="skip-intro-btn"
        onClick={finishIntro}
      >
        {content.ui.topBar.skipIntro}
      </button>

      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ fov: 38, near: 0.02, far: 12, position: [0.12, 0.6, 0.92] }}
      >
        <color attach="background" args={['#cfc6b8']} />
        <ambientLight intensity={0.92} color="#fff7ec" />
        <directionalLight
          position={[-1.1, 1.5, 0.9]}
          intensity={1.55}
          color="#fff4e2"
          castShadow
        />
        <pointLight position={[-0.48, 0.28, -0.18]} intensity={0.95} color="#ffd89b" />
        <directionalLight position={[0.9, 1.0, 1.2]} intensity={0.7} color="#eef2ff" />

        <RoomAndDeskEnvironment />

        <Suspense fallback={null}>
          <MacBookRig
            canStart={sceneReady}
            onReady={() => setGpuReady(true)}
            onComplete={finishIntro}
            onPhaseChange={() => undefined}
          />
          <ContactShadows
            position={[0, 0.001, 0]}
            opacity={0.42}
            scale={1.5}
            blur={2.2}
            far={0.65}
            frames={1}
            resolution={256}
          />
        </Suspense>
      </Canvas>

      {/* Smooth warm curtain until MacBook glTF + shaders are 100% rendered (no pop-in!) */}
      <div
        className={`intro-loading-curtain ${sceneReady ? 'is-ready' : ''}`}
        aria-hidden={sceneReady}
      >
        <div className="intro-loading-dot" />
        <strong style={{ fontSize: 15, letterSpacing: '-0.01em' }}>
          {content.profile.name}
        </strong>
        <span style={{ fontSize: 12.5, opacity: 0.78 }}>{content.profile.role}</span>
        <span className="intro-loading-label">
          {locale === 'es' ? 'Cargando entorno 3D…' : 'Loading 3D environment…'}
        </span>
      </div>
    </div>
  );
}
