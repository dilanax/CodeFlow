import { Component, Suspense, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Sparkles } from '@react-three/drei';
import { InteractiveSculpture } from './InteractiveSculpture';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticFallback() {
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#1A2FFB] via-[#1425CC] to-[#101014] opacity-90 shadow-2xl flex items-center justify-center">
        <div className="w-36 h-36 rounded-full border-[14px] border-white/90" />
      </div>
    </div>
  );
}

export function HeroScene() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <StaticFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticFallback />}>
      <div className="w-full h-full" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.5], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[5, 6, 5]} intensity={1.4} castShadow />
          <pointLight position={[-5, -3, 3]} intensity={0.8} color="#1A2FFB" />

          <Suspense fallback={null}>
            <InteractiveSculpture reducedMotion={reducedMotion} />
            <Sparkles count={28} scale={6} size={1.8} speed={0.3} color="#1A2FFB" opacity={0.35} />
            <ContactShadows
              position={[0, -2.1, 0]}
              opacity={0.28}
              scale={8}
              blur={2.4}
              far={4}
            />
            <Environment preset="studio" />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
