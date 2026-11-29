
import { useCallback, useState } from "react";

import Starfield from "./components/Intro/Starfield";
import LaptopScene from "./components/Intro/LaptopScene";
import Portfolio from "./Portfolio/Portfolio";
import Navbar from "./components/Navigation/Navbar";


import "./components/Intro/IntroTransition.css";

function App() {
  const [introFinished, setIntroFinished] = useState(false);

  const handleZoomComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  return (
    <>
      <Portfolio />

      {/* {!introFinished && (
        <>
          <Starfield />
          <LaptopScene onZoomComplete={handleZoomComplete} />
        </>
      )}   */}

      {/* {introFinished && ( */}
        <Navbar
          onPaimonClick={() => console.log("Open Paimon Menu")}
          onNavigate={(id) => console.log("Navigate to:", id)}
        />
      {/* )} */}

      <div
        className={`intro-transition ${
          introFinished ? "active" : ""
        }`}
      />
    </>
  );
}

export default App;
