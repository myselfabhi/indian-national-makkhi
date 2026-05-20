"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Wing({ side = 1 }: { side?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    // very fast wing buzz
    ref.current.rotation.z = side * (Math.sin(t * 60) * 0.6 + 0.2);
  });

  return (
    <mesh ref={ref} position={[side * 0.55, 0.15, 0]} rotation={[0, 0, side * 0.2]}>
      <planeGeometry args={[1.1, 0.55, 16, 8]} />
      <meshPhysicalMaterial
        color="#cfeaff"
        transparent
        opacity={0.28}
        roughness={0.05}
        metalness={0.3}
        transmission={0.9}
        thickness={0.4}
        iridescence={1}
        iridescenceIOR={1.5}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function FlyBody() {
  const eyeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#9d4edd",
        roughness: 0.15,
        metalness: 0.5,
        clearcoat: 1,
        emissive: "#3a0ca3",
        emissiveIntensity: 0.6,
      }),
    [],
  );

  return (
    <group>
      {/* Thorax */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshPhysicalMaterial
          color="#0a0a0f"
          roughness={0.25}
          metalness={0.85}
          clearcoat={1}
          clearcoatRoughness={0.1}
          iridescence={0.7}
          iridescenceIOR={1.7}
          iridescenceThicknessRange={[100, 800]}
        />
      </mesh>
      {/* Abdomen */}
      <mesh position={[0, -0.05, -0.7]} scale={[0.7, 0.7, 1.2]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshPhysicalMaterial
          color="#0a0a0f"
          roughness={0.2}
          metalness={0.9}
          clearcoat={1}
          iridescence={0.9}
          iridescenceIOR={1.6}
          iridescenceThicknessRange={[200, 1000]}
        />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.1, 0.6]}>
        <sphereGeometry args={[0.38, 32, 32]} />
        <meshPhysicalMaterial
          color="#0a0a0f"
          roughness={0.3}
          metalness={0.7}
          clearcoat={0.8}
        />
      </mesh>
      {/* Compound eyes */}
      <mesh position={[0.22, 0.18, 0.78]} material={eyeMat}>
        <sphereGeometry args={[0.2, 24, 24]} />
      </mesh>
      <mesh position={[-0.22, 0.18, 0.78]} material={eyeMat}>
        <sphereGeometry args={[0.2, 24, 24]} />
      </mesh>
      {/* Legs (6) */}
      {[-1, 0, 1].map((i) =>
        [-1, 1].map((s) => (
          <mesh
            key={`${i}-${s}`}
            position={[s * 0.4, -0.35, i * 0.25]}
            rotation={[0, 0, s * 0.6]}
          >
            <cylinderGeometry args={[0.025, 0.02, 0.7, 8]} />
            <meshStandardMaterial color="#111118" roughness={0.6} />
          </mesh>
        )),
      )}
      {/* Wings */}
      <Wing side={1} />
      <Wing side={-1} />
    </group>
  );
}

function Hovering({ scale = 1 }: { scale?: number }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.position.y = Math.sin(t * 1.4) * 0.15;
    group.current.rotation.y = Math.sin(t * 0.6) * 0.4;
    group.current.rotation.x = Math.sin(t * 0.9) * 0.08;
  });
  return (
    <group ref={group} scale={scale}>
      <FlyBody />
    </group>
  );
}

export default function Makkhi3D({
  scale = 1,
  interactive = true,
}: {
  scale?: number;
  interactive?: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 3.2], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={50} color="#5cffb0" />
      <pointLight position={[-5, -3, -5]} intensity={30} color="#9d4edd" />
      <pointLight position={[0, -3, 3]} intensity={20} color="#3a86ff" />
      <Float
        speed={interactive ? 1.5 : 0}
        rotationIntensity={interactive ? 0.4 : 0}
        floatIntensity={interactive ? 0.6 : 0}
      >
        <Hovering scale={scale} />
      </Float>
      <Environment preset="night" />
    </Canvas>
  );
}
