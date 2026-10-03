"use client";

import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import Scene3D from "./Scene3D";

export default function ThreeBackground() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 60 }} 
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.25] : [1, 2]}
      >
        <Suspense fallback={null}>
          <Scene3D isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
