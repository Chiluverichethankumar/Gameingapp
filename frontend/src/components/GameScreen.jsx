import React, { useState } from 'react';
import GameCanvas from './GameCanvas';
import { Home, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';

const GameScreen = ({ onBackToMenu }) => {
  const [level, setLevel] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [levelComplete, setLevelComplete] = useState(false);

  const handleScoreUpdate = (score) => {
    setTotalScore(score);
  };

  const handleGameOver = (finalScore) => {
    setTotalScore(finalScore);
    setGameOver(true);
  };

  const handleLevelComplete = (levelScore) => {
    setTotalScore(levelScore);
    setLevelComplete(true);
  };

  const handleNextLevel = () => {
    setLevel(prev => prev + 1);
    setLevelComplete(false);
  };

  const handleRestart = () => {
    setLevel(1);
    setTotalScore(0);
    setGameOver(false);
    setLevelComplete(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-500 to-teal-600 flex flex-col items-center justify-center p-8">
      <div className="mb-6 flex items-center justify-between w-full max-w-[1000px]">
        <div className="text-white">
          <h2 className="text-3xl font-bold">Level {level}</h2>
          <p className="text-teal-100">Total Score: {totalScore}</p>
        </div>
        <Button
          onClick={onBackToMenu}
          variant="outline"
          className="bg-white/20 hover:bg-white/30 text-white border-white/40"
        >
          <Home className="w-5 h-5 mr-2" />
          Menu
        </Button>
      </div>

      <GameCanvas
        onScoreUpdate={handleScoreUpdate}
        onGameOver={handleGameOver}
        onLevelComplete={handleLevelComplete}
        level={level}
      />

      {levelComplete && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-10 shadow-2xl text-center space-y-6 max-w-md mx-4">
            <h2 className="text-4xl font-bold text-teal-600">Level Complete! 🎉</h2>
            <p className="text-2xl text-gray-700">Score: {totalScore}</p>
            <div className="flex gap-4">
              <Button
                onClick={handleNextLevel}
                className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-6 text-lg"
              >
                Next Level
              </Button>
              <Button
                onClick={onBackToMenu}
                variant="outline"
                className="flex-1 py-6 text-lg"
              >
                Menu
              </Button>
            </div>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-10 shadow-2xl text-center space-y-6 max-w-md mx-4">
            <h2 className="text-4xl font-bold text-orange-600">Game Over!</h2>
            <p className="text-2xl text-gray-700">Final Score: {totalScore}</p>
            <p className="text-lg text-gray-600">Level Reached: {level}</p>
            <div className="flex gap-4">
              <Button
                onClick={handleRestart}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Restart
              </Button>
              <Button
                onClick={onBackToMenu}
                variant="outline"
                className="flex-1 py-6 text-lg"
              >
                Menu
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameScreen;