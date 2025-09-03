export interface Question {
  id: number;
  category: string;
  question: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
}

export interface Answer {
  id: string;
  questionId: number;
  question: string;
  category: string;
  answer: string;
  timestamp: Date;
  feedback: Feedback;
}

export interface Feedback {
  score: number;
  clarity: number;
  structure: number;
  delivery: number;
  starMethod: {
    situation: boolean;
    task: boolean;
    action: boolean;
    result: boolean;
  };
  fillerWords: {
    count: number;
    words: string[];
  };
  actionVerbs: {
    count: number;
    verbs: string[];
  };
  improvementTips: string[];
}

export interface Progress {
  totalAnswers: number;
  averageScore: number;
  categoryStats: {
    [category: string]: {
      count: number;
      averageScore: number;
    };
  };
  recentScores: number[];
}

export type TabType = 'practice' | 'history' | 'stats';