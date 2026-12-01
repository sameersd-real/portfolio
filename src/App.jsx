
import { useCallback, useState } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";

import Starfield from "./components/Intro/Starfield";
import LaptopScene from "./components/Intro/LaptopScene";
import Portfolio from "./Portfolio/Portfolio";
import Navbar from "./components/Navigation/Navbar";

import "./components/Intro/IntroTransition.css";

function AppContent() {
  const [introFinished, setIntroFinished] = useState(false);
  const location = useLocation();

  const handleZoomComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  const isHome = location.pathname === "/";

  return (
    <>
      {introFinished && <Portfolio />}

      {!introFinished && (
        <>
          <Starfield />
          <LaptopScene onZoomComplete={handleZoomComplete} />
        </>
      )}

      {introFinished && isHome && <Navbar />}

      <div className={`intro-transition ${introFinished ? "active" : ""}`} />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
