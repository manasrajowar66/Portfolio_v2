import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";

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
      mouse.current.x * 0.22,
      damp
    );
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      -mouse.current.y * 0.16,
      damp
    );
  });
  return <group ref={ref}>{children}</group>;
}

function MorphingBlob() {
  return (
    <Float speed={1.6} rotationIntensity={0.5} floatIntensity={1.1}>
      <mesh position={[3, 0.5, -1.5]} scale={1.55}>
        <icosahedronGeometry args={[1, 32]} />
        <MeshDistortMaterial
          color="#4f46e5"
          emissive="#312e81"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.7}
          distort={0.45}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function SpinningKnot() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.18;
    ref.current.rotation.y += delta * 0.24;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={1}>
      <mesh ref={ref} position={[-3.4, -0.9, -2]}>
        <torusKnotGeometry args={[0.75, 0.22, 140, 24]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#155e75"
          emissiveIntensity={0.6}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function AccentShapes() {
  return (
    <>
      <Float speed={2} rotationIntensity={1.4} floatIntensity={1.6}>
        <mesh position={[-2.3, 1.7, -3]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#5b21b6"
            emissiveIntensity={0.5}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>
      <Float speed={1.7} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh position={[2.5, -1.8, -2.6]}>
          <dodecahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#38bdf8" wireframe />
        </mesh>
      </Float>
      <Float speed={2.4} rotationIntensity={1.6} floatIntensity={1.8}>
        <mesh position={[0.4, 2.2, -4]}>
          <tetrahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial
            color="#f0abfc"
            emissive="#86198f"
            emissiveIntensity={0.4}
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
          <ambientLight intensity={0.5} />
          <pointLight position={[6, 6, 6]} intensity={60} color="#60a5fa" />
          <pointLight position={[-6, -4, 4]} intensity={40} color="#a78bfa" />
          <ParallaxRig mouse={mouse}>
            <Stars
              radius={80}
              depth={45}
              count={3200}
              factor={4}
              saturation={0}
              fade
              speed={0.6}
            />
            <MorphingBlob />
            <SpinningKnot />
            <AccentShapes />
          </ParallaxRig>
        </Suspense>
      </Canvas>
    </div>
  );
}
