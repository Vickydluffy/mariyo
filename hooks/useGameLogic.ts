
import { useState, useEffect, useRef, useCallback } from 'react';
import { PlayerState, EnemyState, CoinState, BlockState, Vector2D } from '../types';
import { LEVEL_LAYOUT, GRID_SIZE, GRAVITY, MAX_FALL_SPEED, PLAYER_SPEED, JUMP_FORCE, ENEMY_SPEED } from '../constants';

interface GameInput {
  left: boolean;
  right: boolean;
  jump: boolean;
}

export const useGameLogic = (onGameOver: (score: number) => void, onWin: (score: number) => void) => {
  const [player, setPlayer] = useState<PlayerState>({} as PlayerState);
  const [enemies, setEnemies] = useState<EnemyState[]>([]);
  const [coins, setCoins] = useState<CoinState[]>([]);
  const [blocks, setBlocks] = useState<BlockState[]>([]);
  const [score, setScore] = useState(0);

  const gameInput = useRef<GameInput>({ left: false, right: false, jump: false });
  const gameLoopRef = useRef<number>();

  const resetGame = useCallback(() => {
    let initialPlayerPos: Vector2D = { x: 0, y: 0 };
    const newEnemies: EnemyState[] = [];
    const newCoins: CoinState[] = [];
    const newBlocks: BlockState[] = [];

    LEVEL_LAYOUT.forEach((row, y) => {
      row.split('').forEach((char, x) => {
        const position = { x: x * GRID_SIZE, y: y * GRID_SIZE };
        const size = { x: GRID_SIZE, y: GRID_SIZE };
        const id = `obj_${x}_${y}`;

        if (char === '=') {
          newBlocks.push({ id, position, size });
        } else if (char === '?') {
          newBlocks.push({ id, position, size, isQuestionBlock: true });
        } else if (char === 'E') {
          newEnemies.push({ id, position, size, velocity: { x: ENEMY_SPEED, y: 0 }, direction: 1 });
        } else if (char === 'C') {
          newCoins.push({ id, position, size });
        }
      });
    });

    // A bit of a hack to find a safe starting spot, assuming the last row is ground
    initialPlayerPos = { x: 2 * GRID_SIZE, y: (LEVEL_LAYOUT.length - 3) * GRID_SIZE };

    setPlayer({
      id: 'player',
      position: initialPlayerPos,
      size: { x: GRID_SIZE * 0.8, y: GRID_SIZE * 0.95 },
      velocity: { x: 0, y: 0 },
      isGrounded: false,
      isInvincible: false
    });
    setEnemies(newEnemies);
    setCoins(newCoins);
    setBlocks(newBlocks);
    setScore(0);
  }, []);
  
  useEffect(() => {
    resetGame();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkCollision = (objA: {position: Vector2D, size: Vector2D}, objB: {position: Vector2D, size: Vector2D}) => {
    return (
      objA.position.x < objB.position.x + objB.size.x &&
      objA.position.x + objA.size.x > objB.position.x &&
      objA.position.y < objB.position.y + objB.size.y &&
      objA.position.y + objA.size.y > objB.position.y
    );
  };
  
  const gameLoop = useCallback(() => {
    if(!player.id) return;

    // Update Player
    setPlayer(p => {
      let newVel = { ...p.velocity };
      let newPos = { ...p.position };
      let isGrounded = false;

      // Horizontal movement
      if (gameInput.current.left) newVel.x = -PLAYER_SPEED;
      else if (gameInput.current.right) newVel.x = PLAYER_SPEED;
      else newVel.x = 0;
      
      newPos.x += newVel.x;

      // Horizontal collision with blocks
      for (const block of blocks) {
        if (checkCollision({ position: newPos, size: p.size }, block)) {
            newPos.x = p.position.x; // Revert x position
            newVel.x = 0;
            break;
        }
      }

      // Vertical movement & gravity
      if (gameInput.current.jump && p.isGrounded) {
        newVel.y = JUMP_FORCE;
      }
      newVel.y += GRAVITY;
      if (newVel.y > MAX_FALL_SPEED) newVel.y = MAX_FALL_SPEED;
      
      newPos.y += newVel.y;
      
      // Vertical collision with blocks
      for (const block of blocks) {
        if (checkCollision({ position: newPos, size: p.size }, block)) {
            if (newVel.y > 0) { // Moving down
                newPos.y = block.position.y - p.size.y;
                isGrounded = true;
            } else { // Moving up
                newPos.y = block.position.y + block.size.y;
            }
            newVel.y = 0;
            break;
        }
      }

      // Check if out of bounds
      if (newPos.y > LEVEL_LAYOUT.length * GRID_SIZE) {
        onGameOver(score);
        return p;
      }
      if (newPos.x < 0) newPos.x = 0;
      if (newPos.x + p.size.x > LEVEL_LAYOUT[0].length * GRID_SIZE) {
        newPos.x = LEVEL_LAYOUT[0].length * GRID_SIZE - p.size.x;
      }


      return { ...p, position: newPos, velocity: newVel, isGrounded };
    });

    // Update Enemies
    setEnemies(prevEnemies => prevEnemies.map(enemy => {
        let newPos = { x: enemy.position.x + enemy.velocity.x, y: enemy.position.y };
        let newVel = { ...enemy.velocity };
        let newDir = enemy.direction;

        let turnAround = false;
        for (const block of blocks) {
            if (checkCollision({ position: newPos, size: enemy.size }, block)) {
                turnAround = true;
                break;
            }
        }
        
        // Check for edges
        const edgeCheckPos = { x: newPos.x + (newDir * GRID_SIZE), y: newPos.y + GRID_SIZE };
        let groundAhead = false;
        for (const block of blocks) {
           if (checkCollision({position: edgeCheckPos, size: {x:1, y:1}}, block)) {
               groundAhead = true;
               break;
           }
        }
        if(!groundAhead) turnAround = true;

        if (turnAround) {
            newDir *= -1;
            newVel.x = ENEMY_SPEED * newDir;
            newPos.x = enemy.position.x;
        }

        return { ...enemy, position: newPos, velocity: newVel, direction: newDir };
    }));


    // Player-Enemy Collision
    setPlayer(p => {
      if (p.isInvincible) return p;
      for (const enemy of enemies) {
        if (checkCollision(p, enemy)) {
          // Stomped on enemy
          if (p.velocity.y > 0 && p.position.y + p.size.y < enemy.position.y + enemy.size.y/2) {
            setEnemies(e => e.filter(e => e.id !== enemy.id));
            setScore(s => s + 100);
            return { ...p, velocity: { ...p.velocity, y: JUMP_FORCE / 2 }}; // small bounce
          } else { // Player got hit
            onGameOver(score);
          }
        }
      }
      return p;
    });

    // Player-Coin Collision
    const collectedCoinIds = new Set<string>();
    for (const coin of coins) {
      if (checkCollision(player, coin)) {
        collectedCoinIds.add(coin.id);
        setScore(s => s + 50);
      }
    }
    if (collectedCoinIds.size > 0) {
      const newCoins = coins.filter(c => !collectedCoinIds.has(c.id));
      setCoins(newCoins);
      if (newCoins.length === 0) {
        onWin(score + 50 * collectedCoinIds.size);
      }
    }


    gameLoopRef.current = requestAnimationFrame(gameLoop);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [player, enemies, coins, blocks, score, onGameOver, onWin]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'a' || e.key === 'ArrowLeft') gameInput.current.left = true;
      if (e.key === 'd' || e.key === 'ArrowRight') gameInput.current.right = true;
      if (e.key === ' ' || e.key === 'w' || e.key === 'ArrowUp') gameInput.current.jump = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'a' || e.key === 'ArrowLeft') gameInput.current.left = false;
      if (e.key === 'd' || e.key === 'ArrowRight') gameInput.current.right = false;
      if (e.key === ' ' || e.key === 'w' || e.key === 'ArrowUp') gameInput.current.jump = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameLoop]);

  return { player, enemies, coins, blocks, score };
};
