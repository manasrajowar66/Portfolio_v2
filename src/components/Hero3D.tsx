import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  Sparkles,
  Stars,
  useAnimations,
  useGLTF,
} from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";

const MODEL_URL = "/models/RobotExpressive.glb";

type MouseRef = React.MutableRefObject<{ x: number; y: number }>;

function ParallaxRig({
  mouse,
  children,
}: {
  mouse: MouseRef;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const damp = 1 - Math.pow(0.001, delta);
    ref.current.rotation.y = THREE.MathUtils.lerp(
      ref.current.rotation.y,
      mouse.current.x * 0.12,
      damp
    );
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      -mouse.current.y * 0.08,
      damp
    );
  });
  return <group ref={ref}>{children}</group>;
}

/**
 * Rigged character (CC0, from the three.js examples) that idles and
 * periodically waves at the visitor.
 */
function Actor({
  position,
  rotation,
  scale,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
}) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(MODEL_URL);
  const { actions, mixer } = useAnimations(animations, group);

  useEffect(() => {
    const idle = actions["Idle"];
    const wave = actions["Wave"];
    idle?.reset().fadeIn(0.4).play();
    if (!idle || !wave) return;

    wave.clampWhenFinished = true;
    wave.setLoop(THREE.LoopOnce, 1);

    const waveNow = () => wave.reset().crossFadeFrom(idle, 0.35, false).play();
    const first = setTimeout(waveNow, 2500);
    const interval = setInterval(waveNow, 11000);

    const onFinished = (e: { action: THREE.AnimationAction }) => {
      if (e.action === wave) {
        idle.reset().crossFadeFrom(wave, 0.35, false).play();
      }
    };
    mixer.addEventListener("finished", onFinished);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
      mixer.removeEventListener("finished", onFinished);
    };
  }, [actions, mixer]);

  return (
    <group ref={group} position={position} rotation={rotation} scale={scale}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);

/**
 * Places the actor responsively: beside the text on wide screens,
 * small at the bottom of the frame on portrait/mobile screens where
 * x=3.1 would be outside the visible area.
 */
function ActorScene() {
  const viewport = useThree((s) => s.viewport);
  const narrow = viewport.aspect < 0.9;
  const x = narrow ? Math.max(viewport.width / 2 - 0.95, 0.3) : 3.1;
  const y = narrow ? -3.35 : -2.35;
  const scale = narrow ? 0.42 : 0.78;

  return (
    <>
      <Actor position={[x, y, 0.4]} rotation={[0, -0.55, 0]} scale={scale} />
      <ContactShadows
        position={[x, y - 0.05, 0.4]}
        opacity={0.55}
        scale={narrow ? 6 : 9}
        blur={2.6}
        far={3.2}
        color="#000000"
      />
    </>
  );
}

function FilmProps() {
  const knot = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!knot.current) return;
    knot.current.rotation.x += delta * 0.15;
    knot.current.rotation.y += delta * 0.2;
  });
  return (
    <>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={1}>
        <mesh ref={knot} position={[-3.6, 1.4, -2.5]}>
          <torusKnotGeometry args={[0.65, 0.2, 140, 24]} />
          <meshStandardMaterial
            color="#e8a33d"
            emissive="#92600f"
            emissiveIntensity={0.5}
            wireframe
          />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={1.3} floatIntensity={1.5}>
        <mesh position={[-2.4, -1.6, -2]}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#b45309"
            emissiveIntensity={0.4}
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>
      </Float>
    </>
  );
}

export default function Hero3D() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Cinematic teal-and-orange grade: warm key light, cool rim. */}
          <ambientLight intensity={0.3} />
          <spotLight
            position={[-5, 7, 5]}
            angle={0.5}
            penumbra={1}
            intensity={260}
            color="#ffb457"
          />
          <pointLight position={[6, 2, -3]} intensity={55} color="#2dd4bf" />
          <pointLight position={[2, -2, 5]} intensity={25} color="#f59e0b" />

          <ParallaxRig mouse={mouse}>
            <Stars
              radius={80}
              depth={45}
              count={2600}
              factor={3.5}
              saturation={0}
              fade
              speed={0.5}
            />
            <Sparkles
              count={110}
              scale={[16, 8, 8]}
              size={2.6}
              speed={0.35}
              color="#f5c66d"
              opacity={0.55}
            />
            <FilmProps />
          </ParallaxRig>

          <ActorScene />
        </Suspense>
      </Canvas>
    </div>
  );
}
