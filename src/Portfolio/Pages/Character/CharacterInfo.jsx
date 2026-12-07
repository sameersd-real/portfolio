
function CharacterInfo() {
  return (
    <div className="character-info">
      <div className="character-element">


        <img  className="element-symbol"  src="/assets/icons/Vision.png"  alt="Element"
          style={{ width: "60px", height: "60px", objectFit: "contain", scale:2 }}/>

      </div>
      <div className="character-info-title">
        Sameer <span>/</span> Profile
      </div>
    </div>
  );
}

export default CharacterInfo;
