
import { useCallback, useState } from "react";
import { BrowserRouter } from "react-router-dom";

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
    <BrowserRouter>
      <>
        {introFinished && <Portfolio />}


        {!introFinished && (
          <>
            <Starfield />
            <LaptopScene onZoomComplete={handleZoomComplete} />
          </>
        )}

        {introFinished && <Navbar />}

        <div
          className={`intro-transition ${
            introFinished ? "active" : ""
          }`}
        />

      </>
    </BrowserRouter>
  );
}

export default App;
