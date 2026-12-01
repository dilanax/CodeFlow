import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type MiniShape =
  | 'torus'
  | 'cube'
  | 'octahedron'
  | 'capsule'
  | 'icosahedron'
  | 'knot'
  | 'sphere'
  | 'torusKnot'
  | 'dodecahedron';

interface MiniMeshProps {
  shape: MiniShape;
  color: string;
  hovered?: boolean;
}

function MiniMesh({ shape, color, hovered = false }: MiniMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const speed = hovered ? 1.4 : 0.45;
    meshRef.current.rotation.y += delta * speed;
    meshRef.current.rotation.x += delta * (speed * 0.5);
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        {shape === 'torus' && <torusGeometry args={[0.9, 0.32, 24, 48]} />}
        {shape === 'cube' && <boxGeometry args={[1.3, 1.3, 1.3]} />}
        {shape === 'octahedron' && <octahedronGeometry args={[1.05, 0]} />}
        {shape === 'capsule' && <capsuleGeometry args={[0.55, 0.9, 12, 24]} />}
        {shape === 'icosahedron' && <icosahedronGeometry args={[1.05, 0]} />}
        {shape === 'knot' && <torusKnotGeometry args={[0.68, 0.22, 64, 16]} />}
        {shape === 'sphere' && <sphereGeometry args={[0.95, 32, 32]} />}
        {shape === 'torusKnot' && <torusKnotGeometry args={[0.68, 0.22, 64, 16]} />}
        {shape === 'dodecahedron' && <dodecahedronGeometry args={[1.0, 0]} />}
        <meshPhysicalMaterial
          color={color}
          roughness={0.18}
          metalness={0.35}
          clearcoat={0.9}
        />
      </mesh>
    </Float>
  );
}

interface Mini3DObjectProps {
  shape: MiniShape;
  color?: string;
  hovered?: boolean;
  className?: string;
}

export function Mini3DObject({
  shape,
  color = '#1A2FFB',
  hovered = false,
  className = 'w-20 h-20',
}: Mini3DObjectProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        className={`${className} rounded-2xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center`}
        aria-hidden="true"
      >
        <span className="w-6 h-6 rounded-full" style={{ backgroundColor: color }} />
      </div>
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.4], fov: 42 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 4]} intensity={1.3} />
        <MiniMesh shape={shape} color={color} hovered={hovered} />
      </Canvas>
    </div>
  );
}
