
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Inventory.css";
import inventoryItems from "../Data/inventoryItems";


const categories = [
  {
    id: "weapons",
    label: "Weapons",
    icon: "/assets/inventory/categories/weapons.png",
  },
  {
    id: "artifacts",
    label: "Artifacts",
    icon: "/assets/inventory/categories/artifacts.png",
  },
  {
    id: "gadgets",
    label: "Gadgets",
    icon: "/assets/inventory/categories/gadgets.png",
  },
  {
    id: "precious",
    label: "Precious Items",
    icon: "/assets/inventory/categories/precious.png",
  },
];



function Inventory() {
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("weapons");
  const [selectedItem, setSelectedItem] = useState(null);
  const [sortBy, setSortBy] = useState("recent");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        navigate("/");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigate]);

  const visibleItems = inventoryItems
    .filter((item) => item.category === activeCategory)
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      return (b.order ?? 0) - (a.order ?? 0);
    });

  const activeLabel = categories.find(
    (category) => category.id === activeCategory
  )?.label;

  function changeCategory(id) {
    setActiveCategory(id);
    setSelectedItem(null);
  }

  return (
    <main className="genshin-inventory">
      <div className="inventory-scene-overlay" />

      {/* Top category navigation */}
      <header className="gi-topbar">
        <div className="gi-category-title">
          <span>{activeLabel}</span>
        </div>

        <nav className="gi-category-tabs" aria-label="Inventory categories">
          {categories.map(({ id, label, icon }) => (
            <button
              key={id}
              className={`gi-tab ${
                activeCategory === id ? "active" : ""
              }`}
              onClick={() => changeCategory(id)}
              title={label}
              aria-label={label}
            >
              <img src={icon} alt="" />
            </button>
          ))}
        </nav>

        <div className="gi-capacity">
          Inventory <span>{inventoryItems.length}/2000</span>
        </div>
      </header>

      {/* Main inventory */}
      <section className="gi-main">
        {/* Item grid */}
        <div className="gi-grid-panel">
          <div className="gi-items-grid">
            {visibleItems.length > 0 ? (
              visibleItems.map((item) => (
                <button
                  key={item.id}
                  className={`gi-item rarity-${item.rarity ?? 1} ${
                    selectedItem?.id === item.id ? "selected" : ""
                  }`}
                  onClick={() => setSelectedItem(item)}
                >
                  <img src={item.image} alt={item.name} />

                  {item.quantity > 1 && (
                    <span className="gi-quantity">
                      {item.quantity}
                    </span>
                  )}

                  {item.level && (
                    <span className="gi-level">
                      Lv. {item.level}
                    </span>
                  )}
                </button>
              ))
            ) : (
              <div className="gi-empty">
                <span className="gi-empty-symbol">404</span>
                <span>Your collection is empty</span>
              </div>
            )}
          </div>
        </div>

        {/* Selected item details */}
        <aside className="gi-details">
          {selectedItem ? (
            <>
              <div
                className={`gi-item-art rarity-${selectedItem.rarity ?? 1}`}
              >
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                />
              </div>

              <div className="gi-item-info">
                <span className="gi-item-type">
                  {selectedItem.type}
                </span>

                <h1>{selectedItem.name}</h1>

                <div className="gi-stars">
                  {"★".repeat(selectedItem.rarity ?? 1)}
                </div>

                {selectedItem.level && (
                  <div className="gi-item-level">
                    Level {selectedItem.level}
                  </div>
                )}

                <div className="gi-detail-divider" />

                <p>{selectedItem.description}</p>
              </div>
            </>
          ) : (
            <div className="gi-no-selection">
              <span className="gi-empty-symbol"></span>
              <span>Select an item</span>
            </div>
          )}
        </aside>
      </section>

      {/* Bottom controls */}
      <footer className="gi-bottom-bar">
        <div className="gi-bottom-left">
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            aria-label="Sort items"
          >
            <option value="recent">Recently acquired</option>
            <option value="name">Name</option>
          </select>
        </div>

        <div className="gi-bottom-right">
          <span>{visibleItems.length} Items</span>

          <button
            className="gi-close-button"
            onClick={() => navigate("/")}
          >
            <span className="gi-control-hint">ESC</span>
            <span>Close</span>
          </button>
        </div>
      </footer>
    </main>
  );
}

export default Inventory;
