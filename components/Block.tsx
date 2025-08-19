
import React from 'react';
import { BlockState } from '../types';

interface BlockProps {
  block: BlockState;
}

const Block: React.FC<BlockProps> = ({ block }) => {
  const baseClasses = "absolute border-2 border-black";
  
  if (block.isQuestionBlock) {
    return (
      <div
        className={`${baseClasses} bg-yellow-500 flex items-center justify-center text-2xl font-bold text-white`}
        style={{
          left: `${block.position.x}px`,
          top: `${block.position.y}px`,
          width: `${block.size.x}px`,
          height: `${block.size.y}px`,
        }}
      >
        ?
      </div>
    );
  }

  return (
    <div
      className={`${baseClasses} bg-orange-900`}
      style={{
        left: `${block.position.x}px`,
        top: `${block.position.y}px`,
        width: `${block.size.x}px`,
        height: `${block.size.y}px`,
      }}
    >
        <div className="absolute top-1 left-1 w-1/4 h-1/4 bg-orange-700"></div>
        <div className="absolute bottom-1 right-1 w-1/4 h-1/4 bg-orange-700"></div>
    </div>
  );
};

export default Block;
