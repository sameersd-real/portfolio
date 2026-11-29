
import { useState } from "react";

import Navbar from "../components/Navigation/Navbar";

import Home from "./Pages/Home";
import Wish from "./Pages/Wish";
import Events from "./Pages/Events";
import Handbook from "./Pages/Handbook";
import Inventory from "./Pages/Inventory";
import Character from "./Pages/Character";

import "./Portfolio.css";

function Portfolio() {
  const [activePage, setActivePage] = useState("home");

  const renderPage = () => {
    switch (activePage) {
      case "home": return <Home />;
      case "wish": return <Wish />;
      case "events": return <Events />;
      case "handbook": return <Handbook />;
      case "inventory": return <Inventory />;
      case "character": return <Character />;
      default: return <Home />;
    }
  };

  return (
    <div className="portfolio">
      <Navbar
        onNavigate={setActivePage}
        onPaimonClick={() => setActivePage("home")}
      />

      <main className="portfolio-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default Portfolio;
