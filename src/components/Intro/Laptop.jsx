
import { useRef, useEffect } from "react";
import gsap from "gsap";
import "./Laptop.css";

function Laptop() {
  const cameraRef = useRef(null);
  const laptopRef = useRef(null);
  const screenRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.to(laptopRef.current, {
      rotationY: 180,
      duration: 2,
      ease: "power2.inOut",
    })
    .to(screenRef.current, {
      boxShadow: "0 0 100px 50px white",
      duration: 1,
    })
    .to(cameraRef.current, {
      scale: 8,
      duration: 2,
      ease: "power2.in",
    });

    return () => tl.kill();
  }, []);

  return (
    <div ref={cameraRef} className="laptop-container">
      <div ref={laptopRef} className="laptop">
        <div className="laptop-screen">
          <div className="screen-back"></div>
          <div ref={screenRef} className="screen-front"></div>
        </div>

        <div className="laptop-base"></div>
      </div>
    </div>
  );
}

export default Laptop;
