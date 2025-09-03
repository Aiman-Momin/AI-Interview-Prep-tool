import { Answer, Progress } from '../types';

const STORAGE_KEY = 'interview_prep_answers';

export function saveAnswer(answer: Answer): void {
  if (typeof window !== 'undefined') {
    const existingAnswers = getStoredAnswers();
    const updatedAnswers = [...existingAnswers, answer];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAnswers));
  }
}

export function getStoredAnswers(): Answer[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function getProgress(): Progress {
  if (typeof window === 'undefined') {
    return {
      totalAnswers: 0,
      averageScore: 0,
      categoryStats: {},
      recentScores: []
    };
  }

  const answers = getStoredAnswers();
  
  if (answers.length === 0) {
    return {
      totalAnswers: 0,
      averageScore: 0,
      categoryStats: {},
      recentScores: []
    };
  }

  const totalScore = answers.reduce((sum, answer) => sum + answer.feedback.score, 0);
  const averageScore = Math.round(totalScore / answers.length);

  const categoryStats: { [category: string]: { count: number; averageScore: number } } = {};
  
  answers.forEach(answer => {
    if (!categoryStats[answer.category]) {
      categoryStats[answer.category] = { count: 0, averageScore: 0 };
    }
    categoryStats[answer.category].count++;
  });

  Object.keys(categoryStats).forEach(category => {
    const categoryAnswers = answers.filter(a => a.category === category);
    const categoryTotalScore = categoryAnswers.reduce((sum, a) => sum + a.feedback.score, 0);
    categoryStats[category].averageScore = Math.round(categoryTotalScore / categoryAnswers.length);
  });

  const recentScores = answers
    .slice(-10)
    .reverse()
    .map(answer => answer.feedback.score);

  return {
    totalAnswers: answers.length,
    averageScore,
    categoryStats,
    recentScores
  };
}

export function clearStoredAnswers(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}