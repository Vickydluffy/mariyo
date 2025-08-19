
import React from 'react';
import { PlayerState } from '../types';

interface PlayerProps {
  player: PlayerState;
}

const Player: React.FC<PlayerProps> = ({ player }) => {
  if (!player.position) return null;

  return (
    <div
      className="absolute bg-red-600 border-2 border-red-900 rounded-t-md"
      style={{
        left: `${player.position.x}px`,
        top: `${player.position.y}px`,
        width: `${player.size.x}px`,
        height: `${player.size.y}px`,
        transition: 'left 0.05s linear, top 0.05s linear' // Smooth out movement slightly
      }}
    >
      {/* Mariyo's Face */}
      <div className="absolute top-1/4 left-1/4 w-3/4 h-1/2 flex items-center">
        <div className="w-1/4 h-1/2 bg-black rounded-full ml-1"></div>
        <div className="w-1/4 h-1/2 bg-black rounded-full ml-2"></div>
      </div>
      {/* Hat */}
      <div className="absolute -top-1 left-0 w-full h-1/3 bg-red-700 border-b-2 border-red-900 rounded-t-md"></div>
    </div>
  );
};

export default Player;
