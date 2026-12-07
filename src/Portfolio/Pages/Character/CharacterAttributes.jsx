
const attributes = [
  "Attributes",
  "Weapons",
  "Artifacts",
  "Constellation",
  "Talents",
  "Profile",
];

function CharacterAttributes() {
  return (
    <nav className="character-attributes">
      {attributes.map((item) => (
        <div
          key={item}
          className={`character-nav-item ${
            item === "Attributes" ? "active" : ""
          }`}
        >
          <span className="character-nav-diamond">◆</span>
          <span>{item}</span>
        </div>
      ))}
    </nav>
  );
}

export default CharacterAttributes;
