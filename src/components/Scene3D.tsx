"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Scene3D() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Refs for individual shape floating oscillation and parallax offsets
  const cube1Ref = useRef<THREE.Mesh>(null);
  const cube2Ref = useRef<THREE.Mesh>(null);
  const cube3Ref = useRef<THREE.Mesh>(null);

  const sphere1Ref = useRef<THREE.Mesh>(null);
  const sphere2Ref = useRef<THREE.Mesh>(null);
  const sphere3Ref = useRef<THREE.Mesh>(null);
  const sphere4Ref = useRef<THREE.Mesh>(null);

  // Refs for pulsing/breathing ambient & point light sources
  const amberLight1Ref = useRef<THREE.PointLight>(null);
  const amberLight2Ref = useRef<THREE.PointLight>(null);
  const floorLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;
    
    // 1. Slow, subtle group parallax rotation
    if (groupRef.current) {
      const targetX = mouseX * 0.15;
      const targetY = mouseY * 0.15;
      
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
    const breath = 1.0 + Math.sin(time * 0.6) * 0.18; // fluctuates intensity by ~18%
    if (amberLight1Ref.current) {
      amberLight1Ref.current.intensity = 45 * breath;
    }
    if (amberLight2Ref.current) {
      amberLight2Ref.current.intensity = 90 * breath;
    }
    if (floorLightRef.current) {
      floorLightRef.current.intensity = 18 * breath;
    }

    // 3. Differential 3D Parallax + floating oscillation for each shape
    
    // Cube 1: Top-Left (Medium depth: moves moderately under mouse)
    if (cube1Ref.current) {
      cube1Ref.current.position.y = 1.8 + Math.sin(time * 0.95) * 0.15 + mouseY * 0.15;
      cube1Ref.current.position.x = -1.8 + Math.cos(time * 0.6) * 0.08 + mouseX * 0.15;
      cube1Ref.current.rotation.x += 0.0035;
      cube1Ref.current.rotation.y += 0.0045;
    }
    
    // Cube 2: Center (Foreground: moves significantly under mouse for strong depth effect)
    if (cube2Ref.current) {
      cube2Ref.current.position.y = -0.2 + Math.sin(time * 0.8 + 1.5) * 0.12 + mouseY * 0.45;
      cube2Ref.current.position.x = 0.2 + Math.sin(time * 0.5) * 0.06 + mouseX * 0.45;
      cube2Ref.current.rotation.x -= 0.0025;
      cube2Ref.current.rotation.z += 0.0035;
    }

    // Cube 3: Bottom-Right (Background/Far depth: moves barely under mouse)
    if (cube3Ref.current) {
      cube3Ref.current.position.y = -1.8 + Math.sin(time * 1.1 + 3.0) * 0.1 + mouseY * 0.08;
      cube3Ref.current.position.x = 1.2 + Math.cos(time * 0.8 + 1.0) * 0.05 + mouseX * 0.08;
      cube3Ref.current.rotation.y += 0.004;
      cube3Ref.current.rotation.z -= 0.0025;
    }

    // Sphere 1: Mid-Left (Foreground: moves significantly under mouse)
    if (sphere1Ref.current) {
      sphere1Ref.current.position.y = -0.8 + Math.sin(time * 0.85 + 0.5) * 0.14 + mouseY * 0.38;
      sphere1Ref.current.position.x = -2.4 + Math.cos(time * 0.7 + 2.0) * 0.07 + mouseX * 0.38;
    }

    // Sphere 2: Top-Right (Medium depth)
    if (sphere2Ref.current) {
      sphere2Ref.current.position.y = 1.4 + Math.sin(time * 1.05 + 2.5) * 0.1 + mouseY * 0.18;
      sphere2Ref.current.position.x = 1.1 + Math.sin(time * 0.8 + 0.5) * 0.05 + mouseX * 0.18;
    }

    // Sphere 3: Mid-Right (Foreground: moves significantly under mouse)
    if (sphere3Ref.current) {
      sphere3Ref.current.position.y = -0.2 + Math.sin(time * 0.95 + 4.0) * 0.08 + mouseY * 0.42;
      sphere3Ref.current.position.x = 1.8 + Math.cos(time * 0.65 + 1.5) * 0.04 + mouseX * 0.42;
    }

    // Sphere 4: Bottom-Center (Background depth)
    if (sphere4Ref.current) {
      sphere4Ref.current.position.y = -2.0 + Math.sin(time * 0.8 + 5.0) * 0.09 + mouseY * 0.09;
      sphere4Ref.current.position.x = -0.2 + Math.sin(time * 0.95 + 3.0) * 0.05 + mouseX * 0.09;
    }
  });

  return (
    <>
      {/* Background Color & Fog for smooth blending */}
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 5, 18]} />

      {/* Interactive Ripple Particles */}
      <InteractiveParticles />

      {/* Dim ambient light for soft fill */}
      <ambientLight intensity={0.25} color="#0d0d16" />

      {/* Main Directional key light to define shape contours */}
      <directionalLight
        position={[6, 8, 8]}
        intensity={3.0}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0001}
      />

      {/* Subtle blue-grey fill light from opposite side */}
      <directionalLight
        position={[-8, -4, 4]}
        intensity={0.8}
        color="#7788aa"
      />

      {/* Soft Purple/Violet Rim Light from far left to highlights dark edges */}
      <directionalLight
        position={[-10, 4, -4]}
        intensity={1.5}
        color="#8B5CF6"
      />

      {/* Main Orange/Amber Point Light in the center of shape cluster */}
      <pointLight
        ref={amberLight1Ref}
        position={[0.2, 0.4, -0.8]}
        intensity={45}
        distance={12}
        decay={1.6}
        color="#ff6600"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0002}
      />

      {/* Glowing Orange Sphere Point Light */}
      <pointLight
        ref={amberLight2Ref}
        position={[1.6, 1.0, -0.5]}
        intensity={90}
        distance={8}
        decay={1.6}
        color="#ffa500"
      />

      {/* Point light to cast the orange reflection on the floor */}
      <pointLight
        ref={floorLightRef}
        position={[0, -3.5, 0.8]}
        intensity={18}
        distance={6}
        decay={2.0}
        color="#ff4400"
      />

      {/* Parent cluster group */}
      <group ref={groupRef}>
        {/* Cube 1: Top-Left Cube (Satin Metallic Finish) */}
        <mesh ref={cube1Ref} position={[-1.8, 1.8, -0.5]} rotation={[0.6, -0.5, 0.3]} castShadow receiveShadow>
          <boxGeometry args={[1.8, 1.8, 1.8]} />
          <meshStandardMaterial
            color="#cbd5e1"
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Cube 2: Center Cube (Premium Refractive Glass) */}
        <mesh ref={cube2Ref} position={[0.2, -0.2, -0.3]} rotation={[-0.4, 0.5, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 2.2, 2.2]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transparent={true}
            transmission={0.9}
            opacity={1.0}
            roughness={0.08}
            metalness={0.05}
            ior={1.5}
            thickness={1.8}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Cube 3: Bottom-Right Cube (Matte Slate Metal) */}
        <mesh ref={cube3Ref} position={[1.2, -1.8, 0.5]} rotation={[0.3, 0.4, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.3, 1.3, 1.3]} />
          <meshStandardMaterial
            color="#94a3b8"
            roughness={0.4}
            metalness={0.5}
          />
        </mesh>

        {/* Sphere 1: Mid-Left Sphere (Translucent Tinted Glass) */}
        <mesh ref={sphere1Ref} position={[-2.4, -0.8, 0.5]} castShadow receiveShadow>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshPhysicalMaterial
            color="#e0e7ff"
            transparent={true}
            transmission={0.8}
            opacity={1.0}
            roughness={0.15}
            metalness={0.1}
            ior={1.45}
            thickness={1.2}
          />
        </mesh>

        {/* Sphere 2: Top-Right Sphere (Glowing Orange Core) */}
        <mesh ref={sphere2Ref} position={[1.1, 1.4, -0.2]} castShadow receiveShadow>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial
            color="#1c1615"
            emissive="#3a1000"
            emissiveIntensity={2.5}
            roughness={0.65}
            metalness={0.1}
          />
        </mesh>

        {/* Sphere 3: Mid-Right Sphere (Polished Mirror Chrome) */}
        <mesh ref={sphere3Ref} position={[1.8, -0.2, 0.2]} castShadow receiveShadow>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.05}
            metalness={0.98}
          />
        </mesh>

        {/* Sphere 4: Bottom-Center Sphere (Satin White Metal) */}
        <mesh ref={sphere4Ref} position={[-0.2, -2.0, 0.3]} castShadow receiveShadow>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial
            color="#e2e8f0"
            roughness={0.15}
            metalness={0.85}
          />
        </mesh>
      </group>

      {/* Studio Floor Plane to capture shadows and light reflections */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.5, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#060608"
          roughness={0.95}
          metalness={0.02}
        />
      </mesh>
    </>
  );
}

function InteractiveParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 250;
  
  // Initialize positions, velocities, and matching theme colors
  const { positions, basePositions, velocities, colors } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const base = new Float32Array(particleCount * 3);
    const vels = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    
    // Theme colors: Teal, Purple, Amber
    const colorsList = [
      new THREE.Color("#5EEAD4"), // Teal
      new THREE.Color("#8B5CF6"), // Purple
      new THREE.Color("#F2B84B"), // Amber
    ];
    
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 11;
      const z = (Math.random() - 0.5) * 5;
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      
      vels[i * 3] = (Math.random() - 0.5) * 0.006;
      vels[i * 3 + 1] = (Math.random() - 0.5) * 0.006;
      vels[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
      
      const color = colorsList[Math.floor(Math.random() * colorsList.length)];
      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }
    
    return { positions: pos, basePositions: base, velocities: vels, colors: cols };
  }, []);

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
      let targetZ = bz;
      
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
        size={0.065}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
