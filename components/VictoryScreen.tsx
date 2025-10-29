import React from 'react';
import { COLORS } from '../constants';

interface VictoryScreenProps {
  onRestart: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({ onRestart }) => {
  return (
    <div 
        className="fixed inset-0 flex flex-col items-center justify-center p-6 text-center text-white z-50 animate-fade-in"
        style={{ backgroundColor: COLORS.verdeSi }}
    >
      <div className="bg-black bg-opacity-30 p-8 rounded-2xl shadow-2xl max-w-2xl">
        <h1 className="font-banana-super text-4xl md:text-6xl mb-4" style={{ color: COLORS.amareloSol }}>
          Parabéns, Maestro!
        </h1>
        <p className="font-tt-fors-regular text-lg md:text-xl mb-8">
          Você atingiu 10 pontos de Impacto Cultural! Sua dedicação provou que as filarmônicas são mais que grupos musicais - são instrumentos de mudança social, capazes de educar, inspirar e transformar comunidades inteiras.
        </p>
        <button
          onClick={onRestart}
          className="px-8 py-4 text-black font-tt-fors-black text-xl rounded-lg shadow-lg hover:opacity-90 transition-transform transform hover:scale-105"
          style={{ backgroundColor: COLORS.amareloSol }}
        >
          Jogar Novamente
        </button>
      </div>
    </div>
  );
};