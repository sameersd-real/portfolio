
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Wish from "./Pages/Wish";
import Events from "./Pages/Events";
import Handbook from "./Pages/Handbook";
import Inventory from "./Pages/Inventory";
import Character from "./Pages/Character";

import "./Portfolio.css";

function Portfolio() {
  return (
    <div className="portfolio">
      <main className="portfolio-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/wish" element={<Wish />} />
          <Route path="/handbook" element={<Handbook />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/character" element={<Character />} />
        </Routes>
      </main>
    </div>
  );
}

export default Portfolio;
