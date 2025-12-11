import HighScores from "./Highscores";
import { useGame } from "./GameContext";

const StartMenu = () => {
  const { playing } = useGame();
  return (
    <section id="menu" className="start">
      <h1>Whack A Mole</h1>
      <h2>Welcome to Whack A Mole!</h2>
      <p>You get a point for every mole you whack!</p>
      <button onClick={playing}>Play Now</button>
      <h2>High Scores:</h2>
      <HighScores />
    </section>
  );
};

export default StartMenu;
