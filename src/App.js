import React, { useState, useCallback } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { GameScreen } from './components/GameScreen';
import { ResultScreen } from './components/ResultScreen';
import { Toaster } from '@/components/ui/sonner';
import { soundManager } from './utils/soundManager';
import { saveScore } from './utils/leaderboard';

function App() {
  const [gameState, setGameState] = useState('welcome');
  const [playerName, setPlayerName] = useState('');
  const [gameResults, setGameResults] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  const handleStartGame = useCallback((name) => {
    setPlayerName(name);
    setGameState('playing');
    soundManager.playClick();
  }, []);

  const handleGameEnd = useCallback((results) => {
    saveScore(playerName, results.score, results.correctAnswers, results.timeTaken);
    setGameResults(results);
    setGameState('results');
  }, [playerName]);

  const handleRestart = useCallback(() => {
    setGameState('welcome');
    setPlayerName('');
    setGameResults(null);
    soundManager.playClick();
  }, []);

  const handleToggleMute = useCallback(() => {
    const newMutedState = soundManager.toggleMute();
    setIsMuted(newMutedState);
    soundManager.playClick();
  }, []);

  return (
    <>
      {gameState === 'welcome' && (
        <WelcomeScreen 
          onStart={handleStartGame}
          onToggleMute={handleToggleMute}
          isMuted={isMuted}
        />
      )}
      
      {gameState === 'playing' && (
        <GameScreen 
          playerName={playerName}
          onGameEnd={handleGameEnd}
          onToggleMute={handleToggleMute}
          isMuted={isMuted}
        />
      )}
      
      {gameState === 'results' && gameResults && (
        <ResultScreen 
          playerName={playerName}
          score={gameResults.score}
          correctAnswers={gameResults.correctAnswers}
          timeTaken={gameResults.timeTaken}
          onRestart={handleRestart}
        />
      )}
      
      <Toaster position="top-center" richColors />
    </>
  );
}

export default App;
