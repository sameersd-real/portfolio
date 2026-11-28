
import { useLayoutEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";

function LaptopModel() {
  const { scene } = useGLTF("/models/laptop.glb");

  const laptopRef = useRef();
  const { camera } = useThree();

  useLayoutEffect(() => {
    const laptop = laptopRef.current;

    // Initial state: laptop already visible,
    // with its backside facing the viewer.
    laptop.rotation.y = Math.PI;

    const initialZoom = camera.zoom;

    const tl = gsap.timeline();

    // Spin the laptop 180 degrees.
    tl.to(laptop.rotation, {
      y: 0,
      duration: 3,
      ease: "power2.inOut",
    });

    // Zoom into the screen.
    tl.to(camera, {
      zoom: initialZoom * 4,
      duration: 2,
      ease: "power2.in",
      onUpdate: () => camera.updateProjectionMatrix(),
    });

    return () => {
      tl.kill();
      camera.zoom = initialZoom;
      camera.updateProjectionMatrix();
    };
  }, [camera]);

  return (
    <group ref={laptopRef}>
      <primitive object={scene} />
    </group>
  );
}

export default LaptopModel;
useGLTF.preload("/models/laptop.glb");