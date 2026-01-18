import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Star } from 'lucide-react';

export const QuestionCard = ({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswer, 
  timeRemaining,
  isBonus 
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [question]);

  const handleAnswer = (index) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    setTimeout(() => {
      onAnswer(index);
    }, 500);
  };

  const getButtonVariant = (index) => {
    if (!isAnswered) return 'outline';
    if (index === question.correct) return 'default';
    if (index === selectedAnswer) return 'destructive';
    return 'outline';
  };

  const getButtonClassName = (index) => {
    let baseClass = 'w-full h-auto min-h-[60px] text-left justify-start text-base sm:text-lg font-medium transition-all';
    
    if (!isAnswered) {
      return `${baseClass} hover:scale-105 hover:shadow-md`;
    }
    
    if (index === question.correct) {
      return `${baseClass} bg-success hover:bg-success border-success text-success-foreground shadow-lg scale-105`;
    }
    
    if (index === selectedAnswer) {
      return `${baseClass} bg-destructive hover:bg-destructive border-destructive scale-95`;
    }
    
    return `${baseClass} opacity-50`;
  };

  return (
    <Card className={`shadow-soft animate-slide-up ${isBonus ? 'border-4 border-warning shadow-glow' : ''}`}>
      <CardContent className="pt-6 pb-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-sm font-semibold">
              Question {questionNumber}/{totalQuestions}
            </Badge>
            {isBonus && (
              <Badge className="bg-gradient-playful text-card font-semibold animate-pulse-glow">
                <Star className="w-3 h-3 mr-1" />
                BONUS
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Clock className={`w-4 h-4 ${timeRemaining <= 10 ? 'text-destructive' : 'text-muted-foreground'}`} />
            <span className={timeRemaining <= 10 ? 'text-destructive' : 'text-muted-foreground'}>
              {timeRemaining}s
            </span>
          </div>
        </div>

        <div className="mb-6">
          <Badge variant="outline" className="mb-3 text-xs">
            {question.category}
          </Badge>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground leading-tight">
            {question.question}
          </h2>
        </div>

        <div className="grid gap-3">
          {question.options.map((option, index) => (
            <Button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={isAnswered}
              variant={getButtonVariant(index)}
              className={getButtonClassName(index)}
            >
              <span className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="flex-1 text-left">{option}</span>
            </Button>
          ))}
        </div>

        {isBonus && !isAnswered && (
          <div className="mt-4 text-center">
            <p className="text-sm font-medium text-warning">
              🎁 Answer correctly for double points!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
