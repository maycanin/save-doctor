import { useState } from "react";
import { GameStart } from "./GameStart";
import { GamePlay } from "./GamePlay";
import { GameEnd } from "./GameEnd";

type GameState = 'start' | 'playing' | 'end';

export const SalveOMedico = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [finalScore, setFinalScore] = useState(0);

  const handleStartGame = () => {
    setGameState('playing');
  };

  const handleGameEnd = (score: number) => {
    setFinalScore(score);
    setGameState('end');
  };

  const handleRestart = () => {
    setFinalScore(0);
    setGameState('start');
  };

  switch (gameState) {
    case 'start':
      return <GameStart onStart={handleStartGame} />;
    case 'playing':
      return <GamePlay onGameEnd={handleGameEnd} />;
    case 'end':
      return <GameEnd score={finalScore} onRestart={handleRestart} />;
    default:
      return <GameStart onStart={handleStartGame} />;
  }
};