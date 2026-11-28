
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Bounds,
  Environment
} from "@react-three/drei";

import LaptopModel from "./LaptopModel";

function LaptopScene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 5], fov: 45 }}
      style={{
        position: "absolute",
        inset: 0,
      }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={3}
      />

      <directionalLight
        position={[-5, 3, -5]}
        intensity={2}
      />

      {/* Environment reflections */}
      <Suspense fallback={null}>
        <Environment preset="studio" />

        <Bounds fit clip observe margin={1.3}>
          <LaptopModel />
        </Bounds>
      </Suspense>

      <OrbitControls makeDefault />
    </Canvas>
  );
}

export default LaptopScene;
