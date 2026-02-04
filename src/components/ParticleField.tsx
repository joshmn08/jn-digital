'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Particles({ count = 80 }) {
  const ref = useRef<THREE.Points>(null);

  // Generate random particle positions
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;      // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;  // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;   // z
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();

    // Gentle rotation
    ref.current.rotation.y = time * 0.015;
    ref.current.rotation.x = Math.sin(time * 0.01) * 0.05;

    // Float up and down
    ref.current.position.y = Math.sin(time * 0.08) * 0.2;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.015}
        sizeAttenuation
        depthWrite={false}
        opacity={0.3}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function FloatingOrbs() {
  const group = useRef<THREE.Group>(null);

  const orbs = useMemo(() => {
    return Array.from({ length: 4 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 3 - 2,
      ] as [number, number, number],
      scale: Math.random() * 0.4 + 0.3,
      speed: Math.random() * 0.3 + 0.2,
      offset: Math.random() * Math.PI * 2,
    }));
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.getElapsedTime();

    group.current.children.forEach((child, i) => {
      const orb = orbs[i];
      if (orb) {
        child.position.y = orb.position[1] + Math.sin(time * orb.speed + orb.offset) * 0.4;
        child.position.x = orb.position[0] + Math.cos(time * orb.speed * 0.5 + orb.offset) * 0.2;
      }
    });
  });

  return (
    <group ref={group}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#ffaaaa' : '#aaaaff'}
            transparent
            opacity={0.008}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function ParticleField() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <Particles count={60} />
        <FloatingOrbs />
      </Canvas>
    </div>
  );
}
