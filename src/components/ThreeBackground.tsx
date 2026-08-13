"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Scene3D from "./Scene3D";

export default function ThreeBackground() {
  return (
    <div 
      style={{
        width: "100vw",
        height: "100vh",
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none"
      }}
      className="opacity-100"
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} shadows>
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </Canvas>
    </div>
  );
}
