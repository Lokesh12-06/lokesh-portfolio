import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { canUseWebGL, WebGLBoundary } from './WebGLBoundary';

interface WorkstationProps {
  accentColor: string;
  projectLabel: string;
}

function LaptopModel({ accentColor }: { accentColor: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const orbRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.28 - 0.35;
      groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.04 + 0.14;
    }
    if (pulseRef.current) {
      pulseRef.current.rotation.z += dt * 0.85;
      pulseRef.current.rotation.x += dt * 0.45;
    }
    if (orbRef.current) {
      orbRef.current.position.x = Math.cos(t * 1.1) * 1.9;
      orbRef.current.position.z = Math.sin(t * 1.1) * 1.25;
      orbRef.current.position.y = 0.65 + Math.sin(t * 2.1) * 0.18;
    }
  });

  // Procedural code bar layout on screen
  const codeBars = [
    { y: 0.48, w: 0.9, x: -0.45, color: accentColor },
    { y: 0.33, w: 1.35, x: -0.22, color: '#cbd5e1' },
    { y: 0.20, w: 1.1, x: -0.18, color: '#818cf8' },
    { y: 0.07, w: 1.48, x: -0.05, color: '#94a3b8' },
    { y: -0.06, w: 0.78, x: -0.4, color: accentColor },
    { y: -0.19, w: 1.25, x: -0.16, color: '#64748b' },
    { y: -0.32, w: 1.0, x: -0.35, color: '#38bdf8' },
  ];

  return (
    <Float speed={1.5} rotationIntensity={0.14} floatIntensity={0.35}>
      <group ref={groupRef} position={[0, -0.35, 0]}>
        {/* Laptop aluminum base */}
        <RoundedBox args={[2.9, 0.11, 1.95]} radius={0.04} smoothness={4} position={[0, 0, 0.2]}>
          <meshStandardMaterial color="#181b26" metalness={0.88} roughness={0.28} />
        </RoundedBox>

        {/* Keyboard recessed deck */}
        <mesh position={[0, 0.062, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.45, 1.02]} />
          <meshStandardMaterial color="#0b0d14" roughness={0.75} metalness={0.35} />
        </mesh>

        {/* Subtle key rows */}
        {[0, 1, 2, 3].map((row) => (
          <mesh key={row} position={[0, 0.068, -0.22 + row * 0.21]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.22, 0.13]} />
            <meshStandardMaterial
              color="#22273a"
              emissive={accentColor}
              emissiveIntensity={row === 2 ? 0.35 : 0.14}
              roughness={0.5}
              metalness={0.6}
            />
          </mesh>
        ))}

        {/* Trackpad */}
        <mesh position={[0, 0.062, 0.88]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.85, 0.48]} />
          <meshStandardMaterial color="#121520" metalness={0.85} roughness={0.22} />
        </mesh>

        {/* Hinge */}
        <mesh position={[0, 0.06, -0.74]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 2.25, 20]} />
          <meshStandardMaterial color="#2a2f42" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Lid / Display assembly */}
        <group position={[0, 0.06, -0.74]} rotation={[-0.24, 0, 0]}>
          <RoundedBox args={[2.9, 1.82, 0.08]} radius={0.04} smoothness={4} position={[0, 0.92, 0]}>
            <meshStandardMaterial color="#151822" metalness={0.88} roughness={0.26} />
          </RoundedBox>

          {/* Dark glass screen */}
          <mesh position={[0, 0.92, 0.045]}>
            <planeGeometry args={[2.68, 1.6]} />
            <meshStandardMaterial
              color="#070910"
              emissive={accentColor}
              emissiveIntensity={0.09}
              roughness={0.12}
              metalness={0.7}
            />
          </mesh>

          {/* Glowing code UI bars inside screen */}
          <group position={[0, 0.92, 0.055]}>
            {/* Top window dots */}
            {[-1.12, -1.0, -0.88].map((dx, i) => (
              <mesh key={i} position={[dx, 0.68, 0]}>
                <circleGeometry args={[0.032, 12]} />
                <meshBasicMaterial color={i === 0 ? accentColor : i === 1 ? '#f59e0b' : '#34d399'} />
              </mesh>
            ))}
            {codeBars.map((bar, idx) => (
              <mesh key={idx} position={[bar.x, bar.y, 0]}>
                <planeGeometry args={[bar.w, 0.062]} />
                <meshStandardMaterial
                  color={bar.color}
                  emissive={bar.color}
                  emissiveIntensity={idx === 0 || idx === 4 ? 1.5 : 0.7}
                />
              </mesh>
            ))}
            {/* Mini glowing neural node card inside right side of screen */}
            <mesh position={[0.88, 0.06, 0.01]}>
              <octahedronGeometry args={[0.26, 0]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={1.6}
                wireframe
              />
            </mesh>
          </group>
        </group>

        {/* Floating holographic glass badge beside laptop */}
        <mesh ref={pulseRef} position={[1.85, 1.15, -0.25]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={1.9}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {/* Orbiting node */}
        <mesh ref={orbRef}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial
            color="#f8fafc"
            emissive={accentColor}
            emissiveIntensity={2.2}
          />
        </mesh>

        {/* Floating shadow base ring */}
        <mesh position={[0, -0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.95, 2.02, 64]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.32} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}

export function ProjectWorkstation3D({ accentColor, projectLabel }: WorkstationProps) {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(canUseWebGL());
  }, []);

  if (!supported) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-white/[0.03] to-transparent rounded-xl">
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/50">
          {projectLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing" title="Drag to rotate 3D workstation">
      <WebGLBoundary
        fallback={
          <div className="h-full w-full flex items-center justify-center font-mono text-xs text-white/50">
            {projectLabel}
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 1.35, 5.2], fov: 38 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.55} />
          <pointLight position={[4, 4, 4]} intensity={2.2} color={accentColor} />
          <pointLight position={[-4, 2, -2]} intensity={1.3} color="#7c3aed" />
          <directionalLight position={[0, 6, 3]} intensity={1.2} color="#f8fafc" />
          <LaptopModel accentColor={accentColor} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            minPolarAngle={Math.PI / 3.2}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
