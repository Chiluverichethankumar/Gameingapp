import React, { useEffect, useState } from 'react';
import { ArrowLeft, Trophy, Medal, Award } from 'lucide-react';
import { Button } from './ui/button';
import { mockLeaderboard } from '../utils/mock';

const Leaderboard = ({ onBack }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLeaderboard(mockLeaderboard);
      setLoading(false);
    }, 500);
  }, []);

  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Award className="w-6 h-6 text-orange-600" />;
    return <span className="text-gray-500 font-bold">{rank}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-600 via-teal-500 to-cyan-400 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={onBack}
            variant="outline"
            className="bg-white/20 hover:bg-white/30 text-white border-white/40"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-2">Leaderboard</h1>
          <p className="text-teal-50 text-lg">Top players of all time</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20 shadow-2xl">
          {loading ? (
            <div className="text-center text-white py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
            </div>
          ) : (
            <div className="space-y-3">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry.id}
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-5 flex items-center justify-between hover:bg-white/30 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center">
                      {getRankIcon(index + 1)}
                    </div>
                    <div>
                      <div className="text-white font-bold text-lg">{entry.playerName}</div>
                      <div className="text-teal-100 text-sm">Level {entry.level}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold text-2xl">{entry.score.toLocaleString()}</div>
                    <div className="text-teal-100 text-sm">{entry.date}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;