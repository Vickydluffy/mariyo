
import React from 'react';
import Player from './Player';
import Enemy from './Enemy';
import Coin from './Coin';
import Block from './Block';
import { useGameLogic } from '../hooks/useGameLogic';
import { LEVEL_LAYOUT, GRID_SIZE } from '../constants';

interface GameScreenProps {
  onGameOver: (score: number) => void;
  onWin: (score: number) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ onGameOver, onWin }) => {
  const { player, enemies, coins, blocks, score } = useGameLogic(onGameOver, onWin);
  
  const screenWidth = LEVEL_LAYOUT[0].length * GRID_SIZE;
  const screenHeight = LEVEL_LAYOUT.length * GRID_SIZE;

  // Calculate camera position to follow player
  const cameraX = Math.max(0, Math.min(player.position?.x - 400, screenWidth - 800));
  
  return (
    <div className="w-full h-full bg-[#5c94fc] overflow-hidden relative">
      <div
        className="absolute"
        style={{
          width: `${screenWidth}px`,
          height: `${screenHeight}px`,
          transform: `translateX(-${cameraX}px)`,
          transition: 'transform 0.2s linear',
        }}
      >
        {blocks.map(block => <Block key={block.id} block={block} />)}
        {coins.map(coin => <Coin key={coin.id} coin={coin} />)}
        {enemies.map(enemy => <Enemy key={enemy.id} enemy={enemy} />)}
        {player.id && <Player player={player} />}
      </div>
      <div className="absolute top-2 left-2 text-white text-2xl font-bold p-2 bg-black bg-opacity-50 rounded">
        SCORE: {score}
      </div>
      <div className="absolute top-2 right-2 text-white text-2xl font-bold p-2 bg-black bg-opacity-50 rounded">
        COINS: {coins.length}
      </div>
    </div>
  );
};

export default GameScreen;
