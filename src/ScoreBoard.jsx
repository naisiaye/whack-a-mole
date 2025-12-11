import { useGame } from "./GameContext";

const ScoreBoard = () => {
  const { handleRestart, score, timer } = useGame();
  return (
    <>
      <h1>Whack a Mole</h1>
      <section id="score-board">
        <p className="score">Score: {score}</p>
        <p className="timer">Timer: {timer}</p>
        <button id="restart-button" onClick={handleRestart}>
          Restart
        </button>
      </section>
    </>
  );
};

export default ScoreBoard;
