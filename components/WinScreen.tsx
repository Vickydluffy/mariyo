
import React from 'react';

interface WinScreenProps {
  score: number;
  onRestart: () => void;
}

const WinScreen: React.FC<WinScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="w-full h-full bg-black bg-opacity-80 flex flex-col items-center justify-center text-white">
      <h1 className="text-6xl font-extrabold mb-4 text-yellow-400" style={{ textShadow: '2px 2px #000' }}>YOU WIN!</h1>
      <p className="text-3xl mb-8">Final Score: {score}</p>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-green-500 text-white font-bold text-2xl rounded-lg border-4 border-white hover:bg-green-600 transition-transform transform hover:scale-105"
      >
        Play Again
      </button>
      <p className="mt-8 text-lg">Press Enter to restart</p>
    </div>
  );
};

export default WinScreen;
