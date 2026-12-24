import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useWebGLSupport, isLowPowerDevice } from '@/hooks/useWebGLSupport';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function Nodes({ count = 35 }) {
  const points = useMemo(() => {
    const p = [];
    for (let i = 0; i < count; i++) {
      p.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 6,
        ),
      );
    }
    return p;
  }, [count]);

  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x += delta * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {points.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#4F46E5' : i % 2 === 0 ? '#0284C7' : '#141312'} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingWireframeCube() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1}>
      <mesh ref={meshRef}>
        <boxGeometry args={[2.4, 2.4, 2.4]} />
        <meshBasicMaterial color="#4F46E5" wireframe transparent opacity={0.4} />
      </mesh>
    </Float>
  );
}

export function HeroScene({ className }) {
  const hasWebGL = useWebGLSupport();
  const lowPower = isLowPowerDevice();
  const reducedMotion = useReducedMotion();

  if (!hasWebGL || lowPower || reducedMotion) {
    return (
      <div className={className}>
        <div className="w-full h-full grid-pattern opacity-60 rounded-2xl border border-line bg-surface-1" />
      </div>
    );
  }

  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.8} />
        <FloatingWireframeCube />
        <Nodes count={32} />
      </Canvas>
    </div>
  );
}
