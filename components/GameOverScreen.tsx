
import React from 'react';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="w-full h-full bg-black bg-opacity-80 flex flex-col items-center justify-center text-white">
      <h1 className="text-6xl font-extrabold mb-4 text-red-500" style={{ textShadow: '2px 2px #fff' }}>GAME OVER</h1>
      <p className="text-3xl mb-8">Final Score: {score}</p>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-blue-500 text-white font-bold text-2xl rounded-lg border-4 border-white hover:bg-blue-600 transition-transform transform hover:scale-105"
      >
        Try Again
      </button>
       <p className="mt-8 text-lg">Press Enter to restart</p>
    </div>
  );
};

export default GameOverScreen;
