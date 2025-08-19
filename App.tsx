
import React, { useState, useCallback, useEffect } from 'react';
import GameScreen from './components/GameScreen';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import WinScreen from './components/WinScreen';
import { GameState } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [score, setScore] = useState(0);

  const handleStartGame = useCallback(() => {
    setScore(0);
    setGameState(GameState.Playing);
  }, []);

  const handleGameOver = useCallback((finalScore: number) => {
    setScore(finalScore);
    setGameState(GameState.GameOver);
  }, []);

  const handleWin = useCallback((finalScore: number) => {
    setScore(finalScore);
    setGameState(GameState.Win);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState === GameState.Start && e.key === 'Enter') {
        handleStartGame();
      }
      if ((gameState === GameState.GameOver || gameState === GameState.Win) && e.key === 'Enter') {
        handleStartGame();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameState, handleStartGame]);


  return (
    <div className="bg-[#5c94fc] w-screen h-screen flex items-center justify-center font-mono select-none overflow-hidden">
      <div className="relative w-[800px] h-[600px] bg-black overflow-hidden shadow-2xl border-4 border-gray-800">
        {gameState === GameState.Start && <StartScreen onStart={handleStartGame} />}
        {gameState === GameState.Playing && <GameScreen onGameOver={handleGameOver} onWin={handleWin} />}
        {gameState === GameState.GameOver && <GameOverScreen score={score} onRestart={handleStartGame} />}
        {gameState === GameState.Win && <WinScreen score={score} onRestart={handleStartGame} />}
      </div>
    </div>
  );
};

export default App;
