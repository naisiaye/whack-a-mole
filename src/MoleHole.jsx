import { useGame } from "./GameContext";

const MoleHole = ({ index }) => {
  const { moleHole, handleMoleClick } = useGame();
  return index === moleHole ? (
    <li className="hole mole" onClick={handleMoleClick}></li>
  ) : (
    <li className="hole"></li>
  );
};

export default MoleHole;
