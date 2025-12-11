import StartMenu from "./StartMenu";
import ScoreBoard from "./ScoreBoard";
import GameBoard from "./GameBoard";
import { useGame } from "./GameContext";

export default function App() {
  const { isPlaying } = useGame();
  return !isPlaying ? (
    <>
      <StartMenu />
    </>
  ) : (
    <>
      <ScoreBoard />
      <GameBoard />
    </>
  );
}
