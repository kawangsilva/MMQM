import React from 'react';
import { COLORS } from '../constants';

interface GameControlsProps {
  onRollDice: () => void;
  isRollingDisabled: boolean;
  diceResult: number | null;
  messages: string[];
}

const DiceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-2">
        <path fillRule="evenodd" d="M10.5 3.75a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25h3a2.25 2.25 0 0 0 2.25-2.25v-12a2.25 2.25 0 0 0-2.25-2.25h-3Zm-2.625 2.25c0-1.036.84-1.875 1.875-1.875h3c1.035 0 1.875.84 1.875 1.875v12c0 1.035-.84 1.875-1.875 1.875h-3c-1.035 0-1.875-.84-1.875-1.875v-12Z" clipRule="evenodd" />
    </svg>
);


export const GameControls: React.FC<GameControlsProps> = ({ onRollDice, isRollingDisabled, diceResult, messages }) => {
  return (
    <div className="flex flex-col items-center space-y-4 w-full">
      <div className="w-full flex justify-center items-center space-x-4">
        <button
          onClick={onRollDice}
          disabled={isRollingDisabled}
          className="flex items-center justify-center px-8 py-4 text-black font-tt-fors-black text-xl rounded-lg shadow-lg disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100 hover:opacity-90"
          style={{ backgroundColor: isRollingDisabled ? '' : COLORS.amareloSol }}
        >
          <DiceIcon/>
          Girar o Dado
        </button>
        {diceResult !== null && (
          <div className="text-6xl font-banana-super text-white animate-bounce">
            {diceResult}
          </div>
        )}
      </div>
      <div className="w-full h-32 bg-gray-900 p-3 rounded-lg border border-gray-700 overflow-y-auto">
        <ul className="text-gray-300 space-y-1">
          {messages.map((msg, index) => (
            <li key={index} className="font-tt-fors-regular text-sm animate-fade-in-up">
                <span style={{ color: COLORS.amareloSol }}>&gt;</span> {msg}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};