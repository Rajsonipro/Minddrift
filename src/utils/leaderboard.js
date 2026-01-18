const LEADERBOARD_KEY = 'quiz_racer_leaderboard';

export const saveScore = (playerName, score, correctAnswers, timeTaken) => {
  const leaderboard = getLeaderboard();
  
  const newEntry = {
    id: Date.now(),
    playerName,
    score,
    correctAnswers,
    timeTaken,
    date: new Date().toISOString()
  };
  
  leaderboard.push(newEntry);
  leaderboard.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.timeTaken - b.timeTaken;
  });
  
  const top10 = leaderboard.slice(0, 10);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top10));
  
  return top10;
};

export const getLeaderboard = () => {
  const data = localStorage.getItem(LEADERBOARD_KEY);
  return data ? JSON.parse(data) : [];
};

export const clearLeaderboard = () => {
  localStorage.removeItem(LEADERBOARD_KEY);
};
