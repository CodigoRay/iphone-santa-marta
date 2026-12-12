"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

type Props = {
  color: string;
  isMax?: boolean;
  expanded?: boolean;
  generationId?: string;
};

const screenVertex = "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";

const screenFragment = [
  "varying vec2 vUv;",
  "void main() {",
  "  vec2 uv = vUv;",
  "  float sweep = 0.5 + 0.5 * sin(uv.y * 5.2 + sin(uv.x * 5.0) * 1.7);",
  "  float arc = abs(uv.y - (0.24 + 0.33 * uv.x + 0.07 * sin(uv.x * 5.4)));",
  "  float glow = 1.0 - smoothstep(0.012, 0.12, arc);",
  "  float arc2 = abs(uv.y - (0.77 - 0.2 * uv.x + 0.035 * sin(uv.x * 7.0)));",
  "  float glow2 = 1.0 - smoothstep(0.01, 0.1, arc2);",
  "  vec3 deep = mix(vec3(0.008, 0.018, 0.036), vec3(0.018, 0.075, 0.14), uv.y);",
  "  vec3 blue = vec3(0.10, 0.30, 0.48) * glow * 0.66;",
  "  vec3 silver = vec3(0.34, 0.47, 0.61) * glow2 * 0.35;",
  "  vec3 edge = vec3(0.035, 0.12, 0.22) * sweep * 0.5;",
  "  gl_FragColor = vec4(deep + blue + silver + edge, 1.0);",
  "}"
].join("\n");

function CameraLens({ position, size = 1 }: { position: [number, number, number]; size?: number }) {
  return (
    <group position={position} scale={size}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.174, 0.174, 0.055, 48]} />
        <meshPhysicalMaterial color="#30353d" metalness={0.94} roughness={0.19} />
      </mesh>
      <mesh position={[0, 0, -0.028]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.145, 0.145, 0.02, 48]} />
        <meshPhysicalMaterial color="#070a10" metalness={0.5} roughness={0.12} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0, -0.041]}>
        <circleGeometry args={[0.119, 48]} />
        <meshPhysicalMaterial color="#081525" metalness={0.72} roughness={0.08} clearcoat={1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.038, 0.043, -0.043]}>
        <circleGeometry args={[0.031, 24]} />
        <meshBasicMaterial color="#8fbbe7" transparent opacity={0.78} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.045, -0.052, -0.044]}>
        <circleGeometry args={[0.012, 20]} />
        <meshBasicMaterial color="#d5e7fb" transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function RearCameraSystem({ width, height, depth, generationId }: {
  width: number;
  height: number;
  depth: number;
  generationId: string;
}) {
  const newerLayout = generationId === "17" || generationId === "18";
  const islandWidth = newerLayout ? width * 0.82 : width * 0.58;
  const islandHeight = newerLayout ? 0.76 : 0.98;
  const centerX = newerLayout ? 0 : -width * 0.22;
  const centerY = height * 0.31;
  const backZ = -depth / 2;

  const lenses: [number, number, number][] = newerLayout
    ? [
        [centerX - islandWidth * 0.31, centerY, backZ - 0.093],
        [centerX, centerY, backZ - 0.093],
        [centerX + islandWidth * 0.31, centerY, backZ - 0.093]
      ]
    : [
        [centerX - islandWidth * 0.22, centerY + 0.22, backZ - 0.093],
        [centerX + islandWidth * 0.20, centerY + 0.22, backZ - 0.093],
        [centerX - islandWidth * 0.22, centerY - 0.22, backZ - 0.093]
      ];

  return (
    <group>
      <RoundedBox
        args={[islandWidth, islandHeight, 0.075]}
        radius={0.16}
        smoothness={8}
        position={[centerX, centerY, backZ - 0.031]}
      >
        <meshPhysicalMaterial color="#747a83" metalness={0.82} roughness={0.25} clearcoat={0.65} />
      </RoundedBox>
      <RoundedBox
        args={[islandWidth - 0.075, islandHeight - 0.075, 0.035]}
        radius={0.13}
        smoothness={8}
        position={[centerX, centerY, backZ - 0.073]}
      >
        <meshPhysicalMaterial color="#343a43" metalness={0.75} roughness={0.28} />
      </RoundedBox>
      {lenses.map((position, index) => (
        <CameraLens key={index} position={position} size={newerLayout ? 0.9 : 0.94} />
      ))}
      <mesh position={[centerX + islandWidth * 0.31, centerY - 0.22, backZ - 0.094]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.053, 0.053, 0.032, 32]} />
        <meshStandardMaterial color="#d6d9de" emissive="#f8e9cf" emissiveIntensity={0.2} metalness={0.65} />
      </mesh>
      <mesh position={[centerX + islandWidth * 0.18, centerY - 0.22, backZ - 0.094]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.028, 28]} />
        <meshStandardMaterial color="#131923" metalness={0.75} roughness={0.25} />
      </mesh>
      {generationId === "17" || generationId === "18" ? (
        <mesh position={[centerX + islandWidth * 0.41, centerY + 0.22, backZ - 0.094]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.025, 28]} />
          <meshStandardMaterial color="#111923" metalness={0.8} roughness={0.18} />
        </mesh>
      ) : null}
    </group>
  );
}

function AntennaBand({ width, y, depth }: { width: number; y: number; depth: number }) {
  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, 0, depth / 2 + 0.002]}>
        <boxGeometry args={[width * 0.9, 0.012, 0.004]} />
        <meshStandardMaterial color="#c3c8ce" metalness={0.8} roughness={0.25} transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, 0, -depth / 2 - 0.002]}>
        <boxGeometry args={[width * 0.9, 0.012, 0.004]} />
        <meshStandardMaterial color="#c3c8ce" metalness={0.8} roughness={0.25} transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

function PhoneBody({ color, isMax, generationId }: Props) {
  const width = isMax ? 1.62 : 1.48;
  const height = isMax ? 3.28 : 3.08;
  const depth = 0.17;
  const screenZ = depth / 2 + 0.02;

  return (
    <group>
      <RoundedBox args={[width, height, depth]} radius={0.205} smoothness={10}>
        <meshPhysicalMaterial color={color} metalness={0.93} roughness={0.2} clearcoat={1} clearcoatRoughness={0.16} />
      </RoundedBox>
      <RoundedBox
        args={[width - 0.055, height - 0.055, 0.018]}
        radius={0.18}
        smoothness={10}
        position={[0, 0, -depth / 2 - 0.006]}
      >
        <meshPhysicalMaterial color={color} metalness={0.46} roughness={0.25} clearcoat={0.95} clearcoatRoughness={0.2} />
      </RoundedBox>
      <RoundedBox
        args={[width - 0.064, height - 0.064, 0.016]}
        radius={0.175}
        smoothness={10}
        position={[0, 0, screenZ]}
      >
        <meshPhysicalMaterial color="#080b10" metalness={0.38} roughness={0.13} clearcoat={1} clearcoatRoughness={0.07} />
      </RoundedBox>

      <RoundedBox
        args={[width - 0.115, height - 0.115, 0.006]}
        radius={0.145}
        smoothness={10}
        position={[0, -0.012, screenZ + 0.012]}
      >
        <meshBasicMaterial color="#080d16" />
      </RoundedBox>
      <mesh position={[0, -0.012, screenZ + 0.016]}>
        <planeGeometry args={[width - 0.14, height - 0.14]} />
        <shaderMaterial
          vertexShader={screenVertex}
          fragmentShader={screenFragment}
          transparent={false}
          toneMapped={false}
        />
      </mesh>
      <RoundedBox
        args={[0.43, 0.105, 0.012]}
        radius={0.052}
        smoothness={8}
        position={[0, height / 2 - 0.19, screenZ + 0.024]}
      >
        <meshBasicMaterial color="#020306" />
      </RoundedBox>
      <mesh position={[0.13, height / 2 - 0.19, screenZ + 0.032]}>
        <circleGeometry args={[0.025, 24]} />
        <meshBasicMaterial color="#1c3555" />
      </mesh>

      <mesh position={[0, -0.16, -depth / 2 - 0.016]} rotation={[Math.PI, 0, 0]}>
        <circleGeometry args={[0.115, 48]} />
        <meshPhysicalMaterial color="#9ba4af" metalness={0.9} roughness={0.22} transparent opacity={0.42} side={THREE.DoubleSide} />
      </mesh>
      <RearCameraSystem width={width} height={height} depth={depth} generationId={generationId ?? "17"} />

      <RoundedBox args={[0.035, 0.55, 0.07]} radius={0.018} smoothness={6} position={[width / 2 + 0.012, 0.38, 0]}>
        <meshPhysicalMaterial color="#c4c9d0" metalness={0.95} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.035, 0.31, 0.07]} radius={0.018} smoothness={6} position={[-width / 2 - 0.012, 0.58, 0]}>
        <meshPhysicalMaterial color="#c4c9d0" metalness={0.95} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.035, 0.25, 0.07]} radius={0.018} smoothness={6} position={[-width / 2 - 0.012, 0.18, 0]}>
        <meshPhysicalMaterial color="#c4c9d0" metalness={0.95} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.035, 0.18, 0.065]} radius={0.018} smoothness={6} position={[-width / 2 - 0.012, 0.92, 0]}>
        <meshPhysicalMaterial color="#c4c9d0" metalness={0.95} roughness={0.2} />
      </RoundedBox>

      <AntennaBand width={width} y={height * 0.36} depth={depth} />
      <AntennaBand width={width} y={-height * 0.36} depth={depth} />
      <RoundedBox args={[0.29, 0.025, 0.065]} radius={0.03} smoothness={8} position={[0, -height / 2 - 0.002, 0]}>
        <meshStandardMaterial color="#06080c" metalness={0.45} roughness={0.5} />
      </RoundedBox>

      {[-0.5, -0.38, -0.26, 0.26, 0.38, 0.5].map((offset) => (
        <mesh key={offset} position={[offset * width * 0.7, -height / 2 - 0.006, -0.007]}>
          <cylinderGeometry args={[0.018, 0.018, 0.018, 16]} />
          <meshStandardMaterial color="#05070a" metalness={0.65} />
        </mesh>
      ))}
    </group>
  );
}

export default function IPhoneModel({ color, isMax = false, expanded = false, generationId = "17" }: Props) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0.85, 0.55, -5.7], fov: expanded ? 30 : 34 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance", premultipliedAlpha: false }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      className="phone-canvas"
      fallback={<div className="model-fallback">Vista 3D no disponible en este dispositivo.</div>}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.72} />
        <hemisphereLight args={["#dce8f7", "#111821", 0.85]} />
        <Environment resolution={128} environmentIntensity={1.25}>
          <Lightformer form="rect" intensity={4.2} color="#f5f7fb" position={[0, 4, -4]} rotation={[Math.PI / 2, 0, 0]} scale={[7, 3, 1]} />
          <Lightformer form="rect" intensity={3.2} color="#8fb9ec" position={[-4, 1, -1]} rotation={[0, Math.PI / 3, 0]} scale={[3, 6, 1]} />
          <Lightformer form="rect" intensity={2.8} color="#f1d5bd" position={[4, 1, 1]} rotation={[0, -Math.PI / 3, 0]} scale={[3, 6, 1]} />
          <Lightformer form="ring" intensity={2.1} color="#d7e5f7" position={[0, -1, 3]} rotation={[Math.PI / 2, 0, 0]} scale={[5, 5, 1]} />
        </Environment>
        <directionalLight position={[-4, 5, -5]} intensity={2.8} color="#f2f6ff" />
        <directionalLight position={[4, 1, 4]} intensity={1.9} color="#8ebfff" />
        <pointLight position={[0, 4, -2]} intensity={22} color="#d9e8ff" distance={9} />
        <pointLight position={[-4, -1, -2]} intensity={12} color="#7696c6" distance={8} />
        <pointLight position={[4, 2, 1]} intensity={9} color="#f5d6ba" distance={8} />
        <Float speed={1.15} rotationIntensity={0.025} floatIntensity={0.1}>
          <PhoneBody color={color} isMax={isMax} generationId={generationId} />
        </Float>
        <ContactShadows position={[0, -1.72, 0]} opacity={0.3} scale={4.8} blur={2.5} far={3.5} resolution={256} />
        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={expanded}
          minDistance={4.4}
          maxDistance={7.7}
          minPolarAngle={Math.PI / 2.85}
          maxPolarAngle={Math.PI / 1.9}
          autoRotate
          autoRotateSpeed={0.42}
          rotateSpeed={0.68}
          zoomSpeed={0.65}
          enableDamping
          dampingFactor={0.065}
        />
      </Suspense>
    </Canvas>
  );
}
