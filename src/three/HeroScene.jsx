import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/** Group that eases toward the pointer for a subtle parallax. */
function Parallax({ children, strength = 0.35 }) {
  const ref = useRef();
  useFrame(({ pointer }, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, pointer.x * strength, 3, dt);
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, -pointer.y * strength * 0.6, 3, dt);
  });
  return <group ref={ref}>{children}</group>;
}

function Orb({ position, scale = 1 }) {
  const ref = useRef();
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.15;
    ref.current.rotation.z += dt * 0.05;
  });
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 64]} />
      <MeshDistortMaterial
        color="#4338ca"
        emissive="#1e3a8a"
        emissiveIntensity={0.18}
        roughness={0.12}
        metalness={0.75}
        envMapIntensity={1.6}
        distort={0.32}
        speed={1.1}
      />
    </mesh>
  );
}




export default function HeroScene({ wide = true, active = true }) {
  // Orb sits behind the portrait on desktop, centered on mobile.
  const orbPos = wide ? [5.4, 1.9, -6] : [1.2, -3.2, -4];
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      eventSource={typeof document !== "undefined" ? document.getElementById("root") : undefined}
      eventPrefix="client"
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#c7d2fe" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#38bdf8" />
      <pointLight position={[5, -3, 2]} intensity={25} color="#fbbf24" />

      <Environment resolution={128}>
        <Lightformer form="ring" intensity={3} color="#818cf8" position={[0, 3, -4]} scale={4} />
        <Lightformer form="rect" intensity={2} color="#38bdf8" position={[-5, 0, 0]} scale={[3, 6, 1]} />
        <Lightformer form="rect" intensity={2} color="#fbbf24" position={[5, -2, 1]} scale={[3, 3, 1]} />
      </Environment>

      <Parallax strength={0.2}>
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
          <Orb position={orbPos} scale={wide ? 2.3 : 1.5} />
        </Float>
        <Sparkles count={70} scale={[16, 9, 6]} size={1.6} speed={0.25} opacity={0.45} color="#c7d2fe" />
      </Parallax>
    </Canvas>
  );
}
