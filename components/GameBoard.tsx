import React from 'react';
import { BoardSpace } from '../types';
import { COLORS } from '../constants';

interface GameBoardProps {
  spaces: BoardSpace[];
  playerPosition: number;
}

const getSpaceColor = (cardType: string) => {
  switch(cardType) {
    case 'Desafio': return `bg-[${COLORS.laranjaFa}] border-orange-300`;
    case 'Oportunidade': return `bg-[${COLORS.verdeSi}] border-green-300`;
    case 'História e Cultura': return `bg-[${COLORS.azulMi}] border-blue-300`;
    default: return 'bg-gray-500 border-gray-400';
  }
};

const MaestroPawn = () => (
    <div className="absolute -top-4 -right-2 transform transition-transform duration-500 ease-in-out z-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[${COLORS.amareloSol}] drop-shadow-lg">
            <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
        </svg>
    </div>
);

const CharacterPawn = ({ imageUrl, name }: { imageUrl: string; name: string }) => (
  <div className={`absolute bottom-0 transform transition-transform duration-500 ease-in-out z-10 ${name === 'Joaquim' ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'}`}>
    <img src={imageUrl} alt={name} className="w-16 h-16 rounded-full border-2 border-white object-cover shadow-lg" />
  </div>
);

export const GameBoard: React.FC<GameBoardProps> = ({ spaces, playerPosition }) => {
  return (
    <div className="w-full p-4 md:p-6 bg-black/20 backdrop-blur-sm rounded-2xl shadow-inner border border-gray-700">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {spaces.map((space, index) => (
          <div
            key={index}
            className={`relative p-4 h-36 rounded-lg shadow-md flex flex-col justify-end items-center text-center text-white border-2 transition-all duration-300 ${getSpaceColor(space.cardType)} ${playerPosition === index ? `ring-4 ring-[${COLORS.amareloSol}] ring-offset-2 ring-offset-gray-800` : ''}`}
          >
            {playerPosition === index && <MaestroPawn />}
            {space.name === 'Praça Cultural' && <CharacterPawn imageUrl="https://picsum.photos/seed/rafa/100" name="Rafa" />}
            {space.name === 'Escola de Música' && <CharacterPawn imageUrl="https://picsum.photos/seed/joaquim/100" name="Joaquim" />}
            <span className="font-tt-fors-black text-lg drop-shadow-md">{space.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};