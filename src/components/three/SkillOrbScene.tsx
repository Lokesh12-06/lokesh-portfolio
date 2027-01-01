import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { canUseWebGL, WebGLBoundary } from './WebGLBoundary';

function SkillArtifact({ color }: { color: string }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.55;
      outerRef.current.rotation.x += dt * 0.25;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.9;
      innerRef.current.rotation.z += dt * 0.4;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.5;
    }
  });

  return (
    <Float speed={2.1} rotationIntensity={0.35} floatIntensity={0.45}>
      <group>
        <mesh ref={outerRef}>
          <dodecahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial color={color} wireframe transparent opacity={0.62} />
        </mesh>
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.56, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.65}
            metalness={0.8}
            roughness={0.18}
          />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[1.42, 0.025, 12, 64]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive={color}
            emissiveIntensity={0.65}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function SkillOrbScene({ color }: { color: string }) {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(canUseWebGL());
  }, []);

  if (!supported) {
    return (
      <div
        className="w-20 h-20 rounded-full blur-xl opacity-50"
        style={{ background: color }}
      />
    );
  }

  return (
    <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0" aria-hidden="true">
      <WebGLBoundary fallback={<div className="w-full h-full rounded-full opacity-30" style={{ background: color }} />}>
        <Canvas
          camera={{ position: [0, 0, 3.8], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[3, 3, 3]} intensity={2} color={color} />
          <pointLight position={[-3, -2, 2]} intensity={1.1} color="#ffffff" />
          <SkillArtifact color={color} />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
