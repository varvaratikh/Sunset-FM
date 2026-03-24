"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, RoundedBox, Sparkles, Sphere, Torus } from "@react-three/drei";
import type { Group } from "three";

function SignalCluster() {
  const clusterRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!clusterRef.current) {
      return;
    }

    clusterRef.current.rotation.y += delta * 0.25;
    clusterRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.16;
    clusterRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12;
  });

  return (
    <group ref={clusterRef}>
      <Float speed={2.6} rotationIntensity={1.1} floatIntensity={1.4}>
        <Sphere args={[1.5, 64, 64]}>
          <MeshDistortMaterial
            color="#ff8a4c"
            emissive="#ff6b35"
            emissiveIntensity={0.35}
            metalness={0.35}
            roughness={0.12}
            distort={0.38}
            speed={2.4}
          />
        </Sphere>
      </Float>

      <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[2.2, 0.08, 18, 100]} />
        <meshStandardMaterial color="#57d9d5" emissive="#57d9d5" emissiveIntensity={0.4} />
      </mesh>

      <Torus args={[2.65, 0.04, 16, 100]} rotation={[Math.PI / 2.6, 1.1, 0.4]}>
        <meshStandardMaterial color="#fff4cf" emissive="#ffe7a4" emissiveIntensity={0.35} />
      </Torus>

      <Float speed={3.4} rotationIntensity={2} floatIntensity={1.8}>
        <RoundedBox args={[0.9, 0.24, 0.2]} radius={0.09} position={[-2.15, 0.95, 0.4]}>
          <meshStandardMaterial color="#132238" metalness={0.4} roughness={0.1} />
        </RoundedBox>
      </Float>

      <Float speed={2.8} rotationIntensity={1.7} floatIntensity={1.2}>
        <RoundedBox args={[1.1, 0.28, 0.2]} radius={0.11} position={[2.1, -1.05, 0.15]}>
          <meshStandardMaterial color="#ffe7a4" metalness={0.25} roughness={0.12} />
        </RoundedBox>
      </Float>
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 42 }} dpr={[1, 1.6]}>
      <ambientLight intensity={1.2} />
      <directionalLight color="#fff0be" intensity={1.9} position={[3, 2, 5]} />
      <pointLight color="#57d9d5" intensity={1.8} position={[-4, -2, 2]} />
      <pointLight color="#ff8a4c" intensity={1.3} position={[4, 2, 1]} />
      <SignalCluster />
      <Sparkles count={140} color="#fff6d9" size={2.1} speed={0.45} scale={6} />
    </Canvas>
  );
}
