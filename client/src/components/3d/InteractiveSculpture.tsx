import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface InteractiveSculptureProps {
  reducedMotion?: boolean;
}

const ORBITAL_NODES: Array<[number, number, number]> = [
  [1.75, 0.35, 0.2],
  [-1.65, -0.45, 0.4],
  [0.5, 1.7, -0.35],
  [-0.6, -1.65, -0.4],
  [1.2, -1.1, 0.8],
  [-1.15, 1.15, -0.75],
];

export function InteractiveSculpture({ reducedMotion = false }: InteractiveSculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const ringThreeRef = useRef<THREE.Mesh>(null);
  const [activePulse, setActivePulse] = useState(false);
  const scrollProgressRef = useRef(0);
  const { pointer } = useThree();

  useEffect(() => {
    const onScroll = () => {
      scrollProgressRef.current = Math.min(window.scrollY / 600, 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const scrollShift = scrollProgressRef.current;
    const targetX = pointer.x * 0.35 + scrollShift * 0.6;
    const targetY = pointer.y * 0.25 + scrollShift * 0.25;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetX + state.clock.elapsedTime * 0.12,
      delta * 2.5
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -targetY,
      delta * 2.5
    );

    const targetScale = (activePulse ? 1.08 : 1) - scrollShift * 0.08;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 6
    );

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.x += delta * 0.14;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.22;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x -= delta * 0.26;
    }
    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={() => setActivePulse((prev) => !prev)}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Inner glowing iridescent geometric core */}
        <mesh ref={coreRef} castShadow>
          <icosahedronGeometry args={[0.88, 1]} />
          <meshPhysicalMaterial
            color="#2563EB"
            emissive="#1D4ED8"
            emissiveIntensity={0.22}
            roughness={0.14}
            metalness={0.35}
            clearcoat={1}
            clearcoatRoughness={0.1}
            iridescence={0.9}
            iridescenceIOR={1.35}
          />
        </mesh>

        {/* Precision wireframe cage around core */}
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#4F46E5"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Thin precision orbital ring 1 (Electric Blue) */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.55, 0.028, 24, 120]} />
          <meshStandardMaterial
            color="#2563EB"
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>

        {/* Thin precision orbital ring 2 (Indigo) */}
        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.2, -0.4, 0.3]}>
          <torusGeometry args={[1.82, 0.022, 24, 120]} />
          <meshStandardMaterial
            color="#4F46E5"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Thin precision orbital ring 3 (Cyan accent) */}
        <mesh ref={ringThreeRef} rotation={[0.45, Math.PI / 2.4, -0.2]}>
          <torusGeometry args={[2.08, 0.018, 24, 120]} />
          <meshStandardMaterial
            color="#06B6D4"
            metalness={0.7}
            roughness={0.22}
          />
        </mesh>

        {/* Subtle floating data node points */}
        {ORBITAL_NODES.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#2563EB' : '#06B6D4'}
              emissive={idx % 2 === 0 ? '#2563EB' : '#06B6D4'}
              emissiveIntensity={0.6}
              roughness={0.2}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}
