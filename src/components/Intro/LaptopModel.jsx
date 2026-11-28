
import { useLayoutEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";

function LaptopModel({ onZoomComplete }) {
  const { scene } = useGLTF("/models/laptop.glb");

  const laptopRef = useRef();
  const { camera } = useThree();

  useLayoutEffect(() => {
    const laptop = laptopRef.current;
    const screen = scene.getObjectByName("Screen");

    laptop.rotation.y = Math.PI;

    screen.material.color.set("#050505");
    screen.material.emissive.set("#ffffff");
    screen.material.emissiveIntensity = 0;

    const initialZoom = camera.zoom;

    const tl = gsap.timeline();

    tl.to(laptop.rotation, {
      y: 0,
      duration: 3,
      ease: "power2.inOut",
    });

    tl.to(screen.material.color, {
      r: 1,
      g: 1,
      b: 1,
      duration: 1,
      ease: "power2.out",
    });

    tl.to(screen.material, {
      emissiveIntensity: 2,
      duration: 1,
      ease: "power2.out",
    }, "<");

    tl.to(laptop.position, {
      y: laptop.position.y - 0.1,
      duration: 0.5,
      ease: "power2.in",
    }, "<");
    
    tl.to(camera, {
      fov: camera.fov * 0.10,
      duration: 0.5,
      ease: "power2.in",
      onUpdate: () => camera.updateProjectionMatrix(),
    }, "<");

    // Notify the app when the zoom finishes.
    tl.call(() => onZoomComplete?.());

    return () => {
      tl.kill();
      camera.zoom = initialZoom;
      camera.updateProjectionMatrix();
    };
  }, [camera, scene, onZoomComplete]);

  return (
    <group ref={laptopRef}>
      <primitive object={scene} />
    </group>
  );
}

export default LaptopModel;

useGLTF.preload("/models/laptop.glb");
