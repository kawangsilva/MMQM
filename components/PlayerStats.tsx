import React from 'react';
import { PlayerState } from '../types';
import { MAX_IMPACT, COLORS } from '../constants';

interface PlayerStatsProps {
  playerState: PlayerState;
}

const MaestroIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
        <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
    </svg>
);

const CoinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8" style={{ color: COLORS.amareloSol }}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6.546l-1.007-.94a.75.75 0 1 0-1.036 1.083l2.25 2.125a.75.75 0 0 0 1.036 0l2.25-2.125a.75.75 0 1 0-1.036-1.083l-1.007.94V6Z" clipRule="evenodd" />
    </svg>
);

const ImpactIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-pink-400">
        <path d="M11.645 20.91a.75.75 0 0 1-1.29 0A12.75 12.75 0 0 0 3 10.222V9.75a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 .75.75v.472c0 3.38-2.164 6.32-5.355 7.688a.75.75 0 0 1-1.29 0l-.114-.23a12.75 12.75 0 0 0-1.296-2.611l-1.042-2.083-1.296-2.612a.75.75 0 0 1 1.29-.644l.214.428 1.043 2.085 1.295 2.611a12.75 12.75 0 0 0 3.018 4.025l.114.23Z" />
    </svg>
);


export const PlayerStats: React.FC<PlayerStatsProps> = ({ playerState }) => {
    const impactPercentage = (playerState.impact / MAX_IMPACT) * 100;

    return (
        <div className="bg-gray-800 bg-opacity-80 backdrop-blur-sm p-4 rounded-2xl shadow-lg w-full max-w-md mx-auto lg:mx-0 lg:max-w-xs text-white border border-gray-700">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-600">
                <MaestroIcon />
                <h2 className="text-2xl font-tt-fors-black text-center" style={{ color: COLORS.amareloSol }}>Maestro Status</h2>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between bg-gray-700/50 p-3 rounded-lg">
                    <div className="flex items-center space-x-3">
                       <CoinIcon />
                        <span className="font-tt-fors-regular text-lg">Moedas de Incentivo</span>
                    </div>
                    <span className="text-3xl font-tt-fors-black" style={{ color: COLORS.amareloSol }}>{playerState.coins}</span>
                </div>

                <div className="bg-gray-700/50 p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                           <ImpactIcon />
                            <span className="font-tt-fors-regular text-lg">Impacto Cultural</span>
                        </div>
                        <span className="text-3xl font-tt-fors-black text-pink-400">{playerState.impact} / {MAX_IMPACT}</span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-4">
                        <div
                            className="bg-pink-500 h-4 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${impactPercentage}%`, backgroundColor: COLORS.rosaLa }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};