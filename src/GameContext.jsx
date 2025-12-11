import { createContext, useState, useContext, useEffect } from "react";

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(15);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highScores, setHighScores] = useState([]);
  const [moleHole, setMoleHole] = useState(1);
  const numHoles = 9;

  const playing = () => setIsPlaying(!isPlaying);

  const recordHighScore = (currentScore) =>
    setHighScores([...highScores, currentScore].sort((a, b) => b - a));

  useEffect(() => {
    if (timer <= 0) return;
    const time = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(time);
  }, [timer]);

  const handleRestart = () => {
    playing();
    setTimer(15);
    setScore(0);
    recordHighScore(score);
    randomMoleHole();
  };

  const randomMoleHole = () => {
    let randomHole;
    do {
      randomHole = Math.floor(Math.random() * numHoles);
    } while (randomHole === moleHole);
    setMoleHole(randomHole);
  };

  const handleMoleClick = () => {
    if (timer <= 0) return;
    setScore((prev) => prev + 1);
    randomMoleHole();
  };

  const value = {
    score,
    timer,
    isPlaying,
    highScores,
    moleHole,
    numHoles,
    playing,
    handleMoleClick,
    handleRestart,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("Can only use GameProvider on select components");
  }
  return context;
};
