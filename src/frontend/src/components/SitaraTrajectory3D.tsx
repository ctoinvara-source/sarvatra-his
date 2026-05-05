import { OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface TrajectoryPoint {
  t: number;
  alt: number;
  vel: number;
  pitch: number;
  yaw: number;
  roll: number;
}

interface Props {
  trajectoryPoints: TrajectoryPoint[];
  playbackIndex?: number;
  isPlaying?: boolean;
}

// Earth sphere
function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshPhongMaterial
        color="#1A3A6C"
        emissive="#0a1a3a"
        emissiveIntensity={0.3}
        shininess={20}
      />
    </mesh>
  );
}

// Simple rocket geometry
function Rocket({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Fuselage */}
      <mesh>
        <cylinderGeometry args={[0.05, 0.08, 0.5, 8]} />
        <meshStandardMaterial color="#FF6B00" />
      </mesh>
      {/* Nose cone */}
      <mesh position={[0, 0.32, 0]}>
        <coneGeometry args={[0.05, 0.18, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Fins (4x) */}
      {[0, 90, 180, 270].map((rot) => (
        <mesh
          key={rot}
          position={[0, -0.18, 0]}
          rotation={[0, (rot * Math.PI) / 180, 0]}
        >
          <boxGeometry args={[0.04, 0.14, 0.1]} />
          <meshStandardMaterial color="#cc5500" />
        </mesh>
      ))}
    </group>
  );
}

// Convert trajectory alt (km) to 3D position on sphere surface
function altToRadius(alt: number): number {
  return 2 + (alt / 800) * 2.5;
}

function trajectoryTo3D(pts: TrajectoryPoint[]): THREE.Vector3[] {
  return pts.map((p, i) => {
    const angle =
      (i / Math.max(pts.length - 1, 1)) * Math.PI * 1.5 - Math.PI / 4;
    const elevation = Math.sin(i / pts.length) * 0.4;
    const r = altToRadius(p.alt);
    return new THREE.Vector3(
      r * Math.cos(angle) * Math.cos(elevation),
      r * Math.sin(elevation),
      r * Math.sin(angle) * Math.cos(elevation),
    );
  });
}

// Trajectory path as a tube
function TrajectoryPath({ points }: { points: THREE.Vector3[] }) {
  if (points.length < 2) return null;
  const curve = new THREE.CatmullRomCurve3(points);
  const tubeSegments = Math.max(points.length * 4, 40);
  return (
    <mesh>
      <tubeGeometry args={[curve, tubeSegments, 0.012, 8, false]} />
      <meshStandardMaterial
        color="#FF6B00"
        emissive="#FF6B00"
        emissiveIntensity={0.6}
      />
    </mesh>
  );
}

// Main scene
function Scene({ trajectoryPoints, playbackIndex = 0 }: Props) {
  const pts3d = trajectoryTo3D(trajectoryPoints);

  // Clamp playback index
  const idx = Math.min(playbackIndex, pts3d.length - 1);
  const rocketPos: [number, number, number] = pts3d[idx]
    ? [pts3d[idx].x, pts3d[idx].y, pts3d[idx].z]
    : [0, 2.1, 0];

  return (
    <>
      <color attach="background" args={["#080810"]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, 2, -3]} intensity={0.4} color="#4488ff" />
      <Stars
        radius={80}
        depth={50}
        count={3000}
        factor={3}
        saturation={0}
        fade
      />
      <Earth />
      {trajectoryPoints.length > 0 && (
        <>
          <TrajectoryPath points={pts3d} />
          <Rocket position={rocketPos} />
        </>
      )}
      {trajectoryPoints.length === 0 && <Rocket position={[0, 2.15, 0]} />}
      <OrbitControls
        enablePan={false}
        minDistance={3.5}
        maxDistance={18}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

export function SitaraTrajectory3D({
  trajectoryPoints,
  playbackIndex = 0,
}: Props) {
  return (
    <div
      className="trajectory-3d border border-orange-isro/40"
      style={{ height: "400px" }}
      data-ocid="navigation.sitara_3d.canvas_target"
    >
      <Canvas
        camera={{ position: [0, 5, 10], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
      >
        <Scene
          trajectoryPoints={trajectoryPoints}
          playbackIndex={playbackIndex}
        />
      </Canvas>
    </div>
  );
}
