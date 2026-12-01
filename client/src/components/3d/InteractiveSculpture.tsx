import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface InteractiveSculptureProps {
  reducedMotion?: boolean;
}

export function InteractiveSculpture({ reducedMotion = false }: InteractiveSculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const silverRingRef = useRef<THREE.Mesh>(null);
  const [activePulse, setActivePulse] = useState(false);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const targetX = pointer.x * 0.35;
    const targetY = pointer.y * 0.25;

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

    const targetScale = activePulse ? 1.08 : 1;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 6
    );

    if (torusRef.current) {
      torusRef.current.rotation.z += delta * 0.25;
    }
    if (silverRingRef.current) {
      silverRingRef.current.rotation.x -= delta * 0.3;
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
      {/* Electric-blue primary interlocking torus */}
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={torusRef} castShadow receiveShadow position={[0, 0.1, 0]}>
          <torusGeometry args={[1.35, 0.36, 48, 96]} />
          <meshPhysicalMaterial
            color="#1A2FFB"
            roughness={0.14}
            metalness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </Float>

      {/* Metallic silver interlocking ring */}
      <Float speed={reducedMotion ? 0 : 2.1} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh
          ref={silverRingRef}
          castShadow
          receiveShadow
          position={[0.25, -0.1, 0.25]}
          rotation={[Math.PI / 3, Math.PI / 6, 0]}
        >
          <torusGeometry args={[1.05, 0.18, 36, 80]} />
          <meshStandardMaterial color="#E4E6EF" metalness={0.92} roughness={0.12} />
        </mesh>
      </Float>

      {/* Glossy ceramic white rounded cube */}
      <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={0.6} floatIntensity={0.7}>
        <RoundedBox
          args={[0.72, 0.72, 0.72]}
          radius={0.16}
          smoothness={4}
          position={[-1.45, 0.85, 0.45]}
          castShadow
        >
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.08}
            metalness={0.05}
            clearcoat={1}
          />
        </RoundedBox>
      </Float>

      {/* Matte obsidian black sphere */}
      <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[1.45, -0.85, 0.35]} castShadow>
          <sphereGeometry args={[0.42, 48, 48]} />
          <meshStandardMaterial color="#101014" roughness={0.22} metalness={0.4} />
        </mesh>
      </Float>

      {/* Subtle lime-accented micro orb */}
      <Float speed={reducedMotion ? 0 : 2.4} floatIntensity={0.9}>
        <mesh position={[1.3, 1.05, -0.4]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial
            color="#C1FF00"
            emissive="#C1FF00"
            emissiveIntensity={0.35}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </group>
  );
}
