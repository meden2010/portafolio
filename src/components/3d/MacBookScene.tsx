import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { usePreferences } from '../../state/PreferencesContext';

interface MacBookSceneProps {
  onComplete: () => void;
}

type IntroPhase = 'sitting' | 'opening' | 'login' | 'zooming';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function DeskEnvironment() {
  return (
    <group>
      {/* Matte architectural desk surface */}
      <mesh position={[0, -0.012, -0.02]} receiveShadow>
        <boxGeometry args={[1.5, 0.024, 0.86]} />
        <meshStandardMaterial color="#15131c" roughness={0.72} metalness={0.12} />
      </mesh>

      {/* Subtle desk mat under the MacBook */}
      <mesh position={[0, 0.0005, -0.01]} receiveShadow>
        <boxGeometry args={[0.68, 0.0015, 0.38]} />
        <meshStandardMaterial color="#0d0b12" roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Subtle chair edge / armrest silhouettes visible only while sitting down */}
      <mesh position={[-0.29, -0.08, 0.44]}>
        <boxGeometry args={[0.045, 0.03, 0.28]} />
        <meshStandardMaterial color="#191622" roughness={0.6} />
      </mesh>
      <mesh position={[0.29, -0.08, 0.44]}>
        <boxGeometry args={[0.045, 0.03, 0.28]} />
        <meshStandardMaterial color="#191622" roughness={0.6} />
      </mesh>
    </group>
  );
}

interface RigProps {
  onComplete: () => void;
  onPhaseChange: (phase: IntroPhase) => void;
}

function MacBookRig({ onComplete, onPhaseChange }: RigProps) {
  const gltf = useGLTF('/models/macbook/scene.gltf');
  const { camera } = useThree();
  const { content, theme } = usePreferences();

  const mixer = useMemo(() => new THREE.AnimationMixer(gltf.scene), [gltf.scene]);
  const clip = gltf.animations[0];

  const elapsedRef = useRef(0);
  const completedRef = useRef(false);
  const lastPhaseRef = useRef<IntroPhase>('sitting');
  const [passwordCount, setPasswordCount] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [screenVisible, setScreenVisible] = useState(false);

  // Start lid at t = 4.0s (verified 100% closed state in Close_Open)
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
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    // Phase tracking
    let nextPhase: IntroPhase = 'sitting';
    if (t >= 5.1) nextPhase = 'zooming';
    else if (t >= 3.2) nextPhase = 'login';
    else if (t >= 1.5) nextPhase = 'opening';

    if (nextPhase !== lastPhaseRef.current) {
      lastPhaseRef.current = nextPhase;
      onPhaseChange(nextPhase);
    }

    // 1. POV Walk & Sit in chair (0.0s -> 1.5s)
    if (t < 1.5) {
      const p = easeInOutCubic(clamp01(t / 1.5));
      const stepBob = Math.sin(t * 7.5) * 0.012 * (1 - p);
      camera.position.set(
        THREE.MathUtils.lerp(0.14, 0, p),
        THREE.MathUtils.lerp(0.62, 0.29, p) + stepBob,
        THREE.MathUtils.lerp(0.92, 0.44, p)
      );
      lookTarget.set(0, THREE.MathUtils.lerp(0.03, 0.07, p), -0.05);
      camera.lookAt(lookTarget);
    }

    // 2. Open MacBook Pro lid via Close_Open clip (1.5s -> 3.2s => clip 4.55s -> 7.0s)
    if (clip) {
      const action = mixer.clipAction(clip);
      if (t < 1.5) {
        action.time = 4.0;
      } else if (t <= 3.2) {
        const openP = easeInOutCubic(clamp01((t - 1.5) / 1.7));
        action.time = THREE.MathUtils.lerp(4.55, 7.0, openP);
      } else {
        action.time = 7.0;
      }
      mixer.update(0);
    }

    if (t >= 1.5 && t < 5.1) {
      const settleP = easeInOutCubic(clamp01((t - 1.5) / 1.7));
      camera.position.set(
        0,
        THREE.MathUtils.lerp(0.29, 0.245, settleP),
        THREE.MathUtils.lerp(0.44, 0.34, settleP)
      );
      lookTarget.set(
        0,
        THREE.MathUtils.lerp(0.07, 0.129, settleP),
        THREE.MathUtils.lerp(-0.05, -0.163, settleP)
      );
      camera.lookAt(lookTarget);
    }

    // Turn on XDR Lock Screen overlay as lid opens past halfway
    if (t >= 2.35 && !screenVisible) {
      setScreenVisible(true);
    }

    // 3. Password typing (3.35s -> 4.65s: 10 dots) + Enter unlock (4.75s)
    if (t >= 3.35 && t < 4.75) {
      const dots = Math.min(10, Math.floor(((t - 3.35) / 1.25) * 10) + 1);
      if (dots !== passwordCount) {
        setPasswordCount(dots);
      }
    } else if (t >= 4.75 && !unlocked) {
      setPasswordCount(10);
      setUnlocked(true);
    }

    // 4. Seamless zoom straight into the XDR display (5.1s -> 6.35s)
    if (t >= 5.1) {
      const zoomP = easeInOutCubic(clamp01((t - 5.1) / 1.25));
      // Display center is [0, 0.1287, -0.1631], normal tilted 20deg upward [0, 0.342, 0.940]
      camera.position.set(
        0,
        THREE.MathUtils.lerp(0.245, 0.146, zoomP),
        THREE.MathUtils.lerp(0.34, -0.112, zoomP)
      );
      lookTarget.set(0, 0.1287, -0.1631);
      camera.lookAt(lookTarget);
    }

    if (t >= 6.35 && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  });

  const wallpaperUrl = theme === 'dark' ? '/wallpapers/dark.jpg' : '/wallpapers/light.jpg';

  return (
    <group>
      <primitive object={gltf.scene} />

      {/* Crisp macOS Lock Screen projected directly onto the open 16" XDR Display */}
      {screenVisible && (
        <Html
          transform
          position={[0, 0.129, -0.1605]}
          rotation={[-0.349, 0, 0]}
          scale={0.0222}
          style={{
            width: '636px',
            height: '412px',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '636px',
              height: '412px',
              borderRadius: '10px',
              overflow: 'hidden',
              backgroundImage: `url(${wallpaperUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '34px 24px 36px',
              color: '#ffffff',
              fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              boxShadow: '0 0 30px rgba(185, 124, 255, 0.22)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: unlocked ? 'rgba(0,0,0,0.08)' : 'rgba(8, 7, 14, 0.34)',
                transition: 'background 0.45s ease',
              }}
            />

            <div style={{ position: 'relative', textAlign: 'center', marginTop: 8 }}>
              <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>
                09:41
              </div>
              <div style={{ fontSize: 13, opacity: 0.86, marginTop: 4 }}>
                {content.profile.role}
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                opacity: unlocked ? 0 : 1,
                transform: unlocked ? 'scale(0.95)' : 'scale(1)',
                transition: 'opacity 0.38s ease, transform 0.38s ease',
              }}
            >
              <img
                src={content.profile.avatar}
                alt={content.profile.shortName}
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid rgba(255,255,255,0.7)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
                }}
              />
              <div style={{ fontSize: 15, fontWeight: 600, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                {content.profile.shortName}
              </div>

              <div
                style={{
                  width: 176,
                  height: 28,
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.22)',
                  backdropFilter: 'blur(14px)',
                  border: '1px solid rgba(255,255,255,0.38)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 12px',
                  fontSize: 15,
                  letterSpacing: '3px',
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
  const [fadingOut, setFadingOut] = useState(false);
  const [phase, setPhase] = useState<IntroPhase>('sitting');

  const finishIntro = () => {
    if (fadingOut) return;
    setFadingOut(true);
    window.setTimeout(() => {
      onComplete();
    }, 420);
  };

  // Fallback timer in case WebGL context is throttled or headless
  useEffect(() => {
    const safety = window.setTimeout(() => {
      finishIntro();
    }, 8500);
    return () => window.clearTimeout(safety);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const captionByPhase: Record<IntroPhase, string> =
    locale === 'es'
      ? {
          sitting: 'Tomando asiento en el escritorio…',
          opening: 'Abriendo MacBook Pro…',
          login: content.lockScreenHint,
          zooming: 'Entrando al portafolio…',
        }
      : {
          sitting: 'Taking a seat at the desk…',
          opening: 'Opening MacBook Pro…',
          login: content.lockScreenHint,
          zooming: 'Entering portfolio…',
        };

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
        dpr={[1, 2]}
        camera={{ fov: 38, near: 0.02, far: 12, position: [0.14, 0.62, 0.92] }}
      >
        <color attach="background" args={['#09070f']} />
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[0.8, 1.4, 1.1]}
          intensity={1.65}
          color="#f8f5ff"
          castShadow
        />
        <pointLight position={[-0.6, 0.55, -0.4]} intensity={1.4} color="#a855f7" />
        <pointLight position={[0.55, 0.4, 0.5]} intensity={0.85} color="#fde68a" />

        <DeskEnvironment />

        <Suspense fallback={null}>
          <MacBookRig onComplete={finishIntro} onPhaseChange={setPhase} />
          <ContactShadows
            position={[0, 0.001, 0]}
            opacity={0.55}
            scale={1.4}
            blur={2.2}
            far={0.6}
          />
        </Suspense>
      </Canvas>

      <div className="intro-caption">{captionByPhase[phase]}</div>
    </div>
  );
}

useGLTF.preload('/models/macbook/scene.gltf');
