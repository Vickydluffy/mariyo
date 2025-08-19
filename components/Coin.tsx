
import React from 'react';
import { CoinState } from '../types';

interface CoinProps {
  coin: CoinState;
}

const Coin: React.FC<CoinProps> = ({ coin }) => {
  return (
    <div
      className="absolute rounded-full bg-yellow-400 border-2 border-yellow-600 flex items-center justify-center font-bold text-yellow-800"
      style={{
        left: `${coin.position.x + coin.size.x * 0.15}px`,
        top: `${coin.position.y + coin.size.y * 0.15}px`,
        width: `${coin.size.x * 0.7}px`,
        height: `${coin.size.y * 0.7}px`,
      }}
    >
      $
    </div>
  );
};

export default Coin;
