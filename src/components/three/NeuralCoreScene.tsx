import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { canUseWebGL, WebGLBoundary } from './WebGLBoundary';

interface NeuralCoreProps {
  accentColor?: string;
  compact?: boolean;
  interactive?: boolean;
  className?: string;
}

function NeuralNetwork({ accentColor = '#e50914', compact = false }: { accentColor: string; compact: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);

  const primary = useMemo(() => new THREE.Color(accentColor), [accentColor]);
  const secondary = useMemo(() => new THREE.Color('#8b5cf6'), []);

  // Deterministic Fibonacci-sphere neural nodes + network edge segments
  const { nodePositions, lineGeometry } = useMemo(() => {
    const count = compact ? 18 : 28;
    const radiusBase = compact ? 1.55 : 2.15;
    const positions: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const jitter = 0.88 + ((i * 37) % 10) * 0.032;
      positions.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radiusBase * jitter,
          y * radiusBase * jitter,
          Math.sin(theta) * r * radiusBase * jitter
        )
      );
    }

    const linePts: number[] = [];
    const threshold = compact ? 1.55 : 2.05;
    for (let i = 0; i < positions.length; i++) {
      // Connect nearby surface nodes
      for (let j = i + 1; j < positions.length; j++) {
        if (positions[i].distanceTo(positions[j]) < threshold) {
          linePts.push(
            positions[i].x, positions[i].y, positions[i].z,
            positions[j].x, positions[j].y, positions[j].z
          );
        }
      }
      // Subtle radial filament toward core for every 3rd node
      if (i % 3 === 0) {
        linePts.push(0, 0, 0, positions[i].x, positions[i].y, positions[i].z);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(linePts, 3));
    return { nodePositions: positions, lineGeometry: geom };
  }, [compact]);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      // Smooth cursor parallax response
      const targetY = state.pointer.x * 0.48 + t * 0.14;
      const targetX = -state.pointer.y * 0.28 + Math.sin(t * 0.35) * 0.08;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, 0.05);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.05);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.55;
      coreRef.current.rotation.z += dt * 0.22;
      const pulse = 1 + Math.sin(t * 2.2) * 0.055;
      coreRef.current.scale.setScalar(pulse);
    }
    if (shellRef.current) {
      shellRef.current.rotation.x -= dt * 0.18;
      shellRef.current.rotation.y += dt * 0.24;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.32;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= dt * 0.26;
      ringBRef.current.rotation.z += dt * 0.12;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y += dt * 0.22;
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y += dt * 0.09;
    }
  });

  const s = compact ? 0.78 : 1;

  return (
    <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.45}>
      <group ref={rootRef} scale={s}>
        {/* Inner glowing energy sphere */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.62, 1]} />
          <meshStandardMaterial
            color={primary}
            emissive={primary}
            emissiveIntensity={2.1}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>

        {/* Outer translucent crystalline shell */}
        <mesh ref={shellRef}>
          <icosahedronGeometry args={[1.08, 0]} />
          <meshPhysicalMaterial
            color="#d8d6f0"
            roughness={0.08}
            metalness={0.12}
            transmission={0.78}
            thickness={0.9}
            ior={1.45}
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Wireframe lattice cage */}
        <mesh rotation={[0.4, 0.2, 0.1]}>
          <icosahedronGeometry args={[1.22, 1]} />
          <meshBasicMaterial color={accentColor} wireframe transparent opacity={0.18} />
        </mesh>

        {/* Precision orbital gyroscope rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.25, 0.2, 0]}>
          <torusGeometry args={[1.82, 0.022, 16, 96]} />
          <meshStandardMaterial
            color="#2a2d3e"
            metalness={0.94}
            roughness={0.22}
            emissive={primary}
            emissiveIntensity={0.55}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[Math.PI / 3.4, -0.65, 0.3]}>
          <torusGeometry args={[2.18, 0.016, 16, 96]} />
          <meshStandardMaterial
            color="#352f4d"
            metalness={0.92}
            roughness={0.26}
            emissive={secondary}
            emissiveIntensity={0.48}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[0.35, 0.5, Math.PI / 2.1]}>
          <torusGeometry args={[2.52, 0.009, 12, 100]} />
          <meshStandardMaterial
            color="#d8d6f0"
            metalness={0.96}
            roughness={0.18}
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Connected neural network graph */}
        <group ref={nodesRef}>
          <lineSegments geometry={lineGeometry}>
            <lineBasicMaterial color={accentColor} transparent opacity={0.28} />
          </lineSegments>

          {nodePositions.map((pos, idx) => {
            const isPrimary = idx % 3 === 0;
            const nodeColor = isPrimary ? accentColor : idx % 2 === 0 ? '#a78bfa' : '#e2e8f0';
            return (
              <mesh key={idx} position={[pos.x, pos.y, pos.z]}>
                <sphereGeometry args={[isPrimary ? 0.068 : 0.042, 14, 14]} />
                <meshStandardMaterial
                  color={nodeColor}
                  emissive={nodeColor}
                  emissiveIntensity={isPrimary ? 2.2 : 1.1}
                  roughness={0.2}
                  metalness={0.6}
                />
              </mesh>
            );
          })}
        </group>
      </group>
    </Float>
  );
}

function NeuralFallback({ accentColor = '#e50914' }: { accentColor?: string }) {
  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <div
        className="w-64 h-64 rounded-full blur-3xl opacity-45"
        style={{ background: `radial-gradient(circle, ${accentColor}, #4f2a88 60%, transparent 75%)` }}
      />
      <div
        className="absolute w-48 h-48 rounded-full border opacity-35"
        style={{ borderColor: accentColor }}
      />
      <div className="absolute w-64 h-64 rounded-full border border-violet-400/20" />
    </div>
  );
}

export function NeuralCoreScene({
  accentColor = '#e50914',
  compact = false,
  className = '',
}: NeuralCoreProps) {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(canUseWebGL());
  }, []);

  if (!supported) {
    return (
      <div className={`relative ${className}`}>
        <NeuralFallback accentColor={accentColor} />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <WebGLBoundary fallback={<NeuralFallback accentColor={accentColor} />}>
        <Canvas
          camera={{ position: [0, 0, compact ? 5.9 : 6.4], fov: 44 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 4, 5]} intensity={1.9} color={accentColor} />
          <pointLight position={[-5, -3, 3]} intensity={1.35} color="#7c3aed" />
          <directionalLight position={[0, 6, 4]} intensity={1.1} color="#f5f3ff" />
          <NeuralNetwork accentColor={accentColor} compact={compact} />
          <Sparkles
            count={compact ? 40 : 75}
            scale={compact ? 6 : 8}
            size={1.6}
            speed={0.28}
            opacity={0.48}
            color="#ffccd0"
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
