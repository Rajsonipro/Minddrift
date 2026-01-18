import React, { useState, useEffect, useCallback } from 'react';
import { QuestionCard } from './QuestionCard';
import { RaceTrack } from './RaceTrack';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';
import { getRandomQuestions, getBonusQuestion, refreshQuestionPool } from '../data/questions';
import { soundManager } from '../utils/soundManager';
import { toast } from 'sonner';
import { RefreshCw } from 'lucide-react';

const GAME_DURATION = 60;
const CHECKPOINTS = [3, 6, 9];
const QUESTIONS_PER_CHECKPOINT = 3;

export const GameScreen = ({ playerName, onGameEnd, onToggleMute, isMuted }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(GAME_DURATION);
  const [usedQuestionIds, setUsedQuestionIds] = useState([]);
  const [currentCheckpointIndex, setCurrentCheckpointIndex] = useState(-1);
  const [isShowingBonus, setIsShowingBonus] = useState(false);
  const [bonusQuestion, setBonusQuestion] = useState(null);

  const endGame = useCallback(() => {
    soundManager.stopBackgroundMusic();
    onGameEnd({
      score,
      correctAnswers,
      timeTaken: GAME_DURATION - timeRemaining
    });
  }, [score, correctAnswers, timeRemaining, onGameEnd]);

  const handleRefreshQuestions = () => {
    // This resets the used questions, allowing them to appear again
    const newQuestions = refreshQuestionPool([]);
    setQuestions(newQuestions);
    setUsedQuestionIds(newQuestions.map(q => q.id));
    setCurrentQuestionIndex(0);
    toast.success('Questions refreshed! Fresh questions loaded.');
  };

  useEffect(() => {
    const initialQuestions = getRandomQuestions(15, []);
    setQuestions(initialQuestions);
    setUsedQuestionIds(initialQuestions.map(q => q.id));
    soundManager.startBackgroundMusic();
  }, []);

  useEffect(() => {
    if (timeRemaining <= 0) {
      endGame();
      return;
    }

    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, endGame]);

  const checkForCheckpoint = (answeredCount) => {
    const checkpointIndex = CHECKPOINTS.findIndex(cp => cp === answeredCount);
    
    if (checkpointIndex !== -1 && checkpointIndex > currentCheckpointIndex) {
      setCurrentCheckpointIndex(checkpointIndex);
      soundManager.playCheckpoint();
      
      const bonus = getBonusQuestion(usedQuestionIds);
      if (bonus) {
        setBonusQuestion(bonus);
        setIsShowingBonus(true);
        setUsedQuestionIds(prev => [...prev, bonus.id]);
        toast.success('🎁 Checkpoint Reached! Bonus Question!', {
          description: 'Answer correctly for double points!'
        });
      }
      return true;
    }
    return false;
  };

  const handleAnswer = (selectedIndex) => {
    const currentQuestion = isShowingBonus ? bonusQuestion : questions[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuestion.correct;
    const points = isShowingBonus ? (isCorrect ? 20 : 0) : (isCorrect ? 10 : 0);

    if (isCorrect) {
      soundManager.playCorrect();
      setScore(prev => prev + points);
      setCorrectAnswers(prev => prev + 1);
      toast.success(isShowingBonus ? '🎉 Bonus Correct! +20 points!' : '✓ Correct! +10 points');
    } else {
      soundManager.playWrong();
      toast.error(isShowingBonus ? '✗ Bonus Incorrect!' : '✗ Incorrect!');
    }

    if (isShowingBonus) {
      setIsShowingBonus(false);
      setBonusQuestion(null);
      
      const nextIndex = currentQuestionIndex + 1;
      // Load more questions if needed
      if (nextIndex >= questions.length) {
        const newQuestions = getRandomQuestions(5, usedQuestionIds);
        setQuestions(prev => [...prev, ...newQuestions]);
        setUsedQuestionIds(prev => [...prev, ...newQuestions.map(q => q.id)]);
      }
      setCurrentQuestionIndex(nextIndex);
      return;
    }

    const nextIndex = currentQuestionIndex + 1;
    const totalAnswered = nextIndex;
    
    // Load more questions BEFORE checking checkpoint
    if (nextIndex >= questions.length) {
      const newQuestions = getRandomQuestions(5, usedQuestionIds);
      setQuestions(prev => [...prev, ...newQuestions]);
      setUsedQuestionIds(prev => [...prev, ...newQuestions.map(q => q.id)]);
    }
    
    const hitCheckpoint = checkForCheckpoint(totalAnswered);
    
    if (!hitCheckpoint) {
      setCurrentQuestionIndex(nextIndex);
    }
  };

  const progress = Math.min(((correctAnswers / 12) * 100), 100);
  const currentQuestion = isShowingBonus ? bonusQuestion : questions[currentQuestionIndex];

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-sky flex items-center justify-center">
        <div className="text-2xl font-bold text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-sky p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-['Fredoka']">
              {playerName}
            </h2>
            <p className="text-lg font-semibold text-secondary">Score: {score}</p>
          </div>
          <Button
            onClick={onToggleMute}
            variant="outline"
            size="icon"
            className="w-12 h-12"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </Button>
        </div>

        <RaceTrack 
          progress={progress} 
          checkpoints={[...CHECKPOINTS, 12]}
          currentCheckpoint={currentCheckpointIndex + 1}
        />

        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
          timeRemaining={timeRemaining}
          isBonus={isShowingBonus}
        />

        <div className="mt-6 flex gap-4 justify-center flex-wrap">
          <div className="bg-card rounded-lg px-6 py-3 shadow-soft">
            <div className="text-sm text-muted-foreground">Correct</div>
            <div className="text-2xl font-bold text-success">{correctAnswers}</div>
          </div>
          <div className="bg-card rounded-lg px-6 py-3 shadow-soft">
            <div className="text-sm text-muted-foreground">Progress</div>
            <div className="text-2xl font-bold text-primary">{Math.round(progress)}%</div>
          </div>
          <Button
            onClick={handleRefreshQuestions}
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-card hover:bg-secondary/10"
            title="Refresh questions - brings back questions you've already seen"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh Questions
          </Button>
        </div>
      </div>
    </div>
  );
};
