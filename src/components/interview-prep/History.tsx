'use client';

import React from 'react';
import { Answer } from '@/types';
import { getScoreLabel, getScoreColor } from '@/utils/feedback';
import { Clock, Trash2, Eye } from 'lucide-react';

interface HistoryProps {
  answers: Answer[];
  onViewAnswer: (answer: Answer) => void;
  onDeleteAnswer: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ answers, onViewAnswer, onDeleteAnswer }) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateAnswer = (answer: string, maxLength: number) => {
    if (answer.length <= maxLength) return answer;
    return answer.substring(0, maxLength) + '...';
  };

  if (answers.length === 0) {
    return (
      <div className="text-center py-12">
        <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No answers yet</h3>
        <p className="text-gray-600">Start practicing to see your answer history here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Answer History</h2>
        <span className="text-sm text-gray-600">
          {answers.length} {answers.length === 1 ? 'answer' : 'answers'}
        </span>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {answers.map((answer) => (
          <div key={answer.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-medium text-gray-500">
                    #{answer.questionId}
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                    {answer.category}
                  </span>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    answer.feedback.score >= 90 ? 'bg-green-100 text-green-800' :
                    answer.feedback.score >= 80 ? 'bg-blue-100 text-blue-800' :
                    answer.feedback.score >= 70 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {answer.feedback.score}/100
                  </span>
                </div>
                
                <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">
                  {answer.question}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                  {truncateAnswer(answer.answer, 150)}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatDate(answer.timestamp)}</span>
                  </div>
                  <span className="capitalize">
                    {getScoreLabel(answer.feedback.score)}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={() => onViewAnswer(answer)}
                  className="p-2 text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                  title="View details"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDeleteAnswer(answer.id)}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-10 rounded-lg transition-colors"
                  title="Delete answer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;