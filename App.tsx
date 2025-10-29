import React, { useState, useEffect, useCallback } from 'react';
import { GameBoard } from './components/GameBoard';
import { PlayerStats } from './components/PlayerStats';
import { CardModal } from './components/CardModal';
import { GameControls } from './components/GameControls';
import { VictoryScreen } from './components/VictoryScreen';
import { PlayerState, GamePhase, Card, CardType, CardAction } from './types';
import {
  BOARD_SPACES,
  CHALLENGE_CARDS,
  OPPORTUNITY_CARDS,
  HISTORY_CARDS,
  INITIAL_PLAYER_STATE,
  MAX_IMPACT,
  COLORS,
} from './constants';
import { playSound, SOUNDS } from './audio';

const App: React.FC = () => {
  const [playerState, setPlayerState] = useState<PlayerState>(INITIAL_PLAYER_STATE);
  const [gamePhase, setGamePhase] = useState<GamePhase>(GamePhase.Start);
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [diceResult, setDiceResult] = useState<number | null>(null);
  const [messages, setMessages] = useState<string[]>(['Bem-vindo ao "Muito Mais que Música"! Gire o dado para começar.']);

  const addMessage = useCallback((message: string) => {
    setMessages(prev => [message, ...prev.slice(0, 4)]);
  }, []);

  const handleRestart = () => {
    setPlayerState(INITIAL_PLAYER_STATE);
    setGamePhase(GamePhase.PlayerTurn);
    setCurrentCard(null);
    setDiceResult(null);
    setMessages(['Jogo reiniciado! Boa sorte, Maestro!']);
  };

  useEffect(() => {
    if (gamePhase === GamePhase.Start) {
        setGamePhase(GamePhase.PlayerTurn);
    }
    if (playerState.impact >= MAX_IMPACT && gamePhase !== GamePhase.Win) {
      playSound(SOUNDS.WIN);
      setGamePhase(GamePhase.Win);
      addMessage('VITÓRIA! Você alcançou o impacto máximo!');
    }
  }, [playerState.impact, gamePhase, addMessage]);

  const drawCard = (cardType: CardType) => {
    let deck: Card[] = [];
    switch (cardType) {
      case CardType.Desafio:
        deck = CHALLENGE_CARDS;
        break;
      case CardType.Oportunidade:
        deck = OPPORTUNITY_CARDS;
        break;
      case CardType.HistoriaECultura:
        deck = HISTORY_CARDS;
        break;
    }
    const randomIndex = Math.floor(Math.random() * deck.length);
    const card = deck[randomIndex];
    playSound(SOUNDS.CARD_DRAW);
    setCurrentCard(card);
    setGamePhase(GamePhase.ShowCard);
    addMessage(`Você tirou uma carta de ${card.type}: "${card.title}"`);
  };

  const handleRollDice = () => {
    if (gamePhase !== GamePhase.PlayerTurn) return;
    
    playSound(SOUNDS.DICE_ROLL);
    setGamePhase(GamePhase.RollingDice);
    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceResult(roll);
    addMessage(`Você tirou ${roll} no dado!`);

    setTimeout(() => {
      const newPosition = (playerState.position + roll) % BOARD_SPACES.length;
      setPlayerState(prev => ({ ...prev, position: newPosition }));
      
      const space = BOARD_SPACES[newPosition];
      addMessage(`Você avançou para: ${space.name}.`);
      
      setTimeout(() => {
        drawCard(space.cardType);
        setDiceResult(null);
      }, 1000);
    }, 1000);
  };

  const handleCardAction = (action: CardAction) => {
    let newState = { ...playerState };
    let message = '';
    let isSuccess = false;
    let isFailure = false;

    const applyEffects = (effects: any) => {
        if (effects.gainCoins) {
            newState.coins += effects.gainCoins;
            message += ` Ganhou ${effects.gainCoins} moedas.`;
            isSuccess = true;
        }
        if (effects.loseCoins) {
            newState.coins = Math.max(0, newState.coins - effects.loseCoins);
            message += ` Perdeu ${effects.loseCoins} moedas.`;
            isFailure = true;
        }
        if (effects.gainImpact) {
            newState.impact = Math.min(MAX_IMPACT, newState.impact + effects.gainImpact);
            message += ` Ganhou ${effects.gainImpact} pontos de impacto.`;
            isSuccess = true;
        }
        if (effects.loseImpact) {
            newState.impact = Math.max(0, newState.impact - effects.loseImpact);
            message += ` Perdeu ${effects.loseImpact} pontos de impacto.`;
            isFailure = true;
        }
        if (effects.moveSpaces) {
            newState.position = (newState.position + effects.moveSpaces) % BOARD_SPACES.length;
            message += ` Avançou ${effects.moveSpaces} casas.`;
        }
    }

    switch (action.effect) {
      case 'GAIN_COINS':
        newState.coins += action.value;
        message = `Você ganhou ${action.value} moedas!`;
        isSuccess = true;
        break;
      case 'LOSE_COINS':
        newState.coins = Math.max(0, newState.coins - action.value);
        message = `Você perdeu ${action.value} moedas.`;
        isFailure = true;
        break;
      case 'GAIN_IMPACT':
        newState.impact = Math.min(MAX_IMPACT, newState.impact + action.value);
        message = `Impacto cultural aumentou em ${action.value}!`;
        isSuccess = true;
        break;
      case 'LOSE_IMPACT':
        newState.impact = Math.max(0, newState.impact - action.value);
        message = `Impacto cultural diminuiu em ${action.value}.`;
        isFailure = true;
        break;
      case 'MOVE_TO':
        const targetIndex = BOARD_SPACES.findIndex(s => s.name === action.value);
        if (targetIndex !== -1) {
          newState.position = targetIndex;
          message = `Você se moveu para ${action.value}.`;
        }
        break;
       case 'CHOICE':
        message = action.text || 'Você tomou uma decisão.';
        applyEffects(action.value);
        break;
    }
    
    if (isSuccess && !isFailure) {
      playSound(SOUNDS.SUCCESS);
    } else if (isFailure) {
      playSound(SOUNDS.FAILURE);
    }

    addMessage(message);
    setPlayerState(newState);
    setCurrentCard(null);
    setGamePhase(GamePhase.PlayerTurn);
  };

  return (
    <div className="min-h-screen text-white p-4 lg:p-8 flex flex-col items-center justify-center font-tt-fors-regular bg-gradient-to-br from-[#083a2c] to-[#108160]">
      <style>{`
        @keyframes fade-in { 0% { opacity: 0; } 100% { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.5s ease-in-out; }
        @keyframes scale-in { 0% { opacity: 0; transform: scale(0.9); } 100% { opacity: 1; transform: scale(1); } }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        @keyframes fade-in-up { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
      `}</style>
      
      {gamePhase === GamePhase.Win && <VictoryScreen onRestart={handleRestart} />}
      {currentCard && <CardModal card={currentCard} onAction={handleCardAction} onClose={() => {}} />}
      
      <header className="text-center mb-6">
        <h1 className="font-banana-super text-4xl md:text-5xl" style={{color: COLORS.amareloSol}}>MUITO<span style={{color: COLORS.rosaLa}}>+</span>QUE MÚSICA</h1>
        <p className="font-tt-fors-regular text-gray-300">O Som que Transforma</p>
      </header>
      
      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <GameBoard spaces={BOARD_SPACES} playerPosition={playerState.position} />
        </div>
        <div className="flex flex-col space-y-6">
            <PlayerStats playerState={playerState} />
            <GameControls 
                onRollDice={handleRollDice}
                isRollingDisabled={gamePhase !== GamePhase.PlayerTurn}
                diceResult={diceResult}
                messages={messages}
            />
        </div>
      </main>

      <footer className="text-center text-gray-500 mt-8 text-sm">
        <p>Um jogo educativo sobre o poder da música na transformação social.</p>
      </footer>
    </div>
  );
};

export default App;