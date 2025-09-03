'use client';

import React from 'react';
import { Feedback } from '@/types';
import { getScoreLabel, getScoreColor } from '@/utils/feedback';
import { CheckCircle, XCircle, TrendingUp, AlertCircle, Target, Zap } from 'lucide-react';

interface FeedbackDisplayProps {
  feedback: Feedback;
}

const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ feedback }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
      {/* Overall Score */}
      <div className="text-center">
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full text-2xl font-bold ${
          feedback.score >= 90 ? 'bg-green-100 text-green-800' :
          feedback.score >= 80 ? 'bg-blue-100 text-blue-800' :
          feedback.score >= 70 ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {feedback.score}
        </div>
        <p className="mt-2 text-lg font-semibold text-gray-900">
          {getScoreLabel(feedback.score)}
        </p>
      </div>

      {/* Detailed Scores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Target className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-700">Clarity</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">{feedback.clarity}</div>
          <div className="text-sm text-gray-500">{getScoreLabel(feedback.clarity)}</div>
        </div>
        
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="font-medium text-gray-700">Structure</span>
          </div>
          <div className="text-2xl font-bold text-green-600">{feedback.structure}</div>
          <div className="text-sm text-gray-500">{getScoreLabel(feedback.structure)}</div>
        </div>
        
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-gray-700">Delivery</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">{feedback.delivery}</div>
          <div className="text-sm text-gray-500">{getScoreLabel(feedback.delivery)}</div>
        </div>
      </div>

      {/* STAR Method Analysis */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">STAR Method Analysis</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(feedback.starMethod).map(([method, present]) => (
            <div key={method} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              {present ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              <span className="font-medium text-gray-700 capitalize">{method}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filler Words */}
      {feedback.fillerWords.count > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Filler Words</h3>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <span className="font-medium text-yellow-800">
                Found {feedback.fillerWords.count} filler words
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {feedback.fillerWords.words.slice(0, 10).map((word, index) => (
                <span key={index} className="px-2 py-1 text-xs bg-yellow-200 text-yellow-800 rounded-full">
                  {word}
                </span>
              ))}
              {feedback.fillerWords.words.length > 10 && (
                <span className="px-2 py-1 text-xs bg-yellow-200 text-yellow-800 rounded-full">
                  +{feedback.fillerWords.words.length - 10} more
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Action Verbs */}
      {feedback.actionVerbs.count > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Action Verbs Used</h3>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-800">
                {feedback.actionVerbs.count} action verbs detected
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {feedback.actionVerbs.verbs.slice(0, 8).map((verb, index) => (
                <span key={index} className="px-2 py-1 text-xs bg-green-200 text-green-800 rounded-full">
                  {verb}
                </span>
              ))}
              {feedback.actionVerbs.verbs.length > 8 && (
                <span className="px-2 py-1 text-xs bg-green-200 text-green-800 rounded-full">
                  +{feedback.actionVerbs.verbs.length - 8} more
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Improvement Tips */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Improvement Tips</h3>
        <div className="space-y-2">
          {feedback.improvementTips.map((tip, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-sm text-blue-800">{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeedbackDisplay;