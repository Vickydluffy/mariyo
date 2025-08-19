
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="w-full h-full bg-[#5c94fc] flex flex-col items-center justify-center text-white">
      <h1 className="text-6xl font-extrabold mb-4" style={{ textShadow: '4px 4px #000' }}>React Super Mariyo</h1>
      <p className="text-2xl mb-8">A Platformer Adventure</p>
      <button
        onClick={onStart}
        className="px-8 py-4 bg-green-500 text-white font-bold text-2xl rounded-lg border-4 border-white hover:bg-green-600 transition-transform transform hover:scale-105"
      >
        Start Game
      </button>
      <div className="mt-8 text-lg text-center">
        <p><span className="font-bold">Controls:</span></p>
        <p>Move: <span className="font-bold">A/D</span> or <span className="font-bold">Arrow Keys</span></p>
        <p>Jump: <span className="font-bold">Spacebar</span> or <span className="font-bold">W / Up Arrow</span></p>
      </div>
    </div>
  );
};

export default StartScreen;
