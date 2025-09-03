import { Answer, Feedback } from '../types';

const FILLER_WORDS = [
  'um', 'uh', 'like', 'you know', 'actually', 'basically', 'literally',
  'sort of', 'kind of', 'I mean', 'well', 'so', 'right'
];

const ACTION_VERBS = [
  'built', 'created', 'developed', 'designed', 'implemented', 'led',
  'managed', 'optimized', 'improved', 'launched', 'coordinated', 'achieved',
  'delivered', 'executed', 'facilitated', 'generated', 'increased', 'reduced',
  'streamlined', 'transformed', 'solved', 'analyzed', 'engineered', 'architected'
];

const STAR_KEYWORDS = {
  situation: ['situation', 'context', 'background', 'scenario', 'when', 'where'],
  task: ['task', 'goal', 'objective', 'responsibility', 'needed to', 'had to'],
  action: ['action', 'did', 'took', 'steps', 'approach', 'how', 'process'],
  result: ['result', 'outcome', 'impact', 'achieved', 'accomplished', 'learned']
};

export function analyzeAnswer(answer: string): Feedback {
  const lowerAnswer = answer.toLowerCase();
  
  // Check STAR method
  const starMethod = {
    situation: STAR_KEYWORDS.situation.some(keyword => lowerAnswer.includes(keyword)),
    task: STAR_KEYWORDS.task.some(keyword => lowerAnswer.includes(keyword)),
    action: STAR_KEYWORDS.action.some(keyword => lowerAnswer.includes(keyword)),
    result: STAR_KEYWORDS.result.some(keyword => lowerAnswer.includes(keyword))
  };

  // Count filler words
  const fillerWordsFound: string[] = [];
  FILLER_WORDS.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = lowerAnswer.match(regex);
    if (matches) {
      fillerWordsFound.push(...Array(matches.length).fill(word));
    }
  });

  // Count action verbs
  const actionVerbsFound: string[] = [];
  ACTION_VERBS.forEach(verb => {
    const regex = new RegExp(`\\b${verb}\\b`, 'gi');
    const matches = lowerAnswer.match(regex);
    if (matches) {
      actionVerbsFound.push(...Array(matches.length).fill(verb));
    }
  });

  // Calculate scores
  const starScore = (Object.values(starMethod).filter(Boolean).length / 4) * 100;
  const fillerScore = Math.max(0, 100 - (fillerWordsFound.length * 10));
  const actionScore = Math.min(100, actionVerbsFound.length * 15);
  
  const clarity = Math.round((starScore * 0.4 + fillerScore * 0.6));
  const structure = Math.round(starScore);
  const delivery = Math.round((actionScore * 0.7 + fillerScore * 0.3));
  
  const overallScore = Math.round((clarity * 0.4 + structure * 0.4 + delivery * 0.2));

  // Generate improvement tips
  const improvementTips: string[] = [];
  
  if (!starMethod.situation) {
    improvementTips.push("Start by describing the situation or context clearly.");
  }
  if (!starMethod.task) {
    improvementTips.push("Explain what your task or goal was in that situation.");
  }
  if (!starMethod.action) {
    improvementTips.push("Detail the specific actions you took to address the situation.");
  }
  if (!starMethod.result) {
    improvementTips.push("Conclude with the results and what you learned from the experience.");
  }
  if (fillerWordsFound.length > 5) {
    improvementTips.push("Try to reduce filler words for more confident delivery.");
  }
  if (actionVerbsFound.length < 3) {
    improvementTips.push("Use more action verbs to make your answer more dynamic and impactful.");
  }
  if (answer.length < 100) {
    improvementTips.push("Provide more detailed and comprehensive answers.");
  }
  if (answer.length > 1000) {
    improvementTips.push("Try to be more concise while maintaining key points.");
  }

  return {
    score: overallScore,
    clarity,
    structure,
    delivery,
    starMethod,
    fillerWords: {
      count: fillerWordsFound.length,
      words: fillerWordsFound
    },
    actionVerbs: {
      count: actionVerbsFound.length,
      verbs: actionVerbsFound
    },
    improvementTips
  };
}

export function getScoreLabel(score: number): string {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Good';
  if (score >= 70) return 'Needs Improvement';
  return 'Poor';
}

export function getScoreColor(score: number): string {
  if (score >= 90) return 'excellent';
  if (score >= 80) return 'good';
  if (score >= 70) return 'needs-improvement';
  return 'poor';
}