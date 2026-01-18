import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Play, Volume2, VolumeX } from 'lucide-react';

export const WelcomeScreen = ({ onStart, onToggleMute, isMuted }) => {
  const [playerName, setPlayerName] = useState('');

  const handleStart = () => {
    if (playerName.trim()) {
      onStart(playerName.trim());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-sky flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-32 h-32 bg-secondary/20 rounded-full blur-xl animate-pulse delay-300"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-accent/20 rounded-full blur-xl animate-pulse delay-700"></div>
      </div>

      <Card className="w-full max-w-md shadow-soft animate-bounce-in relative z-10">
        <CardContent className="pt-8 pb-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-playful rounded-full mb-4 shadow-glow">
              <Trophy className="w-10 h-10 text-card" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2 font-['Fredoka']">
              Quiz Racer
            </h1>
            <p className="text-muted-foreground text-lg">
              Race to the finish line!
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-muted/50 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">60 seconds to answer questions</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span className="text-foreground">Reach checkpoints for bonus questions</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-foreground">More correct answers = faster car!</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground block">
                Enter your name
              </label>
              <Input
                type="text"
                placeholder="Your name here..."
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleStart()}
                className="text-lg h-12"
                maxLength={20}
              />
            </div>

            <Button
              onClick={handleStart}
              disabled={!playerName.trim()}
              className="w-full h-14 text-lg font-semibold bg-gradient-playful hover:opacity-90 transition-opacity shadow-glow"
              size="lg"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Racing!
            </Button>

            <Button
              onClick={onToggleMute}
              variant="outline"
              className="w-full"
              size="lg"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-5 h-5 mr-2" />
                  Sound Off
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5 mr-2" />
                  Sound On
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
