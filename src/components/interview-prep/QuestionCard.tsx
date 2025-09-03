'use client';

import React from 'react';
import { Question } from '@/types';

interface QuestionCardProps {
  question: Question;
  onNewQuestion: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onNewQuestion }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-500">#{question.id}</span>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(question.difficulty)}`}>
            {question.difficulty}
          </span>
        </div>
        <button
          onClick={onNewQuestion}
          className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors"
        >
          New Question
        </button>
      </div>
      
      <div className="mb-4">
        <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
          {question.category}
        </span>
      </div>
      
      <h2 className="text-lg font-semibold text-gray-900 mb-4 leading-relaxed">
        {question.question}
      </h2>
      
      <div className="flex flex-wrap gap-2">
        {question.tags.map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;