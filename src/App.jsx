
import { useCallback, useState } from "react";

import Starfield from "./components/Intro/Starfield";
import LaptopScene from "./components/Intro/LaptopScene";
import Portfolio from "./Portfolio/Portfolio";

import "./components/Intro/IntroTransition.css";

function App() {
  const [introFinished, setIntroFinished] = useState(false);

  const handleZoomComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  return (
    <>
      <Portfolio />

      {!introFinished && (
        <>
          <Starfield />
          <LaptopScene onZoomComplete={handleZoomComplete} />
        </>
      )}

      <div
        className={`intro-transition ${
          introFinished ? "active" : ""
        }`}
      />
    </>
  );
}

export default App;
