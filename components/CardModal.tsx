import React, { useState } from 'react';
import { Card, CardType, CardAction } from '../types';
import { COLORS } from '../constants';
import { playSound, SOUNDS } from '../audio';

interface CardModalProps {
  card: Card;
  onAction: (action: CardAction, index?: number) => void;
  onClose: () => void;
}

const getCardColors = (type: CardType) => {
  switch (type) {
    case CardType.Desafio:
      return { bg: COLORS.laranjaFa, text: 'text-white', border: 'border-yellow-300' };
    case CardType.Oportunidade:
      return { bg: COLORS.verdeSi, text: 'text-white', border: 'border-yellow-300' };
    case CardType.HistoriaECultura:
      return { bg: COLORS.azulMi, text: 'text-white', border: 'border-yellow-300' };
    default:
      return { bg: '#FFFFFF', text: 'text-black', border: 'border-gray-300' };
  }
};

export const CardModal: React.FC<CardModalProps> = ({ card, onAction, onClose }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [wasCorrect, setWasCorrect] = useState<boolean | null>(null);
  const colors = getCardColors(card.type);

  const handleAnswerClick = (action: CardAction, index: number) => {
    if (card.type !== CardType.HistoriaECultura || selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    const isCorrect = index === card.correctAnswerIndex;
    setWasCorrect(isCorrect);
    
    if (isCorrect) {
      playSound(SOUNDS.SUCCESS);
    } else {
      playSound(SOUNDS.FAILURE);
    }
    
    setTimeout(() => {
        if(isCorrect) {
            onAction(action, index);
        } else {
            onAction(card.answers![index], index);
        }
    }, 1500);
  };
  
  const renderCardContent = () => {
    switch(card.type) {
      case CardType.Desafio:
        return (
          <>
            <p className="font-tt-fors-regular text-lg mb-6">{card.text}</p>
            <div className="space-y-3">
              {card.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => onAction(option, index)}
                  className="w-full text-left bg-black bg-opacity-20 hover:bg-opacity-40 transition-colors duration-200 p-4 rounded-lg font-tt-fors-regular"
                >
                  {option.text}
                </button>
              ))}
            </div>
          </>
        );
      case CardType.Oportunidade:
        return (
          <>
            <p className="font-tt-fors-regular text-lg mb-4">{card.text}</p>
            <div className="bg-black bg-opacity-20 p-4 rounded-lg">
                <p className="font-tt-fors-black text-center text-yellow-300">{card.resultText}</p>
            </div>
            <button
                onClick={() => onAction(card.resultAction as CardAction)}
                className="w-full mt-6 text-black hover:opacity-90 transition-opacity duration-200 p-3 rounded-lg font-tt-fors-black text-xl"
                style={{ backgroundColor: COLORS.amareloSol }}
            >
                Continuar
            </button>
          </>
        );
      case CardType.HistoriaECultura:
        return (
           <>
            <p className="font-tt-fors-regular text-lg mb-6">{card.question}</p>
            <div className="space-y-3">
              {card.answers?.map((answer, index) => {
                let buttonClass = "w-full text-left bg-black bg-opacity-20 p-4 rounded-lg font-tt-fors-regular transition-all duration-300";
                if(selectedAnswer !== null) {
                    if(index === card.correctAnswerIndex) {
                        buttonClass += " bg-green-500 scale-105";
                    } else if (index === selectedAnswer) {
                        buttonClass += " bg-red-500";
                    }
                } else {
                    buttonClass += " hover:bg-opacity-40";
                }

                return (
                    <button
                      key={index}
                      onClick={() => handleAnswerClick(answer, index)}
                      disabled={selectedAnswer !== null}
                      className={buttonClass}
                    >
                      {answer.text}
                    </button>
                );
              })}
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div 
        className={`w-full max-w-lg rounded-2xl shadow-2xl p-8 ${colors.text} border-4 ${colors.border} transform animate-scale-in`}
        style={{ backgroundColor: colors.bg }}
      >
        <div className="text-center mb-4">
            <h2 className="font-tt-fors-black text-xl" style={{color: COLORS.amareloSol}}>{card.type}</h2>
            <h1 className="font-banana-super text-3xl md:text-4xl mt-1">{card.title}</h1>
        </div>
        {renderCardContent()}
      </div>
    </div>
  );
};