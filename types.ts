export interface Bidder {
  id: string;
  username: string;
  avatar: string;
  coins: number;
  rank: number;
  lastGift?: string;
}

export enum AuctionState {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED',
  SNIPE = 'SNIPE',
  ENDED = 'ENDED',
}

export interface AuctionConfig {
  initialTime: number; // in seconds
  snipeTime: number; // in seconds
  extendTimeAmount: number; // in seconds
}