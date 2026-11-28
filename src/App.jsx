
import { useCallback, useState } from "react";
import Starfield from "./components/Intro/Starfield";
import LaptopScene from "./components/Intro/LaptopScene";
import "./components/Intro/IntroTransition.css";

function App() {
  const [isWhite, setIsWhite] = useState(false);

  const handleZoomComplete = useCallback(() => {
    setIsWhite(true);
  }, []);

  return (
    <>
      <Starfield />

      <LaptopScene onZoomComplete={handleZoomComplete} />

      <div
        className={`intro-transition ${isWhite ? "active" : ""}`}
      />
    </>
  );
}

export default App;
