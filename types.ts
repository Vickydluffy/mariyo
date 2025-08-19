
export enum GameState {
  Start,
  Playing,
  GameOver,
  Win,
}

export interface Vector2D {
  x: number;
  y: number;
}

export interface GameObject {
  id: string;
  position: Vector2D;
  size: Vector2D;
}

export interface PlayerState extends GameObject {
  velocity: Vector2D;
  isGrounded: boolean;
  isInvincible: boolean;
}

export interface EnemyState extends GameObject {
  velocity: Vector2D;
  direction: -1 | 1;
}

export interface CoinState extends GameObject {}

export interface BlockState extends GameObject {
  isQuestionBlock?: boolean;
  hasBeenHit?: boolean;
}
