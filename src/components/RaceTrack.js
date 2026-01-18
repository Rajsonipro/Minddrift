import React from 'react';
import { Flag, Gift } from 'lucide-react';

export const RaceTrack = ({ progress, checkpoints, currentCheckpoint }) => {
  // Calculate percentage position for each checkpoint based on its value
  // If max checkpoint is 12, then: 3 = 25%, 6 = 50%, 9 = 75%, 12 = 100%
  const getCheckpointPercent = (checkpoint) => {
    const maxCheckpoint = Math.max(...checkpoints);
    return (checkpoint / maxCheckpoint) * 100;
  };

  return (
    <div className="w-full bg-card rounded-xl shadow-soft p-6 mb-6 overflow-x-auto">
      <div className="relative h-48" style={{ minWidth: '1200px' }}>
        {/* Background track */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-muted via-muted to-muted rounded-full overflow-hidden shadow-md">
          <div 
            className="h-full bg-gradient-playful transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Checkpoints positioned at their actual percentages */}
        {checkpoints.map((checkpoint, index) => {
          const checkpointPercent = getCheckpointPercent(checkpoint);
          const isReached = index < currentCheckpoint;
          
          return (
            <div
              key={index}
              className="absolute flex flex-col items-center"
              style={{ 
                left: `${checkpointPercent}%`,
                transform: 'translateX(-50%)',
                top: '12px'
              }}
            >
              {index < checkpoints.length - 1 ? (
                <div className={`
                  w-16 h-16 rounded-full flex items-center justify-center
                  ${isReached ? 'bg-gradient-cool shadow-blue-glow scale-110' : 'bg-muted'}
                  transition-all duration-300 border-4 border-card
                `}>
                  <Gift className={`w-8 h-8 ${isReached ? 'text-card' : 'text-muted-foreground'}`} />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-playful flex items-center justify-center shadow-glow border-4 border-card scale-110">
                  <Flag className="w-10 h-10 text-card" />
                </div>
              )}
              <span className="text-sm font-bold text-foreground mt-4 whitespace-nowrap bg-muted px-3 py-2 rounded-lg">
                {index < checkpoints.length - 1 ? `Check ${index + 1}` : 'FINISH'}
              </span>
            </div>
          );
        })}

        {/* Car */}
        <div
          className="absolute -bottom-6 transition-all duration-300 ease-out"
          style={{ left: `calc(${progress}% - 28px)` }}
        >
          <div className="text-7xl drop-shadow-xl animate-bounce">
            🏎️
          </div>
        </div>
      </div>
    </div>
  );
};
