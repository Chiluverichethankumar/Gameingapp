import React from 'react';
import { Play, Trophy, Info } from 'lucide-react';
import { Button } from './ui/button';

const MainMenu = ({ onStartGame, onViewLeaderboard }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-600 via-teal-500 to-cyan-400 flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-2xl">
        <div className="space-y-4">
          <h1 className="text-7xl font-bold text-white drop-shadow-2xl tracking-tight">
            Hit the Island
          </h1>
          <p className="text-xl text-teal-50 drop-shadow-lg">
            Aim your cannon and blast the moving islands!
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border-2 border-white/20 shadow-2xl">
          <div className="space-y-4">
            <div className="flex items-start gap-3 text-left text-white">
              <div className="bg-orange-500 rounded-full p-2 mt-1">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg">How to Play</h3>
                <p className="text-teal-50">Drag to aim, release to fire. Hit islands to score points. Combo hits for multipliers!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            onClick={onStartGame}
            size="lg"
            className="bg-orange-500 hover:bg-orange-600 text-white text-2xl py-8 px-12 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <Play className="w-8 h-8 mr-3" />
            Start Game
          </Button>
          <Button
            onClick={onViewLeaderboard}
            size="lg"
            variant="outline"
            className="bg-white/20 hover:bg-white/30 text-white border-2 border-white/40 text-xl py-6 px-10 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            <Trophy className="w-6 h-6 mr-2" />
            Leaderboard
          </Button>
        </div>

        <div className="text-teal-50 text-sm">
          Built with 💙 by Emergent AI
        </div>
      </div>
    </div>
  );
};

export default MainMenu;