import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

const R = 1.6;
const HOME = { name: "Addis Ababa", lat: 9.03, lon: 38.74 };
const LINKS = [
  { name: "San Francisco", lat: 37.77, lon: -122.42 },
  { name: "New York", lat: 40.71, lon: -74.0 },
  { name: "London", lat: 51.5, lon: -0.12 },
  { name: "São Paulo", lat: -23.55, lon: -46.63 },
  { name: "Bengaluru", lat: 12.97, lon: 77.59 },
  { name: "Singapore", lat: 1.35, lon: 103.82 },
];

function toVec(lat, lon, r = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function DotSphere() {
  const geo = useMemo(() => {
    const n = 2600;
    const pos = new Float32Array(n * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const t = golden * i;
      pos.set([Math.cos(t) * rad * R, y * R, Math.sin(t) * rad * R], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  return (
    <points geometry={geo}>
      <pointsMaterial size={0.018} color="#a5b4fc" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

function GridLines() {
  const lines = useMemo(() => {
    const out = [];
    for (let lat = -60; lat <= 60; lat += 30) {
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 4) pts.push(toVec(lat, lon, R + 0.002));
      out.push(new THREE.BufferGeometry().setFromPoints(pts));
    }
    for (let lon = -180; lon < 180; lon += 30) {
      const pts = [];
      for (let lat = -90; lat <= 90; lat += 4) pts.push(toVec(lat, lon, R + 0.002));
      out.push(new THREE.BufferGeometry().setFromPoints(pts));
    }
    return out;
  }, []);
  return lines.map((g, i) => (
    <line key={i} geometry={g}>
      <lineBasicMaterial color="#6366f1" transparent opacity={0.12} />
    </line>
  ));
}

function Arc({ to, i }) {
  const { curve, geo } = useMemo(() => {
    const a = toVec(HOME.lat, HOME.lon);
    const b = toVec(to.lat, to.lon);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.setLength(R + a.distanceTo(b) * 0.45);
    const c = new THREE.QuadraticBezierCurve3(a, mid, b);
    return { curve: c, geo: new THREE.TubeGeometry(c, 64, 0.006, 6, false) };
  }, [to]);
  const pulse = useRef();
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.35 + i * 0.17) % 1;
    pulse.current.position.copy(curve.getPoint(t));
  });
  return (
    <group>
      <mesh geometry={geo}>
        <meshBasicMaterial color={i % 2 ? "#38bdf8" : "#818cf8"} transparent opacity={0.7} />
      </mesh>
      <mesh ref={pulse}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={toVec(to.lat, to.lon, R + 0.005)}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshBasicMaterial color="#7dd3fc" />
      </mesh>
    </group>
  );
}

function HomePin() {
  const ring = useRef();
  const p = toVec(HOME.lat, HOME.lon, R + 0.01);
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.clone().normalize()), [p]);
  useFrame(({ clock }) => {
    const s = 1 + ((clock.elapsedTime * 0.8) % 1) * 2.2;
    ring.current.scale.setScalar(s);
    ring.current.material.opacity = 1 - ((clock.elapsedTime * 0.8) % 1);
  });
  return (
    <group position={p} quaternion={q}>
      <mesh>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#fbbf24" />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.06, 0.075, 40]} />
        <meshBasicMaterial color="#fbbf24" transparent side={THREE.DoubleSide} />
      </mesh>
      <Html distanceFactor={6} position={[0, 0, 0.12]} center zIndexRange={[10, 0]}>
        <div className="whitespace-nowrap rounded-full border border-amber-300/40 bg-ink/80 px-3 py-1 text-[11px] font-medium text-amber-100 backdrop-blur">
          📍 Addis Ababa
        </div>
      </Html>
    </group>
  );
}

function World() {
  // Start facing Africa
  return (
    <group rotation={[0.35, -THREE.MathUtils.degToRad(HOME.lon + 90) + 0.75, 0]}>
      <mesh>
        <sphereGeometry args={[R - 0.01, 64, 64]} />
        <meshStandardMaterial color="#0b1020" emissive="#1e1b4b" emissiveIntensity={0.35} roughness={0.9} />
      </mesh>
      <mesh scale={1.12}>
        <sphereGeometry args={[R, 64, 64]} />
        <meshBasicMaterial color="#4f46e5" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      <DotSphere />
      <GridLines />
      <HomePin />
      {LINKS.map((l, i) => (
        <Arc key={l.name} to={l} i={i} />
      ))}
    </group>
  );
}

export default function Globe({ active = true }) {
  return (
    <Canvas dpr={[1, 1.75]} frameloop={active ? "always" : "never"} camera={{ position: [0, 0.3, 5.4], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 4]} intensity={1.5} color="#c7d2fe" />
      <World />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} rotateSpeed={0.5} />
    </Canvas>
  );
}
