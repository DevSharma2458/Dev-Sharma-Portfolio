import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Computers = () => {
  const computer = useGLTF("/models/computers/scene.gltf");

  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor="black" />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />

      <primitive
        object={computer.scene}
        scale={0.75}
        position={[0, -3.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handle = (e) => setIsMobile(e.matches);

    setIsMobile(mq.matches);
    mq.addEventListener("change", handle);

    return () => mq.removeEventListener("change", handle);
  }, []);

  return (
    <>
      {/* DESKTOP — Canvas ALWAYS mounted */}
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          opacity: isMobile ? 0 : 1, // show/hide only
          pointerEvents: isMobile ? "none" : "auto",
          transition: "opacity 0.3s ease",
        }}
      >
        <Canvas
          frameloop="demand"
          shadows
          dpr={[1, 2]}
          camera={{ position: [20, 3, 5], fov: 25 }}
          gl={{ preserveDrawingBuffer: true }}
        >
          <Suspense fallback={<CanvasLoader />}>
            <OrbitControls
              enableZoom={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
            />
            <Computers />
          </Suspense>
          <Preload all />
        </Canvas>
      </div>

      {/* MOBILE — fallback image ALWAYS mounted */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: 0,
          width: "100%",
          opacity: isMobile ? 1 : 0,
          pointerEvents: "none",
          transition: "opacity 0.3s ease",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <img
          src="/fallback/computer-fallback.jpg"
          alt="mobile-hero"
          style={{
            width: "100%",
            objectFit: "contain",
          }}
        />
      </div>
    </>
  );
};

export default ComputersCanvas;
