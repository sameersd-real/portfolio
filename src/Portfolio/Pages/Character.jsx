
import "./Character.css";

import CharacterInfo from "./Character/CharacterInfo";
import CharacterAttributes from "./Character/CharacterAttributes";
import CharacterDetails from "./Character/CharacterDetails";

function Character() {
  return (
    <main className="character-page">

      <CharacterInfo />

      <CharacterAttributes />

      <div className="character-showcase">
        {/* 3D mannequin will go here */}
      </div>

      <CharacterDetails />

    </main>
  );
}

export default Character;
