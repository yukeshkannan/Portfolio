"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Scene3D({ isMobile = false }: { isMobile?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Refs for individual shape floating oscillation and parallax offsets
  const cube1Ref = useRef<THREE.Group>(null);
  const cube2Ref = useRef<THREE.Group>(null);
  const cube3Ref = useRef<THREE.Group>(null);
  const gemRef = useRef<THREE.Group>(null);

  const sphere1Ref = useRef<THREE.Mesh>(null);
  const sphere2Ref = useRef<THREE.Mesh>(null);
  const sphere3Ref = useRef<THREE.Mesh>(null);
  const sphere4Ref = useRef<THREE.Mesh>(null);

  // Refs for pulsing/breathing ambient & point light sources
  const violetLightRef = useRef<THREE.PointLight>(null);
  const cyanLightRef = useRef<THREE.PointLight>(null);
  const amberLightRef = useRef<THREE.PointLight>(null);

  // Precomputed Geometries & Edges to avoid recreating during render
  const {
    boxGeom1,
    boxEdges1,
    boxGeom2,
    boxEdges2,
    boxGeom3,
    boxEdges3,
    gemGeom,
    gemEdges,
  } = useMemo(() => {
    const b1 = new THREE.BoxGeometry(1.6, 1.6, 1.6);
    const e1 = new THREE.EdgesGeometry(b1);

    const b2 = new THREE.BoxGeometry(2.1, 2.1, 2.1);
    const e2 = new THREE.EdgesGeometry(b2);

    const b3 = new THREE.BoxGeometry(1.3, 1.3, 1.3);
    const e3 = new THREE.EdgesGeometry(b3);

    const g = new THREE.OctahedronGeometry(1.1, 0);
    const eg = new THREE.EdgesGeometry(g);

    return {
      boxGeom1: b1,
      boxEdges1: e1,
      boxGeom2: b2,
      boxEdges2: e2,
      boxGeom3: b3,
      boxEdges3: e3,
      gemGeom: g,
      gemEdges: eg,
    };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;
    
    // 1. Slow, subtle group parallax rotation
    if (groupRef.current) {
      const targetX = mouseX * 0.18;
      const targetY = mouseY * 0.18;
      
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetY,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX,
        0.05
      );
    }

    // 2. Light Breathing (Slow organic intensity oscillation)
    const breath = 1.0 + Math.sin(time * 0.7) * 0.22;
    if (violetLightRef.current) {
      violetLightRef.current.intensity = 65 * breath;
    }
    if (cyanLightRef.current) {
      cyanLightRef.current.intensity = 80 * breath;
    }
    if (amberLightRef.current) {
      amberLightRef.current.intensity = 45 * breath;
    }

    // 3. Differential 3D Parallax + floating oscillation for each shape
    
    // Cube 1: Top-Left (Violet Neon Rim)
    if (cube1Ref.current) {
      cube1Ref.current.position.y = 1.9 + Math.sin(time * 0.95) * 0.16 + mouseY * 0.25;
      cube1Ref.current.position.x = -3.2 + Math.cos(time * 0.6) * 0.1 + mouseX * 0.25;
      cube1Ref.current.rotation.x += 0.004;
      cube1Ref.current.rotation.y += 0.005;
    }
    
    // Cube 2: Center-Right (Teal/Cyan Neon Rim)
    if (cube2Ref.current) {
      cube2Ref.current.position.y = -0.5 + Math.sin(time * 0.8 + 1.5) * 0.14 + mouseY * 0.45;
      cube2Ref.current.position.x = 3.1 + Math.sin(time * 0.5) * 0.08 + mouseX * 0.45;
      cube2Ref.current.rotation.x -= 0.003;
      cube2Ref.current.rotation.z += 0.004;
    }

    // Cube 3: Top-Right (Electric Blue Rim)
    if (cube3Ref.current) {
      cube3Ref.current.position.y = 2.2 + Math.sin(time * 1.1 + 3.0) * 0.12 + mouseY * 0.15;
      cube3Ref.current.position.x = 2.7 + Math.cos(time * 0.8 + 1.0) * 0.08 + mouseX * 0.15;
      cube3Ref.current.rotation.y += 0.0045;
      cube3Ref.current.rotation.z -= 0.003;
    }

    // Gem: Bottom-Left (Amber/Rose Octahedron)
    if (gemRef.current) {
      gemRef.current.position.y = -1.8 + Math.sin(time * 0.9 + 2.0) * 0.14 + mouseY * 0.35;
      gemRef.current.position.x = -2.8 + Math.cos(time * 0.7 + 0.5) * 0.09 + mouseX * 0.35;
      gemRef.current.rotation.x += 0.005;
      gemRef.current.rotation.y -= 0.004;
    }

    // Sphere 1: Mid-Left (High polish mirror chrome)
    if (sphere1Ref.current) {
      sphere1Ref.current.position.y = -0.4 + Math.sin(time * 0.85 + 0.5) * 0.15 + mouseY * 0.4;
      sphere1Ref.current.position.x = -3.8 + Math.cos(time * 0.7 + 2.0) * 0.08 + mouseX * 0.4;
    }

    // Sphere 2: Top-Center-Right
    if (sphere2Ref.current) {
      sphere2Ref.current.position.y = 2.3 + Math.sin(time * 1.05 + 2.5) * 0.12 + mouseY * 0.2;
      sphere2Ref.current.position.x = 1.1 + Math.sin(time * 0.8 + 0.5) * 0.06 + mouseX * 0.2;
    }

    // Sphere 3: Far-Right
    if (sphere3Ref.current) {
      sphere3Ref.current.position.y = 1.0 + Math.sin(time * 0.95 + 4.0) * 0.1 + mouseY * 0.35;
      sphere3Ref.current.position.x = 4.2 + Math.cos(time * 0.65 + 1.5) * 0.06 + mouseX * 0.35;
    }

    // Sphere 4: Bottom-Center-Right
    if (sphere4Ref.current) {
      sphere4Ref.current.position.y = -2.4 + Math.sin(time * 0.8 + 5.0) * 0.12 + mouseY * 0.18;
      sphere4Ref.current.position.x = 1.4 + Math.sin(time * 0.95 + 3.0) * 0.07 + mouseX * 0.18;
    }
  });

  return (
    <>
      {/* Background Color & Clean Deep Fog */}
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 12, 28]} />

      {/* Interactive Ripple Particles */}
      <InteractiveParticles isMobile={isMobile} />

      {/* Rich ambient fill for visible shadow sides */}
      <ambientLight intensity={0.65} color="#181a2e" />

      {/* Main Directional key light for crisp highlights */}
      <directionalLight
        position={[6, 9, 7]}
        intensity={4.5}
        color="#ffffff"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
        shadow-bias={-0.0001}
      />

      {/* Vibrant Violet/Purple Rim Light */}
      <directionalLight
        position={[-9, 5, 4]}
        intensity={4.8}
        color="#9333EA"
      />

      {/* Vibrant Cyan/Teal Rim Light */}
      <directionalLight
        position={[9, -4, 4]}
        intensity={4.2}
        color="#06B6D4"
      />

      {/* Warm Golden/Amber Uplight */}
      <directionalLight
        position={[0, -6, 3]}
        intensity={3.2}
        color="#F59E0B"
      />

      {/* Dedicated Violet Point Light near Cube 1 */}
      <pointLight
        ref={violetLightRef}
        position={[-3.2, 2.0, 1.2]}
        intensity={65}
        color="#A855F7"
        distance={9}
        decay={2}
      />

      {/* Dedicated Cyan Point Light near Cube 2 */}
      <pointLight
        ref={cyanLightRef}
        position={[3.2, -0.5, 1.8]}
        intensity={80}
        color="#14B8A6"
        distance={10}
        decay={2}
      />

      {/* Amber Point Light for warm bottom accents */}
      <pointLight
        ref={amberLightRef}
        position={[-2.8, -1.8, 1.2]}
        intensity={45}
        color="#FF9900"
        distance={8}
        decay={2}
      />

      {/* Floating 3D Shapes Group */}
      <group ref={groupRef}>
        {/* Cube 1: Top-Left Matte Obsidian Cube with Glowing Violet Rim */}
        <group ref={cube1Ref} position={[-3.2, 1.9, 0.2]} rotation={[0.4, 0.6, 0.2]}>
          <mesh geometry={boxGeom1} castShadow receiveShadow>
            <meshStandardMaterial
              color="#1a2038"
              roughness={0.16}
              metalness={0.92}
            />
          </mesh>
          <lineSegments geometry={boxEdges1}>
            <lineBasicMaterial color="#A855F7" transparent opacity={0.95} />
          </lineSegments>
        </group>

        {/* Cube 2: Center-Right Hero Feature Cube with Glowing Cyan Rim */}
        <group ref={cube2Ref} position={[3.1, -0.5, 0.6]} rotation={[-0.4, 0.7, 0.2]}>
          <mesh geometry={boxGeom2} castShadow receiveShadow>
            <meshStandardMaterial
              color="#18243c"
              roughness={0.12}
              metalness={0.95}
            />
          </mesh>
          <lineSegments geometry={boxEdges2}>
            <lineBasicMaterial color="#2DD4BF" transparent opacity={0.95} />
          </lineSegments>
        </group>

        {/* Cube 3: Top-Right Cube with Electric Blue Rim */}
        <group ref={cube3Ref} position={[2.7, 2.2, -0.4]} rotation={[0.5, -0.4, 0.3]}>
          <mesh geometry={boxGeom3} castShadow receiveShadow>
            <meshStandardMaterial
              color="#1c2442"
              roughness={0.18}
              metalness={0.9}
            />
          </mesh>
          <lineSegments geometry={boxEdges3}>
            <lineBasicMaterial color="#38BDF8" transparent opacity={0.9} />
          </lineSegments>
        </group>

        {/* Gem: Bottom-Left Octahedron Crystal with Warm Amber Rim */}
        <group ref={gemRef} position={[-2.8, -1.8, 0.2]} rotation={[0.3, 0.4, 0.5]}>
          <mesh geometry={gemGeom} castShadow receiveShadow>
            <meshStandardMaterial
              color="#2a2238"
              roughness={0.14}
              metalness={0.92}
            />
          </mesh>
          <lineSegments geometry={gemEdges}>
            <lineBasicMaterial color="#F59E0B" transparent opacity={0.95} />
          </lineSegments>
        </group>

        {/* Sphere 1: Mid-Left High-Gloss Mirror Sphere */}
        <mesh
          ref={sphere1Ref}
          position={[-3.8, -0.4, 0.5]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshStandardMaterial
            color="#282d48"
            roughness={0.06}
            metalness={0.98}
          />
        </mesh>

        {/* Sphere 2: Top-Center-Right Gloss Sphere */}
        <mesh
          ref={sphere2Ref}
          position={[1.1, 2.3, -0.1]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.46, 32, 32]} />
          <meshStandardMaterial
            color="#222842"
            roughness={0.08}
            metalness={0.96}
          />
        </mesh>

        {/* Sphere 3: Far-Right Gloss Sphere */}
        <mesh
          ref={sphere3Ref}
          position={[4.2, 1.0, -0.5]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial
            color="#242b46"
            roughness={0.1}
            metalness={0.95}
          />
        </mesh>

        {/* Sphere 4: Bottom-Center-Right Gloss Sphere */}
        <mesh
          ref={sphere4Ref}
          position={[1.4, -2.4, 0.4]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.54, 32, 32]} />
          <meshStandardMaterial
            color="#252a44"
            roughness={0.08}
            metalness={0.96}
          />
        </mesh>
      </group>
    </>
  );
}

// Deterministic pseudo-random generator (pure, safe for React 19 compiler)
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function InteractiveParticles({ isMobile = false }: { isMobile?: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = isMobile ? 80 : 200;
  
  // Initialize positions and matching theme colors deterministically
  const { positions, basePositions, colors } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const base = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    
    // Theme colors: Vibrant Cyan, Purple, Amber, Sky Blue
    const colorsList = [
      new THREE.Color("#2DD4BF"), // Teal / Cyan
      new THREE.Color("#A855F7"), // Purple / Violet
      new THREE.Color("#F59E0B"), // Amber / Gold
      new THREE.Color("#38BDF8"), // Electric Sky
    ];
    
    for (let i = 0; i < particleCount; i++) {
      const r1 = pseudoRandom(i * 13.37 + 1.1);
      const r2 = pseudoRandom(i * 27.81 + 2.2);
      const r3 = pseudoRandom(i * 41.19 + 3.3);
      const r7 = pseudoRandom(i * 97.23 + 7.7);

      const x = (r1 - 0.5) * 20;
      const y = (r2 - 0.5) * 12;
      const z = (r3 - 0.5) * 5;
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      
      const color = colorsList[Math.floor(r7 * colorsList.length)];
      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }
    
    return { positions: pos, basePositions: base, colors: cols };
  }, [particleCount]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position;
    const array = posAttr.array as Float32Array;
    const time = state.clock.getElapsedTime();
    
    // Mouse coords relative to R3F viewport
    const mx = (state.pointer.x * state.viewport.width) / 2;
    const my = (state.pointer.y * state.viewport.height) / 2;
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Floating drift base
      const bx = basePositions[i3] + Math.sin(time * 0.15 + basePositions[i3]) * 0.25;
      const by = basePositions[i3 + 1] + Math.cos(time * 0.2 + basePositions[i3 + 1]) * 0.25;
      const bz = basePositions[i3 + 2];
      
      const px = array[i3];
      const py = array[i3 + 1];
      const pz = array[i3 + 2];
      
      const dx = px - mx;
      const dy = py - my;
      const dz = pz - 0;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      
      const threshold = 2.4;
      let targetX = bx;
      let targetY = by;
      const targetZ = bz;
      
      if (dist < threshold) {
        const force = (threshold - dist) / threshold;
        const pushStrength = 1.4;
        
        const normX = dist > 0 ? dx / dist : 0;
        const normY = dist > 0 ? dy / dist : 0;
        
        targetX += normX * force * pushStrength;
        targetY += normY * force * pushStrength;
      }
      
      array[i3] = THREE.MathUtils.lerp(px, targetX, 0.08);
      array[i3 + 1] = THREE.MathUtils.lerp(py, targetY, 0.08);
      array[i3 + 2] = THREE.MathUtils.lerp(pz, targetZ, 0.08);
    }
    
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
