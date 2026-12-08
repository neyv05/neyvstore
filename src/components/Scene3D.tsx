import React, { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

type PointerPosition = {
  x: number;
  y: number;
};

type Scene3DProps = {
  pointerRef: React.RefObject<PointerPosition>;
  scrollProgressRef: React.RefObject<number>;
};

const CORE_COLOR_START = new THREE.Color('#0a4054');
const CORE_COLOR_END = new THREE.Color('#a64c1d');

const NETWORK_POINTS = Array.from({ length: 28 }, (_, index) => {
  const y = 1 - (index / 27) * 2;
  const radius = Math.sqrt(1 - y * y);
  const angle = Math.PI * (3 - Math.sqrt(5)) * index;

  return new THREE.Vector3(
    Math.cos(angle) * radius * 1.2,
    y * 1.2,
    Math.sin(angle) * radius * 1.2,
  );
});

const NETWORK_LINKS = new Float32Array(
  NETWORK_POINTS.flatMap((point, index) =>
    NETWORK_POINTS.slice(index + 1)
      .filter((nextPoint) => point.distanceTo(nextPoint) < 0.78)
      .flatMap((nextPoint) => [
        point.x,
        point.y,
        point.z,
        nextPoint.x,
        nextPoint.y,
        nextPoint.z,
      ]),
  ),
);

function NetworkNodes() {
  const nodesRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const nodes = nodesRef.current;
    if (!nodes) return;

    const matrix = new THREE.Matrix4();
    const scale = new THREE.Vector3();
    const color = new THREE.Color();

    NETWORK_POINTS.forEach((point, index) => {
      const accent = index % 7 === 0;
      const radius = accent ? 0.075 : 0.045;
      scale.setScalar(radius / 0.045);
      matrix.compose(point, new THREE.Quaternion(), scale);
      nodes.setMatrixAt(index, matrix);
      color.set(accent ? '#f28a48' : '#80dce8');
      nodes.setColorAt(index, color);
    });

    nodes.instanceMatrix.needsUpdate = true;
    if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={nodesRef} args={[undefined, undefined, NETWORK_POINTS.length]}>
      <sphereGeometry args={[0.045, 12, 10]} />
      <meshStandardMaterial
        color="white"
        vertexColors
        emissive="#176577"
        emissiveIntensity={0.8}
        metalness={0.25}
        roughness={0.25}
      />
    </instancedMesh>
  );
}

function NetworkCore({ pointerRef, scrollProgressRef }: Scene3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const coreMaterialRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const viewportWidth = useThree((state) => state.size.width);

  useFrame(({ clock }, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const scrollProgress = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const easing = Math.min(1, delta * 4);
    if (coreRef.current) coreRef.current.rotation.y += delta * 0.18;
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      pointerRef.current.y * 0.2 + (scrollProgress - 0.5) * 0.1,
      easing,
    );
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      clock.elapsedTime * 0.12 + pointerRef.current.x * 0.24 + scrollProgress * Math.PI * 1.25,
      easing,
    );
    const scrollTravel = viewportWidth < 640 ? 0.16 : 0.36;
    const targetY = Math.sin(clock.elapsedTime * 0.65) * 0.045 +
      (scrollProgress - 0.5) * scrollTravel;
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, easing);

    const baseScale = viewportWidth < 640 ? 0.76 : 1;
    const targetScale = baseScale * (1 - scrollProgress * 0.07);
    const scale = THREE.MathUtils.lerp(group.scale.x, targetScale, easing);
    group.scale.setScalar(scale);

    if (coreMaterialRef.current) {
      coreMaterialRef.current.emissiveIntensity = 0.35 + Math.sin(clock.elapsedTime * 1.4) * 0.12;
      coreMaterialRef.current.emissive.lerpColors(
        CORE_COLOR_START,
        CORE_COLOR_END,
        scrollProgress,
      );
    }
  });

  return (
    <Float speed={0.45} rotationIntensity={0.05} floatIntensity={0.08}>
      <group ref={groupRef}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.55, 2]} />
          <meshPhysicalMaterial
            ref={coreMaterialRef}
            color="#0e3c55"
            emissive="#0a4054"
            metalness={0.32}
            roughness={0.16}
            transmission={0.58}
            thickness={0.8}
            clearcoat={1}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.76, 1]} />
          <meshBasicMaterial
            color="#65d4e5"
            wireframe
            transparent
            opacity={0.38}
            toneMapped={false}
          />
        </mesh>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[NETWORK_LINKS, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#79d6e5" transparent opacity={0.32} />
        </lineSegments>

        <mesh rotation={[0.95, 0.2, 0.1]}>
          <torusGeometry args={[1.02, 0.012, 8, 112]} />
          <meshStandardMaterial
            color="#e8722a"
            emissive="#e8722a"
            emissiveIntensity={0.65}
            metalness={0.55}
            roughness={0.28}
            transparent
            opacity={0.8}
          />
        </mesh>
        <mesh rotation={[1.35, 0.8, 0.6]}>
          <torusGeometry args={[1.08, 0.009, 8, 112]} />
          <meshStandardMaterial
            color="#55c9de"
            emissive="#26778b"
            emissiveIntensity={0.55}
            metalness={0.5}
            roughness={0.3}
            transparent
            opacity={0.55}
          />
        </mesh>
        <mesh rotation={[0.35, 1.15, 0.9]}>
          <torusGeometry args={[1.14, 0.007, 8, 112]} />
          <meshBasicMaterial color="white" transparent opacity={0.24} />
        </mesh>

        <NetworkNodes />
      </group>
    </Float>
  );
}

function StudioScene({ pointerRef, scrollProgressRef }: Scene3DProps) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[-3, 4, 5]} intensity={2.2} color="#fff0df" />
      <pointLight position={[2.5, 1.5, 2]} intensity={3.5} color="#42c8e8" />
      <pointLight position={[-2, -1.5, 2]} intensity={2.5} color="#e8722a" />

      <Suspense fallback={null}>
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={3}
            color="#fff2df"
            position={[-2, 2, 3]}
            scale={[4, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.5}
            color="#58d2e8"
            position={[3, 0, 1]}
            scale={[2, 4, 1]}
          />
          <Lightformer
            form="ring"
            intensity={2}
            color="#e8722a"
            position={[0, -3, 2]}
            scale={2}
          />
        </Environment>
      </Suspense>

      <NetworkCore pointerRef={pointerRef} scrollProgressRef={scrollProgressRef} />
    </>
  );
}

export const Scene3D: React.FC<Scene3DProps> = ({ pointerRef, scrollProgressRef }) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setReducedMotion(motionPreference.matches);
    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);

    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sceneRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
      <Canvas
        className="h-full w-full"
        camera={{ position: [0, 0, 4.8], fov: 38 }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion || !isVisible ? 'demand' : 'always'}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={
          <div className="absolute inset-0 grid place-items-center bg-ink/50">
            <span className="h-10 w-10 animate-pulse rounded-full border border-brand/50 bg-brand/10" />
          </div>
        }
      >
        <StudioScene
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  );
};
