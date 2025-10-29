
export enum CardType {
  Desafio = 'Desafio',
  Oportunidade = 'Oportunidade',
  HistoriaECultura = 'História e Cultura',
}

export enum GamePhase {
  Start,
  PlayerTurn,
  RollingDice,
  ShowCard,
  Win,
}

export interface CardAction {
  text: string;
  effect: 'GAIN_COINS' | 'LOSE_COINS' | 'GAIN_IMPACT' | 'LOSE_IMPACT' | 'MOVE_TO' | 'MOVE_SPACES' | 'CHOICE';
  value: any;
}

export interface Card {
  id: string;
  type: CardType;
  title: string;
  text: string;
  options?: CardAction[];
  question?: string;
  answers?: CardAction[];
  correctAnswerIndex?: number;
  resultText?: string;
  resultAction?: Omit<CardAction, 'text'>;
}

export interface BoardSpace {
  name: string;
  cardType: CardType;
}

export interface PlayerState {
  position: number;
  coins: number;
  impact: number;
}
