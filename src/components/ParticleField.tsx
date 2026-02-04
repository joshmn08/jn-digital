'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Interactive geometric box that disperses on mouse hover
function GeometricBox() {
  const pointsRef = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const { pointer } = useThree();

  // Store original and velocity data
  const data = useMemo(() => {
    // Create a box wireframe made of points
    const size = 1.8;
    const segments = 12;
    const points: number[] = [];

    const addEdge = (start: THREE.Vector3, end: THREE.Vector3) => {
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        points.push(
          start.x + (end.x - start.x) * t,
          start.y + (end.y - start.y) * t,
          start.z + (end.z - start.z) * t
        );
      }
    };

    const h = size / 2;
    const vertices = [
      new THREE.Vector3(-h, -h, -h),
      new THREE.Vector3(h, -h, -h),
      new THREE.Vector3(h, h, -h),
      new THREE.Vector3(-h, h, -h),
      new THREE.Vector3(-h, -h, h),
      new THREE.Vector3(h, -h, h),
      new THREE.Vector3(h, h, h),
      new THREE.Vector3(-h, h, h),
    ];

    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    edges.forEach(([a, b]) => addEdge(vertices[a], vertices[b]));

    return {
      original: new Float32Array(points),
      velocities: new Float32Array(points.length),
      count: points.length / 3,
    };
  }, []);

  // Initialize geometry
  useEffect(() => {
    if (geometryRef.current) {
      const positions = new Float32Array(data.original);
      geometryRef.current.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
      );
    }
  }, [data]);

  useFrame((state) => {
    if (!pointsRef.current || !geometryRef.current) return;

    const time = state.clock.getElapsedTime();
    const posAttr = geometryRef.current.attributes.position;
    if (!posAttr) return;

    const positions = posAttr.array as Float32Array;
    const { original, velocities } = data;

    const mouseX = pointer.x * 3;
    const mouseY = pointer.y * 2;
    const mouseDist = Math.sqrt(mouseX * mouseX + mouseY * mouseY);
    const isNearCenter = mouseDist < 2.5;

    for (let i = 0; i < positions.length; i += 3) {
      const ox = original[i];
      const oy = original[i + 1];
      const oz = original[i + 2];

      const dx = positions[i] - mouseX;
      const dy = positions[i + 1] - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (isNearCenter && dist < 1.8) {
        const force = (1.8 - dist) * 0.12;
        const angle = Math.atan2(dy, dx);
        velocities[i] += Math.cos(angle) * force;
        velocities[i + 1] += Math.sin(angle) * force;
        velocities[i + 2] += (Math.random() - 0.5) * force * 0.3;
      }

      // Spring back
      velocities[i] += (ox - positions[i]) * 0.025;
      velocities[i + 1] += (oy - positions[i + 1]) * 0.025;
      velocities[i + 2] += (oz - positions[i + 2]) * 0.025;

      // Damping
      velocities[i] *= 0.94;
      velocities[i + 1] *= 0.94;
      velocities[i + 2] *= 0.94;

      // Update
      positions[i] += velocities[i];
      positions[i + 1] += velocities[i + 1];
      positions[i + 2] += velocities[i + 2];
    }

    posAttr.needsUpdate = true;

    // Flow state rotation
    pointsRef.current.rotation.y = time * 0.12;
    pointsRef.current.rotation.x = Math.sin(time * 0.08) * 0.15;
    pointsRef.current.rotation.z = Math.cos(time * 0.06) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geometryRef} />
      <pointsMaterial
        color="#ffffff"
        size={0.03}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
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
        pointerEvents: 'auto',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <GeometricBox />
      </Canvas>
    </div>
  );
}
