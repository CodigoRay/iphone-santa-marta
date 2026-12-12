"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, OrbitControls, RoundedBox } from "@react-three/drei";
import { Suspense } from "react";

type Props = {
  color: string;
  isMax?: boolean;
  expanded?: boolean;
  onExplore?: () => void;
};

function CameraLens({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.145, 0.145, 0.045, 40]} />
        <meshStandardMaterial color="#101318" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.025, 0]}>
        <circleGeometry args={[0.105, 40]} />
        <meshPhysicalMaterial color="#07111e" metalness={0.8} roughness={0.08} clearcoat={1} />
      </mesh>
      <mesh position={[0.028, 0.062, 0.006]}>
        <circleGeometry args={[0.026, 24]} />
        <meshBasicMaterial color="#a7d8ff" />
      </mesh>
    </group>
  );
}

function Device({ color, isMax, onExplore }: Props) {
  const width = isMax ? 1.58 : 1.43;
  const height = isMax ? 3.12 : 2.94;

  return (
    <group onClick={(event) => { event.stopPropagation(); onExplore?.(); }}>
      <RoundedBox args={[width, height, 0.16]} radius={0.2} smoothness={8}>
        <meshPhysicalMaterial color={color} metalness={0.94} roughness={0.22} clearcoat={1} clearcoatRoughness={0.16} />
      </RoundedBox>

      <RoundedBox args={[width - 0.075, height - 0.075, 0.018]} radius={0.16} smoothness={8} position={[0, 0, 0.088]}>
        <meshPhysicalMaterial color="#0b0e13" metalness={0.25} roughness={0.11} clearcoat={1} />
      </RoundedBox>

      <RoundedBox args={[0.91, 1.06, 0.065]} radius={0.16} smoothness={8} position={[-0.19, 0.82, 0.13]}>
        <meshPhysicalMaterial color={color} metalness={0.86} roughness={0.24} />
      </RoundedBox>
      <CameraLens position={[-0.42, 1.05, 0.185]} />
      <CameraLens position={[0.04, 1.05, 0.185]} />
      <CameraLens position={[-0.42, 0.59, 0.185]} />
      <mesh position={[0.1, 0.59, 0.18]}>
        <cylinderGeometry args={[0.065, 0.065, 0.035, 28]} />
        <meshStandardMaterial color="#d7dce4" emissive="#fff1c6" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.1, 0.83, 0.18]}>
        <cylinderGeometry args={[0.047, 0.047, 0.03, 28]} />
        <meshStandardMaterial color="#12161d" />
      </mesh>

      <RoundedBox args={[width - 0.14, height - 0.14, 0.025]} radius={0.14} smoothness={8} position={[0, 0, -0.09]}>
        <meshPhysicalMaterial color="#111722" metalness={0.28} roughness={0.14} clearcoat={1} emissive="#0a1424" emissiveIntensity={0.18} />
      </RoundedBox>
      <RoundedBox args={[0.28, 0.075, 0.012]} radius={0.035} smoothness={6} position={[0, height / 2 - 0.19, -0.078]}>
        <meshBasicMaterial color="#05070a" />
      </RoundedBox>

      <mesh position={[width / 2 + 0.012, 0.34, 0]}>
        <boxGeometry args={[0.035, 0.48, 0.07]} />
        <meshStandardMaterial color="#7b818a" metalness={0.95} roughness={0.23} />
      </mesh>
      <mesh position={[-width / 2 - 0.012, 0.55, 0]}>
        <boxGeometry args={[0.035, 0.29, 0.07]} />
        <meshStandardMaterial color="#7b818a" metalness={0.95} roughness={0.23} />
      </mesh>
      <mesh position={[-width / 2 - 0.012, 0.12, 0]}>
        <boxGeometry args={[0.035, 0.22, 0.07]} />
        <meshStandardMaterial color="#7b818a" metalness={0.95} roughness={0.23} />
      </mesh>
    </group>
  );
}

export default function IPhoneModel(props: Props) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [4.4, 2.4, 5.6], fov: 33 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="phone-canvas"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.8} />
        <spotLight position={[4, 7, 5]} angle={0.38} penumbra={0.7} intensity={95} color="#e9f1ff" />
        <pointLight position={[-4, 1, -3]} intensity={35} color="#7dafff" />
        <pointLight position={[3, -1, -3]} intensity={18} color="#d0d5df" />
        <Environment preset="city" />
        <Float speed={1.25} rotationIntensity={0.1} floatIntensity={0.18}>
          <Device {...props} />
        </Float>
        <ContactShadows position={[0, -2, 0]} opacity={0.48} scale={8} blur={2.6} far={5} />
        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={props.expanded ?? false}
          minDistance={4.2}
          maxDistance={8}
          minPolarAngle={Math.PI / 2.8}
          maxPolarAngle={Math.PI / 1.85}
          autoRotate={!props.expanded}
          autoRotateSpeed={0.45}
          rotateSpeed={0.75}
        />
      </Suspense>
    </Canvas>
  );
}
