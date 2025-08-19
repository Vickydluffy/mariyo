
import React from 'react';
import { EnemyState } from '../types';

interface EnemyProps {
  enemy: EnemyState;
}

const Enemy: React.FC<EnemyProps> = ({ enemy }) => {
  return (
    <div
      className="absolute bg-yellow-900 border-2 border-black rounded-t-lg"
      style={{
        left: `${enemy.position.x}px`,
        top: `${enemy.position.y}px`,
        width: `${enemy.size.x}px`,
        height: `${enemy.size.y}px`,
      }}
    >
      {/* Eyes */}
      <div className="absolute top-1/3 w-full flex justify-around">
        <div className="w-1/4 h-4 bg-white border-2 border-black rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-black rounded-full"></div>
        </div>
         <div className="w-1/4 h-4 bg-white border-2 border-black rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-black rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Enemy;
