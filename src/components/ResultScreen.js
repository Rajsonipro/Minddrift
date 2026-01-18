import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Clock, CheckCircle, Star, RotateCw, Trash2 } from 'lucide-react';
import { getLeaderboard, clearLeaderboard } from '../utils/leaderboard';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export const ResultScreen = ({ playerName, score, correctAnswers, timeTaken, onRestart }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [playerRank, setPlayerRank] = useState(null);

  useEffect(() => {
    const board = getLeaderboard();
    setLeaderboard(board);
    
    const rank = board.findIndex(entry => 
      entry.playerName === playerName && 
      entry.score === score && 
      Math.abs(new Date(entry.date).getTime() - Date.now()) < 5000
    );
    
    if (rank !== -1) {
      setPlayerRank(rank + 1);
    }
  }, [playerName, score]);

  const handleClearLeaderboard = () => {
    if (window.confirm('Are you sure you want to clear the entire leaderboard? This cannot be undone.')) {
      clearLeaderboard();
      setLeaderboard([]);
      toast.success('Leaderboard cleared!');
    }
  };

  const getRankEmoji = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getPerformanceMessage = () => {
    if (score >= 100) return { text: 'Outstanding!', color: 'text-warning' };
    if (score >= 70) return { text: 'Great Job!', color: 'text-success' };
    if (score >= 40) return { text: 'Good Effort!', color: 'text-secondary' };
    return { text: 'Keep Practicing!', color: 'text-primary' };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="min-h-screen bg-gradient-sky p-4 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <Card className="shadow-soft animate-bounce-in mb-6">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-playful rounded-full mb-4 shadow-glow mx-auto">
              <Trophy className="w-12 h-12 text-card" />
            </div>
            <CardTitle className="text-4xl sm:text-5xl font-bold text-foreground mb-2 font-['Fredoka']">
              Race Complete!
            </CardTitle>
            <p className={`text-2xl font-semibold ${performance.color}`}>
              {performance.text}
            </p>
            {playerRank && (
              <Badge className="mt-3 text-lg py-2 px-4 bg-gradient-cool">
                <Star className="w-4 h-4 mr-2" />
                You ranked {getRankEmoji(playerRank)}
              </Badge>
            )}
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 text-center border-2 border-primary/20">
                <div className="text-4xl font-bold text-primary mb-2">{score}</div>
                <div className="text-sm text-muted-foreground font-medium">Total Score</div>
              </div>
              
              <div className="bg-gradient-to-br from-success/10 to-success/5 rounded-xl p-6 text-center border-2 border-success/20">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="w-6 h-6 text-success mr-2" />
                  <span className="text-4xl font-bold text-success">{correctAnswers}</span>
                </div>
                <div className="text-sm text-muted-foreground font-medium">Correct Answers</div>
              </div>
              
              <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl p-6 text-center border-2 border-secondary/20">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-6 h-6 text-secondary mr-2" />
                  <span className="text-4xl font-bold text-secondary">{timeTaken}s</span>
                </div>
                <div className="text-sm text-muted-foreground font-medium">Time Taken</div>
              </div>
            </div>

            <Button 
              onClick={onRestart}
              className="w-full h-14 text-lg font-semibold bg-gradient-playful hover:opacity-90 transition-opacity shadow-glow"
              size="lg"
            >
              <RotateCw className="w-5 h-5 mr-2" />
              Race Again!
            </Button>
          </CardContent>
        </Card>

        {leaderboard.length > 0 && (
          <Card className="shadow-soft animate-slide-up">
            <CardHeader>
              <div className="flex flex-row items-center justify-between gap-4">
                <CardTitle className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-primary" />
                  Leaderboard
                </CardTitle>
                <Button
                  onClick={handleClearLeaderboard}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {leaderboard.map((entry, index) => (
                  <div
                    key={entry.id}
                    className={`
                      flex items-center justify-between p-4 rounded-lg transition-all
                      ${entry.playerName === playerName && entry.score === score && Math.abs(new Date(entry.date).getTime() - Date.now()) < 5000
                        ? 'bg-primary/10 border-2 border-primary shadow-md scale-105'
                        : 'bg-muted/30 border border-border hover:bg-muted/50'
                      }
                    `}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`
                        text-2xl font-bold w-10 h-10 rounded-full flex items-center justify-center
                        ${index < 3 ? 'bg-gradient-playful text-card shadow-glow' : 'bg-muted text-foreground'}
                      `}>
                        {getRankEmoji(index + 1)}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-foreground">{entry.playerName}</div>
                        <div className="text-sm text-muted-foreground">
                          {entry.correctAnswers} correct · {entry.timeTaken}s
                        </div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {entry.score}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
