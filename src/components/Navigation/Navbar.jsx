
import "./Navbar.css";

const navigationItems = [
  {
    id: "events",
    label: "Events",
    icon: "/assets/icons/navigation/events.webp",
  },
  {
    id: "wish",
    label: "Wish",
    icon: "/assets/icons/navigation/wish.webp",
  },
  {
    id: "handbook",
    label: "Adventurer's Handbook",
    icon: "/assets/icons/navigation/handbook.webp",
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: "/assets/icons/navigation/inventory.webp",
  },
  {
    id: "character",
    label: "Character",
    icon: "/assets/icons/navigation/character.png",
  },
];

function Navbar({ onPaimonClick, onNavigate }) {
  return (
    <nav className="game-navbar">

      {/* Paimon Menu */}
      <button
        className="paimon-menu-button"
        onClick={onPaimonClick}
        aria-label="Open Paimon Menu"
      >
        <img
          src="/assets/icons/navigation/paimon-menu.png"
          alt=""
        />
      </button>

      {/* PC Quick Access */}
      <div className="quick-access">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            className="quick-access-button"
            onClick={() => onNavigate?.(item.id)}
            aria-label={item.label}
            title={item.label}
          >
            <img src={item.icon} alt="" />

            <span className="nav-tooltip">
              {item.label}
            </span>
          </button>
        ))}
      </div>

    </nav>
  );
}

export default Navbar;
